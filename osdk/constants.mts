export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3116" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemlabisco3116" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3116" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemical Lab Test Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3116 Chemical Engineering Technicians covering lab test batches, material analysis records, safety logs, and audit ledgers managed by a robot actor under governor gating." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chem-lab-isco-3116-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LabTestBatch": "batchId",
  "MaterialAnalysisRecord": "analysisId",
  "SafetyLogEntry": "safetyLogId",
  "AuditLedgerEntry": "auditEntryId",
  "ChemicalHazardRegistry": "hazardId",
  "LabEquipmentAsset": "equipmentId"
} as const;
export const ACTION_BINDINGS = {
  "propose-test-analysis": {
    "objectType": "MaterialAnalysisRecord",
    "primaryKey": "analysisId"
  },
  "governor-approve-batch": {
    "objectType": "LabTestBatch",
    "primaryKey": "batchId"
  },
  "escalate-chemical-hazard": {
    "objectType": "SafetyLogEntry",
    "primaryKey": "safetyLogId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "auditEntryId"
  },
  "calibrate-equipment": {
    "objectType": "LabEquipmentAsset",
    "primaryKey": "equipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
