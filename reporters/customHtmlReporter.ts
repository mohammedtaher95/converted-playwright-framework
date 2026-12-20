import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type {
  FullResult,
  Reporter,
  TestCase,
  TestResult,
} from "@playwright/test/reporter";

type TestRecord = {
  test: TestCase;
  result: TestResult;
};

type ReporterOptions = {
  outputFile?: string;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatDuration = (duration: number): string =>
  duration < 1000 ? `${duration} ms` : `${(duration / 1000).toFixed(2)} s`;

const getDisplayStatus = (
  test: TestCase,
): "Passed" | "Failed" | "Flaky" | "Skipped" => {
  switch (test.outcome()) {
    case "expected":
      return "Passed";
    case "unexpected":
      return "Failed";
    case "flaky":
      return "Flaky";
    case "skipped":
      return "Skipped";
  }
};

const getStatusColor = (status: string): string => {
  switch (status) {
    case "Passed":
      return "#1f6b3b";
    case "Failed":
      return "#b42318";
    case "Flaky":
      return "#9a6700";
    default:
      return "#555555";
  }
};

class CustomHtmlReporter implements Reporter {
  private readonly outputFile: string;
  private readonly tests = new Map<string, TestRecord>();

  constructor(options: ReporterOptions = {}) {
    this.outputFile = path.resolve(
      options.outputFile ?? "test-results/custom-html-report.html",
    );
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    this.tests.set(test.id, { test, result });
  }

  async onEnd(run: FullResult): Promise<void> {
    const records = [...this.tests.values()];
    const counts = {
      total: records.length,
      passed: 0,
      failed: 0,
      flaky: 0,
      skipped: 0,
    };

    for (const { test } of records) {
      switch (getDisplayStatus(test)) {
        case "Passed":
          counts.passed += 1;
          break;
        case "Failed":
          counts.failed += 1;
          break;
        case "Flaky":
          counts.flaky += 1;
          break;
        case "Skipped":
          counts.skipped += 1;
          break;
      }
    }

    const rows = records
      .map(({ test, result }) => {
        const status = getDisplayStatus(test);
        const details = result.errors
          .map((error) =>
            escapeHtml(error.message ?? error.stack ?? "Test failed"),
          )
          .join("<br>");
        const detailCell = details
          ? `<br><span style="color:#b42318;">${details}</span>`
          : "";

        return `<tr>
          <td style="border:1px solid #d0d7de;padding:8px;text-align:left;">${escapeHtml(test.titlePath().filter(Boolean).join(" / "))}${detailCell}</td>
          <td style="border:1px solid #d0d7de;padding:8px;text-align:left;">${escapeHtml(test.location.file)}:${test.location.line}</td>
          <td style="border:1px solid #d0d7de;padding:8px;text-align:left;color:${getStatusColor(status)};font-weight:bold;">${status}</td>
          <td style="border:1px solid #d0d7de;padding:8px;text-align:right;">${formatDuration(result.duration)}</td>
        </tr>`;
      })
      .join("\n");

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Playwright Test Results</title>
</head>
<body style="margin:0;padding:24px;background-color:#f6f8fa;font-family:Arial,Helvetica,sans-serif;color:#24292f;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background-color:#f6f8fa;">
    <tr>
      <td align="center" style="padding:0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:1000px;border-collapse:collapse;background-color:#ffffff;">
          <tr>
            <td style="padding:24px;border-bottom:1px solid #d0d7de;">
              <h1 style="margin:0;font-size:24px;line-height:32px;">Playwright Test Results</h1>
              <p style="margin:8px 0 0;font-size:14px;color:#57606a;">Run status: <strong>${escapeHtml(run.status)}</strong> | Duration: ${formatDuration(run.duration)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:8px;border:1px solid #d0d7de;">Total: <strong>${counts.total}</strong></td>
                  <td style="padding:8px;border:1px solid #d0d7de;color:#1f6b3b;">Passed: <strong>${counts.passed}</strong></td>
                  <td style="padding:8px;border:1px solid #d0d7de;color:#b42318;">Failed: <strong>${counts.failed}</strong></td>
                  <td style="padding:8px;border:1px solid #d0d7de;color:#9a6700;">Flaky: <strong>${counts.flaky}</strong></td>
                  <td style="padding:8px;border:1px solid #d0d7de;color:#555555;">Skipped: <strong>${counts.skipped}</strong></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 24px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-size:13px;">
                <thead>
                  <tr style="background-color:#eaeef2;">
                    <th scope="col" style="border:1px solid #d0d7de;padding:8px;text-align:left;">Test and error details</th>
                    <th scope="col" style="border:1px solid #d0d7de;padding:8px;text-align:left;">File</th>
                    <th scope="col" style="border:1px solid #d0d7de;padding:8px;text-align:left;">Result</th>
                    <th scope="col" style="border:1px solid #d0d7de;padding:8px;text-align:right;">Duration</th>
                  </tr>
                </thead>
                <tbody>${rows || `<tr><td colspan="4" style="border:1px solid #d0d7de;padding:12px;text-align:center;">No tests were executed.</td></tr>`}</tbody>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

    try {
      await mkdir(path.dirname(this.outputFile), { recursive: true });
      await writeFile(this.outputFile, html, "utf8");
    } catch (error) {
      console.error(
        `Failed to write Playwright HTML report to ${this.outputFile}`,
        error,
      );
      throw error;
    }
  }

  printsToStdio(): boolean {
    return false;
  }
}

export default CustomHtmlReporter;
