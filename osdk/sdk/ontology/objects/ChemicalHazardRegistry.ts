import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialAnalysisRecord } from './MaterialAnalysisRecord.js';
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

export namespace ChemicalHazardRegistry {
  export type PropertyKeys =
    | 'analysisId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'handlingProtocol'
    | 'hazardId'
    | 'hazardName'
    | 'lastUpdated'
    | 'requiresGovernorGate'
    | 'riskClassification'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referencingAnalyses: $SingleLinkAccessor<MaterialAnalysisRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalysisId'
     */
    readonly analysisId: $PropType['string'] | undefined;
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
     *   display name: 'HandlingProtocol'
     */
    readonly handlingProtocol: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazardId'
     */
    readonly hazardId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HazardName'
     */
    readonly hazardName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresGovernorGate'
     */
    readonly requiresGovernorGate: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskClassification'
     */
    readonly riskClassification: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChemicalHazardRegistry, ChemicalHazardRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChemicalHazardRegistry.Props = keyof ChemicalHazardRegistry.Props,
  > = $Osdk.Instance<ChemicalHazardRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChemicalHazardRegistry.Props = keyof ChemicalHazardRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChemicalHazardRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChemicalHazardRegistry';
  primaryKeyApiName: 'hazardId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChemicalHazardRegistry.ObjectSet;
    props: ChemicalHazardRegistry.Props;
    linksType: ChemicalHazardRegistry.Links;
    strictProps: ChemicalHazardRegistry.StrictProps;
    requiredProps: 'hazardId';
    apiName: 'ChemicalHazardRegistry';
    description: 'A registry of known chemical hazards used by the governor to gate actions and assess risk during lab test operations.';
    displayName: 'Chemical Hazard Registry';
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
      referencingAnalyses: $ObjectMetadata.Link<MaterialAnalysisRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hazardId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalysisId'
       */
      analysisId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HandlingProtocol'
       */
      handlingProtocol: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazardId'
       */
      hazardId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazardName'
       */
      hazardName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresGovernorGate'
       */
      requiresGovernorGate: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskClassification'
       */
      riskClassification: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ChemicalHazardRegistry';
    status: 'ACTIVE';
    titleProperty: 'hazardId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChemicalHazardRegistry = {
  type: 'object',
  apiName: 'ChemicalHazardRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hazardId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChemicalHazardRegistry',
  },
} satisfies ChemicalHazardRegistry & { internalDoNotUseMetadata: { rid: string } } as ChemicalHazardRegistry;
