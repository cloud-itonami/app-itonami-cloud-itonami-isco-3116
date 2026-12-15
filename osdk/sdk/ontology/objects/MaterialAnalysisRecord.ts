import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LabTestBatch } from './LabTestBatch.js';
import type { ChemicalHazardRegistry } from './ChemicalHazardRegistry.js';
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

export namespace MaterialAnalysisRecord {
  export type PropertyKeys =
    | 'analysisId'
    | 'analysisType'
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'materialSampleId'
    | 'measuredValue'
    | 'resultPass'
    | 'toleranceRange'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<LabTestBatch>;
    readonly referencedHazards: ChemicalHazardRegistry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalysisId'
     */
    readonly analysisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnalysisType'
     */
    readonly analysisType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'MaterialSampleId'
     */
    readonly materialSampleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredValue'
     */
    readonly measuredValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultPass'
     */
    readonly resultPass: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToleranceRange'
     */
    readonly toleranceRange: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MaterialAnalysisRecord, MaterialAnalysisRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialAnalysisRecord.Props = keyof MaterialAnalysisRecord.Props,
  > = $Osdk.Instance<MaterialAnalysisRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialAnalysisRecord.Props = keyof MaterialAnalysisRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialAnalysisRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialAnalysisRecord';
  primaryKeyApiName: 'analysisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialAnalysisRecord.ObjectSet;
    props: MaterialAnalysisRecord.Props;
    linksType: MaterialAnalysisRecord.Links;
    strictProps: MaterialAnalysisRecord.StrictProps;
    requiredProps: 'analysisId';
    apiName: 'MaterialAnalysisRecord';
    description: 'A single material analysis data point collected by the lab test robot during a batch, including measurements and results.';
    displayName: 'Material Analysis Record';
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
      parentBatch: $ObjectMetadata.Link<LabTestBatch, false>;
      referencedHazards: $ObjectMetadata.Link<ChemicalHazardRegistry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'analysisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalysisId'
       */
      analysisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalysisType'
       */
      analysisType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MaterialSampleId'
       */
      materialSampleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredValue'
       */
      measuredValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultPass'
       */
      resultPass: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToleranceRange'
       */
      toleranceRange: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MaterialAnalysisRecord';
    status: 'ACTIVE';
    titleProperty: 'analysisId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialAnalysisRecord = {
  type: 'object',
  apiName: 'MaterialAnalysisRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'analysisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialAnalysisRecord',
  },
} satisfies MaterialAnalysisRecord & { internalDoNotUseMetadata: { rid: string } } as MaterialAnalysisRecord;
