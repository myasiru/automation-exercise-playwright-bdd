const reporter = require('cucumber-html-reporter');
const path = require('path');
const fs = require('fs');

const reportsDir = path.resolve(__dirname, '../reports');
const jsonReportFile = path.resolve(reportsDir, 'cucumber-report.json');

if (!fs.existsSync(jsonReportFile)) {
  console.log(`JSON report not found at ${jsonReportFile}. Skipping HTML report generation.`);
  process.exit(0);
}

const options = {
  theme: 'bootstrap',
  jsonFile: jsonReportFile,
  output: path.resolve(reportsDir, 'cucumber-advanced-report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    "App Version": "1.0.0",
    "Test Environment": process.env.ENV || "DEV",
    "Browser": process.env.BROWSER || "Chromium",
    "Platform": process.platform,
    "Parallel": "Scenarios",
    "Executed": "Remote / Local"
  },
  failedSummaryReport: true
};

try {
  reporter.generate(options);
  console.log('✅ Cucumber HTML report generated successfully at: reports/cucumber-advanced-report.html');
} catch (error) {
  console.error('Failed to generate Cucumber HTML report:', error);
}
