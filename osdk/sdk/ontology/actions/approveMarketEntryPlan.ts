import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMarketEntryPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affordabilityIndex: {
      displayName: 'AffordabilityIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    claimSubstantiationStatus: {
      displayName: 'ClaimSubstantiationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    launchDate: {
      displayName: 'LaunchDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    marketCode: {
      displayName: 'MarketCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    marketName: {
      displayName: 'MarketName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPricePerUnit: {
      displayName: 'TargetPricePerUnit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a go-to-market plan after verifying pricing affordability, claim substantiation, and regulatory clearance for the target market.
   */
  export interface Params {
    readonly affordabilityIndex?: ActionParam.PrimitiveType<'double'> | null;

    readonly claimSubstantiationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly launchDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly marketCode: ActionParam.PrimitiveType<'string'>;

    readonly marketName: ActionParam.PrimitiveType<'string'>;

    readonly targetPricePerUnit: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a go-to-market plan after verifying pricing affordability, claim substantiation, and regulatory clearance for the target market.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMarketEntryPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMarketEntryPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a go-to-market plan after verifying pricing affordability, claim substantiation, and regulatory clearance for the target market.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [affordabilityIndex]
 * @param {ActionParam.PrimitiveType<"string">} [claimSubstantiationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [launchDate]
 * @param {ActionParam.PrimitiveType<"string">} marketCode
 * @param {ActionParam.PrimitiveType<"string">} marketName
 * @param {ActionParam.PrimitiveType<"double">} targetPricePerUnit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMarketEntryPlan extends ActionDefinition<approveMarketEntryPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMarketEntryPlan';
    description: 'Approves a go-to-market plan after verifying pricing affordability, claim substantiation, and regulatory clearance for the target market.';
    displayName: 'Approve Market Entry Plan';
    modifiedEntities: {
      MarketEntryPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMarketEntryPlan.ParamsDefinition;
    rid: 'ri.action.approve-market-entry-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-market-entry-plan';

    signatures: approveMarketEntryPlan.Signatures;
  };
  apiName: 'approveMarketEntryPlan';
  type: 'action';
  unsanitizedApiName: 'approve-market-entry-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMarketEntryPlan: approveMarketEntryPlan = {
  apiName: 'approveMarketEntryPlan',
  type: 'action',
  unsanitizedApiName: 'approve-market-entry-plan',
  osdkMetadata: $osdkMetadata,
};
