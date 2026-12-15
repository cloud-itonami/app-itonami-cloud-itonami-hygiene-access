import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActiveIngredient } from './ActiveIngredient.js';
import type { FillingLineEquipment } from './FillingLineEquipment.js';
import type { OutboundShipment } from './OutboundShipment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FormulationBatch {
  export type PropertyKeys =
    | 'batchCode'
    | 'concentrationPercent'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'producedAt'
    | 'productType'
    | 'qualityPassed'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeLiters';

  export interface Links {
    readonly producedBatches: FillingLineEquipment.ObjectSet;
    readonly shipments: OutboundShipment.ObjectSet;
    readonly sourceIngredient: $SingleLinkAccessor<ActiveIngredient>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConcentrationPercent'
     */
    readonly concentrationPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProducedAt'
     */
    readonly producedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductType'
     */
    readonly productType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityPassed'
     */
    readonly qualityPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VolumeLiters'
     */
    readonly volumeLiters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FormulationBatch, FormulationBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormulationBatch.Props = keyof FormulationBatch.Props,
  > = $Osdk.Instance<FormulationBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormulationBatch.Props = keyof FormulationBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FormulationBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FormulationBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FormulationBatch.ObjectSet;
    props: FormulationBatch.Props;
    linksType: FormulationBatch.Links;
    strictProps: FormulationBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FormulationBatch';
    description: 'A production batch of a formulated hygiene/disinfectant product, linked to its source active ingredient and filling-line equipment.';
    displayName: 'Formulation Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      producedBatches: $ObjectMetadata.Link<FillingLineEquipment, true>;
      shipments: $ObjectMetadata.Link<OutboundShipment, true>;
      sourceIngredient: $ObjectMetadata.Link<ActiveIngredient, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcentrationPercent'
       */
      concentrationPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProducedAt'
       */
      producedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductType'
       */
      productType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityPassed'
       */
      qualityPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VolumeLiters'
       */
      volumeLiters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FormulationBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FormulationBatch = {
  type: 'object',
  apiName: 'FormulationBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FormulationBatch',
  },
} satisfies FormulationBatch & { internalDoNotUseMetadata: { rid: string } } as FormulationBatch;
