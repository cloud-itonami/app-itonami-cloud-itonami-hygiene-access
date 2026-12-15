export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-hygiene-access" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-hygiene--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hygieneaccesscommercialization" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiHygieneAccess" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hygiene Access Commercialization Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating the full commercialization chain of low-cost hygiene/disinfectant active ingredients (sodium hypochlorite and IPMP) for water-scarce and poor-sanitation-infrastructure market" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hygiene-access-commercialization-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActiveIngredient": "entityId",
  "FormulationBatch": "entityId",
  "RegulatoryDossier": "entityId",
  "FillingLineEquipment": "entityId",
  "OutboundShipment": "entityId",
  "MarketEntryPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-safety-concern": {
    "objectType": "FormulationBatch",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "FillingLineEquipment",
    "primaryKey": "entityId"
  },
  "submit-regulatory-dossier": {
    "objectType": "RegulatoryDossier",
    "primaryKey": "entityId"
  },
  "approve-market-entry-plan": {
    "objectType": "MarketEntryPlan",
    "primaryKey": "entityId"
  },
  "dispatch-outbound-shipment": {
    "objectType": "OutboundShipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
