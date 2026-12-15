import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-svk under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEconomicOperator = defineObject({
  apiName: "EconomicOperator",
  displayName: "Hospodársky subjekt",
  pluralDisplayName: "Hospodársky subjekts",
  description: "A legal entity registered in the Obchodný register or otherwise recognized as an economic operator under Slovak law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    icoNumber: str(),
    dicNumber: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAuthority = defineObject({
  apiName: "RegulatoryAuthority",
  displayName: "Regulačný orgán",
  pluralDisplayName: "Regulačný orgáns",
  description: "A Slovak or EU regulatory body with jurisdiction over market-entry, procurement, or FDI screening.",
  primaryKeyPropertyApiName: "authorityId",
  titlePropertyApiName: "authorityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authorityId: str(),
    authorityName: str(),
    jurisdictionScope: str(),
    supervisoryRole: bool(),
    establishedDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Fáza vstupu na trh",
  pluralDisplayName: "Fáza vstupu na trhs",
  description: "A discrete phase in the market-entry engagement lifecycle, modeled after the phase state machine in src/marketentry/phase.cljk.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governer check",
  pluralDisplayName: "Governer checks",
  description: "A governor-level compliance check defined in the blueprint, such as fdi-screening-missing or platform-operator-fused.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    statutoryBasis: str(),
    severity: str(),
    isResolved: bool(),
    lastEvaluatedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Zákonná ustanovenie",
  pluralDisplayName: "Zákonná ustanovenies",
  description: "A specific statutory provision from Slovak law that governs market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteNumber: str(),
    sectionLabel: str(),
    provisionText: str(),
    isInForce: bool(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Kulturný fakt",
  pluralDisplayName: "Kulturný fakts",
  description: "A cultural or institutional fact about the Slovak regulatory landscape, modeled after src/culture/facts.cljk.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factDescription: str(),
    sourceUrl: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    authorityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatedByAuthority = defineLink({
  apiName: "operatedByAuthority",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "operatingAuthorities",
      displayName: "operatingAuthorities",
      pluralDisplayName: "operatingAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "registeredOperators",
      displayName: "registeredOperators",
      pluralDisplayName: "registeredOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByCheck = defineLink({
  apiName: "governedByCheck",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "applicableChecks",
      displayName: "applicableChecks",
      pluralDisplayName: "applicableChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "governingPhases",
      displayName: "governingPhases",
      pluralDisplayName: "governingPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkBasedOnProvision = defineLink({
  apiName: "basedOnProvision",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "supportingProvisions",
      displayName: "supportingProvisions",
      pluralDisplayName: "supportingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governedChecks",
      displayName: "governedChecks",
      pluralDisplayName: "governedChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkDocumentedByFact = defineLink({
  apiName: "documentedByFact",
  one: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "documentingFacts",
      displayName: "documentingFacts",
      pluralDisplayName: "documentingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFact,
    metadata: {
      apiName: "referencedAuthorities",
      displayName: "referencedAuthorities",
      pluralDisplayName: "referencedAuthorities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authorityId",
});

export const linkPhasedForOperator = defineLink({
  apiName: "phasedForOperator",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phasedOperators",
      displayName: "phasedOperators",
      pluralDisplayName: "phasedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEconomicOperator,
    metadata: {
      apiName: "engagementPhases",
      displayName: "engagementPhases",
      pluralDisplayName: "engagementPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterEconomicOperator = defineCreateObjectAction({
  objectType: objEconomicOperator,
  apiName: "register-economic-operator",
  displayName: "Register Economic Operator",
  description: "Create or update an economic operator record in the Obchodný register context, validating IČO and DIČ format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    icoNumber: reqStr(),
    dicNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "evaluate-governor-check",
  displayName: "Evaluate Governor Check",
  description: "Run a governor check (e.g., fdi-screening-missing) against the current state of an economic operator's market-entry engagement.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    statutoryBasis: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market Entry Phase",
  description: "Transition a market-entry phase from in-progress to completed, enforcing blocking dependencies.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureFact = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "verify-culture-fact",
  displayName: "Verify Culture Fact",
  description: "Re-verify a culture fact against its official source URL and update the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factDescription: reqStr(),
    sourceUrl: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "flag-statute-provision",
  displayName: "Flag Statute Provision",
  description: "Mark a statute provision as no longer in force or flag it for amendment review.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    statuteNumber: reqStr(),
    sectionLabel: reqStr(),
    provisionText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
