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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3116 under ADR-2608130100 and ADR-0093.",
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

export const objLabTestBatch = defineObject({
  apiName: "LabTestBatch",
  displayName: "Lab Test Batch",
  pluralDisplayName: "Lab Test Batchs",
  description: "A single batch of chemical engineering lab tests performed by the lab test robot, containing material analysis records and safety logs.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    robotOperatorId: str(),
    governorApprovalRequired: bool(),
    equipmentId: str(),
    auditEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialAnalysisRecord = defineObject({
  apiName: "MaterialAnalysisRecord",
  displayName: "Material Analysis Record",
  pluralDisplayName: "Material Analysis Records",
  description: "A single material analysis data point collected by the lab test robot during a batch, including measurements and results.",
  primaryKeyPropertyApiName: "analysisId",
  titlePropertyApiName: "analysisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    analysisId: str(),
    materialSampleId: str(),
    analysisType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    toleranceRange: dbl(),
    resultPass: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyLogEntry = defineObject({
  apiName: "SafetyLogEntry",
  displayName: "Safety Log Entry",
  pluralDisplayName: "Safety Log Entrys",
  description: "A safety-related log entry generated during lab test operations, tracking hazards, incidents, and safety compliance.",
  primaryKeyPropertyApiName: "safetyLogId",
  titlePropertyApiName: "safetyLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    safetyLogId: str(),
    hazardLevel: str(),
    hazardDescription: str(),
    occurredAt: ts(),
    requiresHumanSignOff: bool(),
    resolved: bool(),
    resolvedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing actions taken by the robot actor or governor within the lab test system.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    actorId: str(),
    actionType: str(),
    actionTimestamp: ts(),
    actionPayload: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalHazardRegistry = defineObject({
  apiName: "ChemicalHazardRegistry",
  displayName: "Chemical Hazard Registry",
  pluralDisplayName: "Chemical Hazard Registrys",
  description: "A registry of known chemical hazards used by the governor to gate actions and assess risk during lab test operations.",
  primaryKeyPropertyApiName: "hazardId",
  titlePropertyApiName: "hazardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hazardId: str(),
    hazardName: str(),
    riskClassification: str(),
    handlingProtocol: str(),
    requiresGovernorGate: bool(),
    lastUpdated: ts(),
    analysisId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabEquipmentAsset = defineObject({
  apiName: "LabEquipmentAsset",
  displayName: "Lab Equipment Asset",
  pluralDisplayName: "Lab Equipment Assets",
  description: "A physical lab equipment asset used in chemical engineering testing, tracked for calibration and operational status.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentName: str(),
    equipmentType: str(),
    lastCalibrationAt: ts(),
    calibrationIntervalDays: int(),
    operationalStatus: str(),
    isCalibrationValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsAnalysis = defineLink({
  apiName: "batchContainsAnalysis",
  one: {
    object: objLabTestBatch,
    metadata: {
      apiName: "analysisRecords",
      displayName: "analysisRecords",
      pluralDisplayName: "analysisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialAnalysisRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasSafetyLog = defineLink({
  apiName: "batchHasSafetyLog",
  one: {
    object: objLabTestBatch,
    metadata: {
      apiName: "safetyLogEntries",
      displayName: "safetyLogEntries",
      pluralDisplayName: "safetyLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyLogEntry,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkAnalysisReferencesHazard = defineLink({
  apiName: "analysisReferencesHazard",
  one: {
    object: objMaterialAnalysisRecord,
    metadata: {
      apiName: "referencedHazards",
      displayName: "referencedHazards",
      pluralDisplayName: "referencedHazards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChemicalHazardRegistry,
    metadata: {
      apiName: "referencingAnalyses",
      displayName: "referencingAnalyses",
      pluralDisplayName: "referencingAnalyses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "analysisId",
});

export const linkEquipmentUsedInBatch = defineLink({
  apiName: "equipmentUsedInBatch",
  one: {
    object: objLabEquipmentAsset,
    metadata: {
      apiName: "usedInBatches",
      displayName: "usedInBatches",
      pluralDisplayName: "usedInBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabTestBatch,
    metadata: {
      apiName: "usedEquipment",
      displayName: "usedEquipment",
      pluralDisplayName: "usedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkAuditEntryForBatch = defineLink({
  apiName: "auditEntryForBatch",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedAuditEntries",
      displayName: "relatedAuditEntries",
      pluralDisplayName: "relatedAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabTestBatch,
    metadata: {
      apiName: "auditedBatch",
      displayName: "auditedBatch",
      pluralDisplayName: "auditedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditEntryId",
});

export const actionProposeTestAnalysis = defineCreateObjectAction({
  objectType: objMaterialAnalysisRecord,
  apiName: "propose-test-analysis",
  displayName: "Propose Test Analysis",
  description: "Robot actor proposes a new material analysis record for inclusion in a lab test batch.",
  status: "active",
  parameterConfiguration: {
    analysisId: reqStr(),
    materialSampleId: reqStr(),
    analysisType: reqStr(),
    measuredValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorApproveBatch = defineCreateObjectAction({
  objectType: objLabTestBatch,
  apiName: "governor-approve-batch",
  displayName: "Governor Approve Batch",
  description: "Chemical Engineering Governor approves a completed lab test batch for finalization.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateChemicalHazard = defineCreateObjectAction({
  objectType: objSafetyLogEntry,
  apiName: "escalate-chemical-hazard",
  displayName: "Escalate Chemical Hazard",
  description: "Robot actor escalates a safety-critical chemical hazard requiring human sign-off.",
  status: "active",
  parameterConfiguration: {
    safetyLogId: reqStr(),
    hazardLevel: reqStr(),
    hazardDescription: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit entry to the ledger for any actor action within the system.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    actionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateEquipment = defineCreateObjectAction({
  objectType: objLabEquipmentAsset,
  apiName: "calibrate-equipment",
  displayName: "Calibrate Equipment",
  description: "Records a calibration event for a lab equipment asset and updates its validity status.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentName: reqStr(),
    equipmentType: reqStr(),
    lastCalibrationAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
