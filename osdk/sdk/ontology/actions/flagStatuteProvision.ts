import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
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
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionText: {
      displayName: 'ProvisionText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionLabel: {
      displayName: 'SectionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteNumber: {
      displayName: 'StatuteNumber';
      multiplicity: false;
      nullable: false;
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
   * Mark a statute provision as no longer in force or flag it for amendment review.
   */
  export interface Params {
    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly provisionText: ActionParam.PrimitiveType<'string'>;

    readonly sectionLabel: ActionParam.PrimitiveType<'string'>;

    readonly statuteNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a statute provision as no longer in force or flag it for amendment review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a statute provision as no longer in force or flag it for amendment review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} provisionText
 * @param {ActionParam.PrimitiveType<"string">} sectionLabel
 * @param {ActionParam.PrimitiveType<"string">} statuteNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagStatuteProvision extends ActionDefinition<flagStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagStatuteProvision';
    description: 'Mark a statute provision as no longer in force or flag it for amendment review.';
    displayName: 'Flag Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: flagStatuteProvision.ParamsDefinition;
    rid: 'ri.action.flag-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-statute-provision';

    signatures: flagStatuteProvision.Signatures;
  };
  apiName: 'flagStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'flag-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagStatuteProvision: flagStatuteProvision = {
  apiName: 'flagStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'flag-statute-provision',
  osdkMetadata: $osdkMetadata,
};
