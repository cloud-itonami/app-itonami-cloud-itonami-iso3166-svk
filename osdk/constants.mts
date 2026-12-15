export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-svk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166svk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Svk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Slovak Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166-1 SVK public-sector market-entry and procurement compliance, covering business registration, FDI screening, and institutional governance across Slovak regulatory bodies." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-svk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EconomicOperator": "entityId",
  "RegulatoryAuthority": "authorityId",
  "MarketEntryPhase": "phaseId",
  "GovernorCheck": "checkId",
  "StatuteProvision": "provisionId",
  "CultureFact": "factId"
} as const;
export const ACTION_BINDINGS = {
  "register-economic-operator": {
    "objectType": "EconomicOperator",
    "primaryKey": "entityId"
  },
  "evaluate-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "checkId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "factId"
  },
  "flag-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
