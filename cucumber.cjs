require('dotenv').config();

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['hooks/**/*.ts', 'steps/**/*.ts'],
    format: [
      'summary',
      'progress',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    retry: process.env.RETRY ? parseInt(process.env.RETRY, 10) : 2,
    dryRun: false
  }
};
