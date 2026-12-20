---
title: "Application Kit"
---

# Application Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** The application runtime, a replicated key-value store, and a `kit.toml` with a service entry point exist on the main branch. The service is not shown running under the kernel on the live cluster.

## What it is

Application Kit owns the application side of BenixOS: the application manifest (`app.json`: an id, a version, and the opt-in Kits an app declares), resolution of an app's directories and settings with test and scratch modes, a presence roster, a Venue session, and `SyncedStore`, a replicated key-value store with compare-and-set revisions, change watches, snapshots and multi-device replication.

It succeeds App Context Kit, which is retired. One specification and shared conformance fixtures are checked by a Dart and a Rust implementation.

## Service

**Role `application`.** Service binary `benixos-app`, built from this repository, with a `kit.toml` at the repository root. Hearth service `benixos.application/1`; it provides `application@1` and requires `storage@1`.

It answers the five mandatory ops (`describe`, `health`, `doctor.list`, `doctor.run`, `shutdown`) and two of its own: `app.status` and `app.validate`. It reads the endpoint the kernel hands it (`BENIX_ENDPOINT_FD=3`) ; the service binary opens no listening socket. The library beside it still contains older networking code that the service does not use. The manifest's binary digest is a placeholder to be filled at package time.

The `benix app` verb in release 0.2 runs the earlier standalone tool, not this service.

## Depends on and used by

**Depends on:** no other Kit as a required crate. A `remote` feature, on by default, depends on [Venue Kit](40-venue-kit.html) by a local path. Standalone spike crates in the repository depend on [Fabric Kit](40-fabric-kit.html), [Message Kit](40-message-kit.html), [Storage Kit](40-storage-kit.html) and [Identity Kit](40-identity-kit.html). The service manifest requires the `storage` profile.

**Used by:** the demo applications in the repository.

## What exists and what does not

**Exists**

- The manifest, resolution and settings rules, checked by shared fixtures in Dart and Rust.
- `SyncedStore` in both languages, with tests.
- In-memory and worker-executor Hearth adapters in the crate, and a separate spike crate that uses Fabric Kit.
- The service entry point, with tests of the service contract.

**Does not exist yet**

- A rewritten README and crate name: the repository still describes and names the earlier App Context Kit.
- `SyncedStore` on top of Storage Kit.
- Taking over the existing application-server process: the Kit registry leaves that decision to a later line.
- Capability declarations in the manifest: the Kit registry names them, and this page did not find them in the code.

## Source

Repository `application-kit`: not yet public. Not published on crates.io. The earlier App Context Kit is published as `slashbuilder-app-context-kit`, version 0.1.0.
