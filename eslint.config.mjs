import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import playwright from "eslint-plugin-playwright";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";

export default defineConfig([
  globalIgnores([
    "node_modules/**",
    ".pnp.*",
    "test-results/**",
    "playwright-report/**",
    "blob-report/**",
    ".yarn/**",
    ".husky/_/**",
  ]),
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    plugins: {
      js,
    },
    extends: ["js/recommended"],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "no-console": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      camelcase: "error",
      complexity: ["error", { max: 10 }],
    },
  },
  {
    files: ["tests/**/*.spec.{ts,tsx}"],
    plugins: {
      playwright,
    },
    rules: {
      "playwright/no-wait-for-timeout": "error",
      "playwright/expect-expect": "off",
      "playwright/no-skipped-tests": "off",
    },
  },
  eslintConfigPrettier,
]);
