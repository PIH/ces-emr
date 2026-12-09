import { APPS, AppDashboardPage } from '@pih/pihemr-e2e';
import { CES_OFICINA_LOCATION_UUID } from '../../core/constants';
import { cleanupUser, createUserWithRole, newLoggedInContext, type TestUser } from '../../commands';
import { expect, test } from '../../core/test';

// Port of PatientRegistrationMexicoFlowTest (PatientRegistrationTest.goToRegistration): an archivist opens the patient registration app from the app dashboard and the
// "register a patient" form opens. It does not register a patient (neither did the Selenium test).
test.describe('registration @smoke', () => {
  let user: TestUser;

  test.beforeEach(async ({ api }) => {
    user = await createUserWithRole(api, 'archivistClerk', { locale: 'es' });
  });

  test.afterEach(async ({ api }) => {
    await cleanupUser(api, user);
  });

  test('an archivist opens the registration form from the app dashboard', async ({ playwright, browser, site }) => {
    const context = await newLoggedInContext(playwright, browser, site, user, CES_OFICINA_LOCATION_UUID);
    try {
      const page = await context.newPage();
      await page.goto(`${site.api.baseUrl}/index.htm`);
      const dashboard = new AppDashboardPage(page);
      await dashboard.open(APPS.patientRegistration);
      await page.locator('#register-patient-button').click();
      await expect(page.locator('#checkbox-enable-registration-date')).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
