// Adds Allure labels from the Excel columns (Severity, Remarks, Scenario no)
const allure = require('allure-js-commons');

// Excel severity -> Allure severity
const SEVERITY = { Critical: 'critical', Major: 'normal', Minor: 'minor', Low: 'trivial' };

async function allureMeta({ scenario, id, feature, story, severity, testType, scenarioType }) {
  await allure.epic('AutomationExercise');
  await allure.feature(feature);
  await allure.story(story);
  await allure.severity(SEVERITY[severity] || 'normal');
  await allure.label('testType', testType);
  await allure.tags(testType, scenarioType, `Scenario ${scenario}`);
  await allure.tms(id, `${id}`);
  await allure.owner('Uday');
}

module.exports = { allureMeta, allure };
