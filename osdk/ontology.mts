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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-hygiene-access under ADR-2608130100 and ADR-0093.",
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

export const objActiveIngredient = defineObject({
  apiName: "ActiveIngredient",
  displayName: "Active Ingredient",
  pluralDisplayName: "Active Ingredients",
  description: "A chemical active ingredient tracked for commercialization, such as sodium hypochlorite (NaOCl) or isopropylmethyphenol (IPMP).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingredientCode: str(),
    ingredientName: str(),
    ingredientNameJa: str(),
    purityPercent: dbl(),
    hazardClass: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulationBatch = defineObject({
  apiName: "FormulationBatch",
  displayName: "Formulation Batch",
  pluralDisplayName: "Formulation Batchs",
  description: "A production batch of a formulated hygiene/disinfectant product, linked to its source active ingredient and filling-line equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productType: str(),
    volumeLiters: dbl(),
    concentrationPercent: dbl(),
    producedAt: ts(),
    qualityPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryDossier = defineObject({
  apiName: "RegulatoryDossier",
  displayName: "Regulatory Dossier",
  pluralDisplayName: "Regulatory Dossiers",
  description: "A regulatory submission dossier for a specific market jurisdiction, tracking approval stages and compliance evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    dossierStage: str(),
    submissionDate: ts(),
    approvalDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFillingLineEquipment = defineObject({
  apiName: "FillingLineEquipment",
  displayName: "Filling Line Equipment",
  pluralDisplayName: "Filling Line Equipments",
  description: "Physical filling-line or packaging equipment used in production, with maintenance scheduling and Modbus observability data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentCode: str(),
    equipmentName: str(),
    modbusAddress: str(),
    lastMaintenanceAt: ts(),
    nextMaintenanceDue: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundShipment = defineObject({
  apiName: "OutboundShipment",
  displayName: "Outbound Shipment",
  pluralDisplayName: "Outbound Shipments",
  description: "A shipment of formulated hygiene products to a target market, coordinating logistics, packaging, and regulatory clearance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentCode: str(),
    destinationMarket: str(),
    quantityUnits: int(),
    shippedAt: ts(),
    deliveredAt: ts(),
    isRegulatoryCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPlan = defineObject({
  apiName: "MarketEntryPlan",
  displayName: "Market Entry Plan",
  pluralDisplayName: "Market Entry Plans",
  description: "A go-to-market plan for a specific market, including pricing strategy, marketing claims, and BOP (base-of-the-pyramid) affordability targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    marketCode: str(),
    marketName: str(),
    targetPricePerUnit: dbl(),
    affordabilityIndex: dbl(),
    claimSubstantiationStatus: str(),
    launchDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIngredientUsedInBatch = defineLink({
  apiName: "ingredientUsedInBatch",
  one: {
    object: objActiveIngredient,
    metadata: {
      apiName: "batchesProduced",
      displayName: "batchesProduced",
      pluralDisplayName: "batchesProduced",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulationBatch,
    metadata: {
      apiName: "sourceIngredient",
      displayName: "sourceIngredient",
      pluralDisplayName: "sourceIngredient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchProducedOnEquipment = defineLink({
  apiName: "batchProducedOnEquipment",
  one: {
    object: objFormulationBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFillingLineEquipment,
    metadata: {
      apiName: "productionEquipment",
      displayName: "productionEquipment",
      pluralDisplayName: "productionEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchShippedInShipment = defineLink({
  apiName: "batchShippedInShipment",
  one: {
    object: objFormulationBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDossierCoversMarket = defineLink({
  apiName: "dossierCoversMarket",
  one: {
    object: objRegulatoryDossier,
    metadata: {
      apiName: "coveredMarkets",
      displayName: "coveredMarkets",
      pluralDisplayName: "coveredMarkets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPlan,
    metadata: {
      apiName: "supportingDossier",
      displayName: "supportingDossier",
      pluralDisplayName: "supportingDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketPlanUsesIngredient = defineLink({
  apiName: "marketPlanUsesIngredient",
  one: {
    object: objMarketEntryPlan,
    metadata: {
      apiName: "plannedIngredients",
      displayName: "plannedIngredients",
      pluralDisplayName: "plannedIngredients",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActiveIngredient,
    metadata: {
      apiName: "referencedByMarkets",
      displayName: "referencedByMarkets",
      pluralDisplayName: "referencedByMarkets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objFormulationBatch,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Flags a formulation batch for safety review by the Governor, recording the concern type and severity before any shipment can proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productType: reqStr(),
    volumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objFillingLineEquipment,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates or updates a maintenance schedule entry for filling-line equipment, setting the next due date and assigning a maintenance window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentCode: reqStr(),
    equipmentName: reqStr(),
    modbusAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryDossier = defineCreateObjectAction({
  objectType: objRegulatoryDossier,
  apiName: "submit-regulatory-dossier",
  displayName: "Submit Regulatory Dossier",
  description: "Advances a regulatory dossier to the next approval stage for a given jurisdiction, logging the submission timestamp and required evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    dossierStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMarketEntryPlan = defineCreateObjectAction({
  objectType: objMarketEntryPlan,
  apiName: "approve-market-entry-plan",
  displayName: "Approve Market Entry Plan",
  description: "Approves a go-to-market plan after verifying pricing affordability, claim substantiation, and regulatory clearance for the target market.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    marketCode: reqStr(),
    marketName: reqStr(),
    targetPricePerUnit: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutboundShipment = defineCreateObjectAction({
  objectType: objOutboundShipment,
  apiName: "dispatch-outbound-shipment",
  displayName: "Dispatch Outbound Shipment",
  description: "Dispatches an approved shipment to its destination market, verifying regulatory clearance, batch quality, and packaging design compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentCode: reqStr(),
    destinationMarket: reqStr(),
    quantityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
