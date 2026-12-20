---
title: "App Store Kit"
---

# App Store Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **design.** The Kit registry's label. What exists is a small code skeleton with five unit tests; nothing depends on it. The Kit registry has folded this Kit into a combined entry for a device program, and that entry is set aside. Work on it is paused.

## What it is

App Store Kit is the runtime for installable third-party apps on a device: container runtime integration, OCI manifest handling, a capability gate, a catalog, and app signing and verification.

Its runtime binding is a different container runtime from the one [Substrate Kit](40-substrate-kit.html) uses. The Kit registry records that choice as unresolved.

## Service

**Designed, not built.** No service is defined, and no `kit.toml` or service binary was found in its repository.

## Depends on and used by

**Depends on:** no other Kit as a crate.

**Used by:** nothing.

## What exists and what does not

**Exists**

- Modules for capability, catalog, manifest, runtime and signing, with five unit tests.

**Does not exist yet**

- A decision between its container runtime and Substrate Kit's.
- A manifest vocabulary reconciled with the service catalog's schema.
- A service, a manifest or a published crate.

## Source

Repository `appstore-kit`: not yet public. Not published on crates.io. The repository is archived; the code lives in a combined repository that is also not public.
