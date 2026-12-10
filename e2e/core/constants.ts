// Metadata uuids for the Mexico (CES, Chiapas) configuration. Identifier type and source come from openmrs-module-pihcore (CesConfigConstants,
// ConfigureMexicoIdGenerators); the locations are in content/configuration/backend_configuration/locations/locations.csv. They have NOT yet been
// checked against a running ces-ci server: if a spec cannot create its fixtures, verify them against the server's REST metadata endpoints.

// "Chiapas EMR ID"
export const CHIAPAS_EMR_ID_IDENTIFIER_TYPE_UUID = '506add39-794f-11e8-9bcd-74e5f916c5ec';
// "Chiapas Primary Identifier Source": the idgen source that issues the Chiapas EMR ID (prefix from the config's primaryIdentifierPrefix, "DEM" on ces-ci).
export const CHIAPAS_EMR_ID_IDENTIFIER_SOURCE_UUID = 'cf2b23e6-7a32-11e8-8624-54ee75ef41c2';

// "CES Oficina": a Login Location (pih-config-mexico-ces-ci.json) with the Visit, Registration, Consult Note and Vitals tags; used as visit, session and encounter location.
export const CES_OFICINA_LOCATION_UUID = '17b5962a-8145-4738-be8d-537dc5c103e7';

export const CLINIC_OR_HOSPITAL_VISIT_TYPE_UUID = 'f01c54cb-2225-471a-9cd5-d348552c337c';
