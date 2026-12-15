import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchOutboundShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationMarket: {
      displayName: 'DestinationMarket';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isRegulatoryCleared: {
      displayName: 'IsRegulatoryCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityUnits: {
      displayName: 'QuantityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shipmentCode: {
      displayName: 'ShipmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Dispatches an approved shipment to its destination market, verifying regulatory clearance, batch quality, and packaging design compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationMarket: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegulatoryCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly shipmentCode: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an approved shipment to its destination market, verifying regulatory clearance, batch quality, and packaging design compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchOutboundShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchOutboundShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an approved shipment to its destination market, verifying regulatory clearance, batch quality, and packaging design compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} destinationMarket
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegulatoryCleared]
 * @param {ActionParam.PrimitiveType<"integer">} quantityUnits
 * @param {ActionParam.PrimitiveType<"string">} shipmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [shippedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOutboundShipment extends ActionDefinition<dispatchOutboundShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOutboundShipment';
    description: 'Dispatches an approved shipment to its destination market, verifying regulatory clearance, batch quality, and packaging design compliance.';
    displayName: 'Dispatch Outbound Shipment';
    modifiedEntities: {
      OutboundShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchOutboundShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-outbound-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-outbound-shipment';

    signatures: dispatchOutboundShipment.Signatures;
  };
  apiName: 'dispatchOutboundShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-outbound-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchOutboundShipment: dispatchOutboundShipment = {
  apiName: 'dispatchOutboundShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-outbound-shipment',
  osdkMetadata: $osdkMetadata,
};
