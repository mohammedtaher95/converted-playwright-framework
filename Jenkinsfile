pipeline {
    agent any

    options {
        timestamps()
    }

    parameters {
        choice(
            name: 'ENVIRONMENT',
            choices: ['Dev', 'Preprod', 'Prod'],
            description: 'Environment file and Playwright test command to use'
        )
        string(
            name: 'SUITE',
            defaultValue: '.*',
            description: 'Playwright --grep expression (for example, @Products)'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies and browsers') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'corepack enable'
                        sh 'yarn install --immutable'
                        sh 'yarn playwright install --with-deps chromium'
                    } else {
                        bat 'corepack enable'
                        bat 'yarn install --immutable'
                        bat 'yarn playwright install chromium'
                    }
                }
            }
        }

        stage('Validate') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'yarn lint'
                        sh 'yarn prettier'
                        sh 'yarn typecheck'
                    } else {
                        bat 'yarn lint'
                        bat 'yarn prettier'
                        bat 'yarn typecheck'
                    }
                }
            }
        }

        stage('Run tests') {
            steps {
                script {
                    if (!(params.SUITE ==~ /[A-Za-z0-9_@|().* -]+/)) {
                        error('SUITE contains unsupported characters')
                    }

                    def testCommand =
                        "yarn e2e${params.ENVIRONMENT} --grep \"${params.SUITE}\""
                    if (isUnix()) {
                        sh testCommand
                    } else {
                        bat testCommand
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report',
                reportTitles: "${params.SUITE} Suite - ${params.ENVIRONMENT}"
            ])
        }
    }
}
