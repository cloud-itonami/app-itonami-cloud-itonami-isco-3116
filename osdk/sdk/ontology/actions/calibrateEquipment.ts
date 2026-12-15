import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationIntervalDays: {
      displayName: 'CalibrationIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
    equipmentName: {
      displayName: 'EquipmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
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
    isCalibrationValid: {
      displayName: 'IsCalibrationValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationAt: {
      displayName: 'LastCalibrationAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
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
   * Records a calibration event for a lab equipment asset and updates its validity status.
   */
  export interface Params {
    readonly calibrationIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrationValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a calibration event for a lab equipment asset and updates its validity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a calibration event for a lab equipment asset and updates its validity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [calibrationIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrationValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibrationAt
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateEquipment extends ActionDefinition<calibrateEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateEquipment';
    description: 'Records a calibration event for a lab equipment asset and updates its validity status.';
    displayName: 'Calibrate Equipment';
    modifiedEntities: {
      LabEquipmentAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateEquipment.ParamsDefinition;
    rid: 'ri.action.calibrate-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-equipment';

    signatures: calibrateEquipment.Signatures;
  };
  apiName: 'calibrateEquipment';
  type: 'action';
  unsanitizedApiName: 'calibrate-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateEquipment: calibrateEquipment = {
  apiName: 'calibrateEquipment',
  type: 'action',
  unsanitizedApiName: 'calibrate-equipment',
  osdkMetadata: $osdkMetadata,
};
