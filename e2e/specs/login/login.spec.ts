import { AppDashboardPage, LoginPage } from '@pih/pihemr-e2e';
import { cleanupUser, createUserWithRole, type TestUser } from '../../commands';
import { expect, test } from '../../core/test';

// Replaces the login step of the Selenium suite: the specs log in over REST (core/global-setup.ts), so this is the one that goes through the login page.
// Replaces PatientRegistrationMexicoFlowTest's login (an archivist, in Spanish, at "CES Oficina").
test.describe('login @smoke', () => {
  let user: TestUser;

  test.beforeEach(async ({ api }) => {
    user = await createUserWithRole(api, 'archivistClerk', { locale: 'es' });
  });

  test.afterEach(async ({ api }) => {
    await cleanupUser(api, user);
  });

  test('a user logs in on the login page, picks a location and reaches the app dashboard', async ({ browser, site }) => {
    const context = await browser.newContext({ baseURL: `${site.api.baseUrl}/`, storageState: { cookies: [], origins: [] } });
    try {
      const page = await context.newPage();
      const login = new LoginPage(page);
      await login.goto();
      await login.logIn(user.username, user.password, 'CES Oficina');
      const dashboard = new AppDashboardPage(page);
      await expect(dashboard.appLink('registrationapp.registerPatient')).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
