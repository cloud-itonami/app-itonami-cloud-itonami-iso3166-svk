import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EconomicOperator } from './EconomicOperator.js';
import type { CultureFact } from './CultureFact.js';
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

export namespace RegulatoryAuthority {
  export type PropertyKeys =
    | 'authorityId'
    | 'authorityName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'establishedDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionScope'
    | 'supervisoryRole'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly documentingFacts: CultureFact.ObjectSet;
    readonly registeredOperators: $SingleLinkAccessor<EconomicOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorityId'
     */
    readonly authorityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuthorityName'
     */
    readonly authorityName: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstablishedDate'
     */
    readonly establishedDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'JurisdictionScope'
     */
    readonly jurisdictionScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupervisoryRole'
     */
    readonly supervisoryRole: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryAuthority, RegulatoryAuthority.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAuthority.Props = keyof RegulatoryAuthority.Props,
  > = $Osdk.Instance<RegulatoryAuthority, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAuthority.Props = keyof RegulatoryAuthority.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryAuthority extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryAuthority';
  primaryKeyApiName: 'authorityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryAuthority.ObjectSet;
    props: RegulatoryAuthority.Props;
    linksType: RegulatoryAuthority.Links;
    strictProps: RegulatoryAuthority.StrictProps;
    requiredProps: 'authorityId';
    apiName: 'RegulatoryAuthority';
    description: 'A Slovak or EU regulatory body with jurisdiction over market-entry, procurement, or FDI screening.';
    displayName: 'Regulačný orgán';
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
      documentingFacts: $ObjectMetadata.Link<CultureFact, true>;
      registeredOperators: $ObjectMetadata.Link<EconomicOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authorityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorityId'
       */
      authorityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorityName'
       */
      authorityName: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstablishedDate'
       */
      establishedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionScope'
       */
      jurisdictionScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupervisoryRole'
       */
      supervisoryRole: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryAuthority';
    status: 'ACTIVE';
    titleProperty: 'authorityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryAuthority = {
  type: 'object',
  apiName: 'RegulatoryAuthority',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authorityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryAuthority',
  },
} satisfies RegulatoryAuthority & { internalDoNotUseMetadata: { rid: string } } as RegulatoryAuthority;
