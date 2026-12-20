---
title: "4. Kits"
---

# 4. Kits

> [!info] State
> The Kit model is settled. **No Kit is `stable`.** Message Kit and Fabric Kit are `pre-release`. Media Kit and four device Kits that are set aside are `design`. The rest are `alpha`.
>
> Three Kits ship a service manifest and a service entry point on their main branch: Inference Kit, Errand Kit and Application Kit. None is shown running under the kernel on the live cluster.

A **Kit** is a focused unit that owns one job and exposes an API other things build on. **Products compose Kits.** The dependency graph is acyclic. Most Kits are Rust, with a Flutter and Dart facade where a UI platform needs one. Each active Kit has its own page, linked from the catalog below. Status labels come from the **Kit registry**, the studio's list of Kits with a status for each.

## When something becomes a Kit

A Kit is a **domain**, not a protocol or a feature. A new Kit needs:

1. two independent consumers,
2. an invariant no existing Kit holds, and
3. more than a module's worth of surface.

Anything that fails the test is a module of an existing Kit. Identity Kit holds `claim`, Fabric Kit holds `stream`, Substrate Kit holds `host`, and Interface Kit holds `mold`.

The Kit registry keeps the earlier entry for each folded Kit. It lists Mold Kit as its own entry, with a status, so the catalog below does too. The `claim`, `stream` and `host` entries carry no status and are not catalog rows. None of the four modules is on the main branch of the Kit that now holds it.

## Status vocabulary

Evidence is the test, not intent.

| Status | Means |
|---|---|
| `design` | A document; no code to speak of |
| `scaffold` | A skeleton nothing depends on |
| `alpha` | Real code and tests, no stable API |
| `pre-release` | Published, depended on, API settling |
| `stable` | API frozen with a versioning promise |

## One Kit, one service, one binary

A Kit that runs something follows one rule: **one Kit, one service role, one binary.**

- **The kernel links a short list.** `benix serve` links only Hearth (Message Kit and Fabric Kit), `libbenix`, Storage Kit, Identity Kit for grant verification, and Venue core. Those Kits have no service of their own.
- **Every other Kit that runs something ships its own service binary**, built from its own repository, plus a Kit manifest, `kit.toml`. The manifest names the Kit, the service (`exec`, `requires`, `provides`), the command-line verbs the Kit adds, and its doctor checks.
- **The service speaks Hearth.** It answers five mandatory ops, `describe`, `health`, `doctor.list`, `doctor.run` and `shutdown`, under `benixos.<role>/<major>`, for example `benixos.inference/1`. Role names are things like `inference`, `agent` and `application`.
- **No Kit service binds a socket.** The kernel hands each one a pre-opened local endpoint.
- **A Kit with no service is a library.**

### Where it stands in release 0.2

| Role | Kit | Binary | Op group |
|---|---|---|---|
| `inference` | [Inference Kit](40-inference-kit.html) | `benixos-inference` | `benixos.inference/1` |
| `agent` | [Errand Kit](40-errand-kit.html) | `benixos-agent` | `benixos.agent/1` |
| `application` | [Application Kit](40-application-kit.html) | `benixos-app` | `benixos.application/1` |

Each of the three has a `kit.toml` at its repository root and tests of the service contract. The digest in each manifest is a placeholder to be filled when the Kit is packaged.

The kernel side is not yet fully in place. The `benix` crates do not yet depend on Storage Kit, Identity Kit or Venue Kit, and Venue's `venued` is still a separate HTTP service that binds its own listener. The Hearth hub is planned as a Kit service, and no Kit in the Kit registry owns it yet; see [Roadmap](15-roadmap.html).

## The catalog

The Service column says what the Kit contributes under the rule above.

### Protocol

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Message Kit**](40-message-kit.html) | pre-release | Linked into the kernel | The Hearth envelope, the T/R/D grammar, the `RemoteTransport` trait, and the local `AF_UNIX SOCK_SEQPACKET` bus |
| [**Fabric Kit**](40-fabric-kit.html) | pre-release | Linked into the kernel | The Hearth SDK: pub/sub, pairing, family-graph client; module `stream` |
| [**Spec Kit**](40-spec-kit.html) | alpha | Library | Spec shape, version rules and the conformance harness other Kits import |

