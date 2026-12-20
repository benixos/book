---
title: "Storage Kit"
---

# Storage Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** Real code and tests exist and the crate is published. Not yet for real secrets.

## What it is

Storage Kit is the content-addressed store. It addresses data by BLAKE3 hash, splits it into chunks (content-defined or fixed-size), fragments large files recursively so a single reference list stays small, writes Zstd-compressed packfiles, and isolates and de-duplicates data **per partition**.

A namespace layer presents one file tree over mounted backends. The crate has local, HTTP and S3 backend modules.

## Service

**Planned: linked into the kernel.** Under the [One Kit, one service, one binary](04-kits.html#one-kit-one-service-one-binary), Storage Kit is part of `benix serve` and is planned to hold the kernel's own state. It has no `kit.toml`, no service binary and no `benixos.<role>/<major>` op group, and none was found in its repository.

Other Kits' service manifests declare `requires = ["storage@1"]`, meaning they consume it through the kernel. In the 0.2 code the `benix` crates do not yet depend on the crate.

## Depends on and used by

**Depends on:** no other Kit at run time. [Spec Kit](40-spec-kit.html) is a development dependency for conformance tests.

**Used by:** the kernel, by the rule above. The service manifests of [Inference Kit](40-inference-kit.html), [Errand Kit](40-errand-kit.html) and [Application Kit](40-application-kit.html) each declare a requirement on `storage@1`. A separate public storage tool uses the engine.

## What exists and what does not

**Exists**

- BLAKE3 addressing, chunking, recursive fragmentation, Zstd packfiles and per-partition isolation.
- The namespace layer and the backend modules.
- A public surface at the crate root that is frozen against accidental change; the crate is pre-1.0 and has no stability promise. Changes are recorded in the changelog.

**Does not exist yet**

- Use for real secrets. Do not store real secrets through it yet.
- A stable API. The crate is pre-1.0.

## Source

Public repository `storage-kit`. Published on crates.io as [`slashbuilder-storage-kit`](https://crates.io/crates/slashbuilder-storage-kit), version 0.2.1.
