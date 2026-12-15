import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governorApproveBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditEntryId: {
      displayName: 'AuditEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchName: {
      displayName: 'BatchName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: true;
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Chemical Engineering Governor approves a completed lab test batch for finalization.
   */
  export interface Params {
    readonly auditEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchName: ActionParam.PrimitiveType<'string'>;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Chemical Engineering Governor approves a completed lab test batch for finalization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governorApproveBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governorApproveBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Chemical Engineering Governor approves a completed lab test batch for finalization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditEntryId]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} batchName
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [equipmentId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governorApproveBatch extends ActionDefinition<governorApproveBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governorApproveBatch';
    description: 'Chemical Engineering Governor approves a completed lab test batch for finalization.';
    displayName: 'Governor Approve Batch';
    modifiedEntities: {
      LabTestBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: governorApproveBatch.ParamsDefinition;
    rid: 'ri.action.governor-approve-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'governor-approve-batch';

    signatures: governorApproveBatch.Signatures;
  };
  apiName: 'governorApproveBatch';
  type: 'action';
  unsanitizedApiName: 'governor-approve-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const governorApproveBatch: governorApproveBatch = {
  apiName: 'governorApproveBatch',
  type: 'action',
  unsanitizedApiName: 'governor-approve-batch',
  osdkMetadata: $osdkMetadata,
};
