module.exports = {
  default: {
    require: ['step-definitions/steps.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:cucumber-report.html',
      'json:cucumber-report.json',
      '@cucumber/pretty-formatter'
    ],
    formatOptions: { snippetInterface: 'async-await' }
  },
  dev: {
    require: ['step-definitions/steps.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress-bar', 'html:cucumber-report-dev.html'],
    tags: 'not @skip'
  },
  uat1: {
    require: ['step-definitions/steps.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress-bar', 'html:cucumber-report-uat1.html'],
    tags: 'not @skip and not @dev-only'
  },
  pvt: {
    require: ['step-definitions/steps.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress-bar', 'html:cucumber-report-pvt.html'],
    tags: 'not @skip and not @dev-only and not @uat1-only'
  }
};
