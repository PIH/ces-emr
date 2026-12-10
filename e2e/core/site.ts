import type { SiteSettings } from '@pih/pihemr-e2e/src/site';
// (`@pih/pihemr-e2e/src/site`, not the package root: the config imports this file, and only that entry loads no Playwright code. See pihemr/e2e/README.md.)
import { CES_OFICINA_LOCATION_UUID, CHIAPAS_EMR_ID_IDENTIFIER_SOURCE_UUID, CHIAPAS_EMR_ID_IDENTIFIER_TYPE_UUID } from './constants';

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set (see .env.example)`);
  }
  return value;
};

// What makes the shared fixtures of pihemr (@pih/pihemr-e2e) Mexico's. playwright.config.ts passes it as `use: { siteConfig: { getSite } }`; it is called when the
// first test of a worker needs it, so a missing setting fails that test and does not break `playwright test --list`.
export const getSite = (): SiteSettings => ({
  api: {
    baseUrl: requireEnv('E2E_BASE_URL'),
    username: requireEnv('E2E_USER_ADMIN_USERNAME'),
    password: requireEnv('E2E_USER_ADMIN_PASSWORD'),
  },
  patientIdentifier: { typeUuid: CHIAPAS_EMR_ID_IDENTIFIER_TYPE_UUID, sourceUuid: CHIAPAS_EMR_ID_IDENTIFIER_SOURCE_UUID },
  visitLocationUuid: CES_OFICINA_LOCATION_UUID,
  sessionLocationUuid: CES_OFICINA_LOCATION_UUID,
  defaultProviderName: process.env.E2E_DEFAULT_PROVIDER_NAME,
});
