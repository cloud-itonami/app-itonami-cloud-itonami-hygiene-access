import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryDossier } from './RegulatoryDossier.js';
import type { ActiveIngredient } from './ActiveIngredient.js';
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

export namespace MarketEntryPlan {
  export type PropertyKeys =
    | 'affordabilityIndex'
    | 'claimSubstantiationStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'launchDate'
    | 'marketCode'
    | 'marketName'
    | 'targetPricePerUnit'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly plannedIngredients: ActiveIngredient.ObjectSet;
    readonly supportingDossier: $SingleLinkAccessor<RegulatoryDossier>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffordabilityIndex'
     */
    readonly affordabilityIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimSubstantiationStatus'
     */
    readonly claimSubstantiationStatus: $PropType['string'] | undefined;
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
     *   display name: 'LaunchDate'
     */
    readonly launchDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketCode'
     */
    readonly marketCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketName'
     */
    readonly marketName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPricePerUnit'
     */
    readonly targetPricePerUnit: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MarketEntryPlan, MarketEntryPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryPlan.Props = keyof MarketEntryPlan.Props,
  > = $Osdk.Instance<MarketEntryPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryPlan.Props = keyof MarketEntryPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryPlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryPlan.ObjectSet;
    props: MarketEntryPlan.Props;
    linksType: MarketEntryPlan.Links;
    strictProps: MarketEntryPlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryPlan';
    description: 'A go-to-market plan for a specific market, including pricing strategy, marketing claims, and BOP (base-of-the-pyramid) affordability targets.';
    displayName: 'Market Entry Plan';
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
      plannedIngredients: $ObjectMetadata.Link<ActiveIngredient, true>;
      supportingDossier: $ObjectMetadata.Link<RegulatoryDossier, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffordabilityIndex'
       */
      affordabilityIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimSubstantiationStatus'
       */
      claimSubstantiationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LaunchDate'
       */
      launchDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketCode'
       */
      marketCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketName'
       */
      marketName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPricePerUnit'
       */
      targetPricePerUnit: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.MarketEntryPlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryPlan = {
  type: 'object',
  apiName: 'MarketEntryPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryPlan',
  },
} satisfies MarketEntryPlan & { internalDoNotUseMetadata: { rid: string } } as MarketEntryPlan;
