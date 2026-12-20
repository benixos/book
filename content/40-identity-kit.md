---
title: "Identity Kit"
---

# Identity Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** The client library exists, is published and is tested. It is a client: it ships no identity service.

## What it is

Identity Kit is the client side of identity for Rust applications. It signs a user in against an OIDC provider, models accounts, devices and household membership, and provides the capability primitives that authorization checks consume. Tokens are stored through a small `TokenCache` trait that the application implements.

It does not ship an identity service. It talks to the provider you bring. For how grants are checked, see [Grants and enforcement](07-grants-and-enforcement.html).

## Service

**Planned: linked into the kernel.** Under the [One Kit, one service, one binary](04-kits.html#one-kit-one-service-one-binary), Identity Kit is part of `benix serve` for grant verification. It has no `kit.toml`, no service binary and no `benixos.<role>/<major>` op group, and none was found in its repository.

In the 0.2 code the `benix` crates do not yet depend on it, and the kernel reads no grant. See [Nodes](05-nodes.html).

## Depends on and used by

**Depends on:** no other Kit at run time. [Spec Kit](40-spec-kit.html) is a development dependency for conformance tests.

**Used by:** [Substrate Kit](40-substrate-kit.html), which returns Identity Kit's `ServicePrincipal` type from its public API; and the gateway, for capability handling. By the rule above, the kernel as well.

## What exists and what does not

**Exists**

- Authorization Code with PKCE, silent refresh, and the Client Credentials grant for non-interactive service principals.
- The account, device and household-membership data model, and a stateless client for the provider's account API.
- Capability primitives: tokens, principals and verification.
- An HTTP client for an identity service's household routes.

**Does not exist yet**

- An identity service. The routes the client calls belong to a server that is not part of this crate.
- A second provider: the Auth0 constructor is a stub that panics.
- An OS-keychain `TokenCache`. It is planned, not shipped.
- The `claim` module the Kit registry lists for this Kit: it is not on the repository's main branch.

## Source

Public repository `identity-kit`. Published on crates.io as [`slashbuilder-identity-kit`](https://crates.io/crates/slashbuilder-identity-kit), version 0.2.0.