### Data and identity

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Storage Kit**](40-storage-kit.html) | alpha | Linked into the kernel | Content-addressed storage: BLAKE3, chunking, Zstd packfiles, per-partition isolation |
| [**Identity Kit**](40-identity-kit.html) | alpha | Linked into the kernel | `ServicePrincipal`, account and family types, an OIDC client, capability primitives; module `claim` |
| [**Stash Kit**](40-stash-kit.html) | alpha (not re-checked) | None defined | Working-memory layer on Storage Kit. No repository exists |

### Placement and runtime

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Venue Kit**](40-venue-kit.html) | alpha | Linked into the kernel by the rule; `venued` today | One registry and planner for every place work can run |
| [**Errand Kit**](40-errand-kit.html) | alpha | Role `agent` | Gated, sandboxed agent runs: credentials dropped, verdict computed in code, hand-back waits for consent |
| [**Substrate Kit**](40-substrate-kit.html) | alpha | Library | Linux and dockerd lifecycle, cgroup, mount and principal layer; module `host` |
| [**Service Kit**](40-service-kit.html) | alpha | Library | `axum` and `tower` service foundation: structured errors, config, middleware |

### Apps and interface

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Application Kit**](40-application-kit.html) | alpha | Role `application` | The application runtime: application manifests, resolution and settings, `SyncedStore` (replicated key-value state). The canonical successor to App Context Kit |
| [**Interface Kit**](40-interface-kit.html) | alpha | Library | Cross-platform UI patterns; module `mold` |
| [**Mold Kit**](40-mold-kit.html) | alpha | Library | Chooses how an installed service is drawn. Registered as a module of Interface Kit |
| [**Work Strip Kit**](40-work-strip-kit.html) | alpha | Library | Workflow as one component; module `dispatcher` |
| [**Media Kit**](40-media-kit.html) | design | Designed, not built | Household audio and video I/O |

> App Context Kit, which this chapter listed before, is **legacy**: Application Kit supersedes it and the repository is kept for history.

### Intelligence and build

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Inference Kit**](40-inference-kit.html) | alpha | Role `inference` | Local-first, egress-gated inference orchestration |
| [**Manifest Kit**](40-manifest-kit.html) | alpha | None; build time only | Generate operating systems from a manifest |

### Device stack, set aside

The Kit registry folds these four into one combined entry for a device program, and that entry is set aside. Each keeps its own status and page.

| Kit | Status | Service | Job |
|---|---|---|---|
| [**Platform Kit**](40-platform-kit.html) | design | Designed, not built | Board bring-up for two board families |
| [**Device Kit**](40-device-kit.html) | design | Designed, not built | Display, audio, input and sensor abstractions |
| [**Score Kit**](40-score-kit.html) | design | Designed, not built | The per-device conductor framework |
| [**App Store Kit**](40-app-store-kit.html) | design | Designed, not built | Installable-app runtime, manifest, signing and catalog |

## Dependencies

```mermaid
flowchart BT
  MSG["Message Kit"]
  FAB["Fabric Kit"] --> MSG
  IDK["Identity Kit"]
  SUB["Substrate Kit"] --> IDK
  SPEC["Spec Kit"]
  STO["Storage Kit"] -. "tests" .-> SPEC
  IDK -. "tests" .-> SPEC
  INF["Inference Kit"] -. "requires storage" .-> STO
  ERR["Errand Kit"] -. "requires" .-> INF
  ERR -. "requires storage" .-> STO
  APP["Application Kit"] -. "requires storage" .-> STO
  APP -. "optional" .-> VEN["Venue Kit"]
  APP -. "integration crate" .-> FAB
  SVC["Service Kit"]
  GW["gateway (not a Kit)"] --> FAB
  GW --> IDK
```

Solid arrows are declared Cargo dependencies, read from each repository's main branch. Dotted arrows are other relationships: development-only dependencies used by conformance tests, `requires` entries in a service manifest, an optional feature, and a separate integration crate. Service Kit has no declared consumer. This is not a generated Cargo graph.

## Next

[5. Nodes](05-nodes.html)
