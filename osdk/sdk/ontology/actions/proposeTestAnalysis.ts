import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeTestAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisId: {
      displayName: 'AnalysisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    analysisType: {
      displayName: 'AnalysisType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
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
    materialSampleId: {
      displayName: 'MaterialSampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    resultPass: {
      displayName: 'ResultPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    toleranceRange: {
      displayName: 'ToleranceRange';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Robot actor proposes a new material analysis record for inclusion in a lab test batch.
   */
  export interface Params {
    readonly analysisId: ActionParam.PrimitiveType<'string'>;

    readonly analysisType: ActionParam.PrimitiveType<'string'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialSampleId: ActionParam.PrimitiveType<'string'>;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly resultPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly toleranceRange?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Robot actor proposes a new material analysis record for inclusion in a lab test batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeTestAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeTestAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Robot actor proposes a new material analysis record for inclusion in a lab test batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisId
 * @param {ActionParam.PrimitiveType<"string">} analysisType
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialSampleId
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"boolean">} [resultPass]
 * @param {ActionParam.PrimitiveType<"double">} [toleranceRange]
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeTestAnalysis extends ActionDefinition<proposeTestAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeTestAnalysis';
    description: 'Robot actor proposes a new material analysis record for inclusion in a lab test batch.';
    displayName: 'Propose Test Analysis';
    modifiedEntities: {
      MaterialAnalysisRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeTestAnalysis.ParamsDefinition;
    rid: 'ri.action.propose-test-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-test-analysis';

    signatures: proposeTestAnalysis.Signatures;
  };
  apiName: 'proposeTestAnalysis';
  type: 'action';
  unsanitizedApiName: 'propose-test-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeTestAnalysis: proposeTestAnalysis = {
  apiName: 'proposeTestAnalysis',
  type: 'action',
  unsanitizedApiName: 'propose-test-analysis',
  osdkMetadata: $osdkMetadata,
};
