---
title: "10. Data and identity"
---

# 10. Data and identity

> [!info] State
> **Storage Kit: alpha; not yet for real secrets.** The volume driver is a proof of concept.
>
> **Identity Kit: alpha.** The household client is real; the identity service it calls is not part of the Kit. The authorization engine is not built.

## Storage

### Storage Kit

A content-addressed binary storage engine:

- **BLAKE3** addressing,
- **FastCDC or fixed-size chunking** with recursive fragmentation,
- **Zstd-compressed packfiles**,
- **per-partition isolation and dedup**, with async local, S3 and HTTP backends,
- and, since 0.2.1, a **namespace layer**: one file tree over mounted backends.

The address of record is `(partition_id, content_id)`. Partitions are created explicitly. The interface is locked and gated by a conformance suite in CI. It is pre-1.0, and a breaking change bumps the minor version. The latest published release is 0.2.1.

**Merged, not released:** an encrypted store, in a `d1` module on the main branch: encrypted blocks, signed mutable heads and a printed recovery card. It is additive. The packfile format is still v3, and the published release does not contain the module. Its end-to-end tests pass.

**Not yet:** a v4 on-disk format with a key-and-encryption seam, which is in design, and tiered or cached block storage.

### Volume driver

A FUSE mount and Docker volume plugin over Storage Kit. It is a **proof of concept**, and it is needed before *stateful* placement. Until then BenixOS is **stateless-only**: the executor has no storage for workloads. A workload's storage will be a typed, owner-granted resource, never a host path.

## Identity

| Piece | Role |
|---|---|
| **Identity Kit** | The client library: `ServicePrincipal`, `Account`, an OIDC client, and a client for an identity service's household and membership records. Published as 0.2.0 |
| **`ServicePrincipal`** | A **plain grant-holding subject with no persisted circle or tier**. A household is *emergent*: the set of principals holding grants on shared resources, never a stored role |
| **Identity provider** | Authenticates a person to the consent step |
| **Claim** | Binds a device to an owner ([Nodes](05-nodes.html)). The Kit registry lists it as Identity Kit's `claim` module; that module is not on the repository's main branch or in the published crate, and the box-side claim agent is a separate program |

### The rule that matters

**An identity provider authenticates a person. It is never an input to a node's grant check.** Grants are owner-signed and verified offline ([Grants and enforcement](07-grants-and-enforcement.html)).

For a hosted deployment, a standard identity provider is the back end. A local household deployment needs a local realm, a link table and signed logs.

### What is on the main branch, unreleased

A capability-token library with an offline verifier: the owner-rooted, attenuable grants of [Grants and enforcement](07-grants-and-enforcement.html), as a library. No node calls it.

### Not yet built

- The **authorization engine**. Identity Kit is the client side only.
- The **identity service** behind the household client. Two of its routes, creating a child account and emancipation, answer "not yet supported".
- The **owner's account log**, which the node pins at claim, is a proposed format (not re-checked).

## Next

[11. Hosts and DeviceNix](11-hosts-and-devicenix.html)
