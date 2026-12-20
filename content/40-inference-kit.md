---
title: "Inference Kit"
---

# Inference Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** Published on crates.io. Real code and tests exist, with a `kit.toml` and a service entry point on the main branch. The service is not shown running under the kernel on the live cluster.

## What it is

Inference Kit is local-first inference orchestration. It gives an application one inference API over local models and, only when you opt in, cloud providers. It has a model registry whose files are hash-verified, routing with a privacy gate that fails closed, egress control, and a spend ledger.

The default build is local-only and sends nothing anywhere. Cloud adapters and local backends are opt-in features.

## Service

**Role `inference`.** Service binary `benixos-inference`, built from this repository, with a `kit.toml` at the repository root. Hearth service `benixos.inference/1`; it provides `inference@1` and requires `storage@1`. It runs under the native executor, node-local, with a GPU optional.

It answers the five mandatory ops (`describe`, `health`, `doctor.list`, `doctor.run`, `shutdown`) and four of its own: `infer`, `backends.list`, `models.list` and `route.classify`. It reads the endpoint the kernel hands it (`BENIX_ENDPOINT_FD=3`) and contains no socket code. The manifest's binary digest is a placeholder to be filled at package time.

The `inference-kit` command is a separate client binary, not the service.

## Depends on and used by

**Depends on:** no other Kit as a crate. Its service manifest requires the `storage` profile from [Storage Kit](40-storage-kit.html).

**Used by:** [Errand Kit](40-errand-kit.html)'s service manifest requires the `inference` profile.

## What exists and what does not

**Exists**

- A core trait and model registry with YAML catalogs and BLAKE3-verified files.
- Candle backends for text, image and embedding requests, as opt-in features; a GPU path that is a proof of concept.
- Egress policy, credential sources, a spend ledger and provider adapters, as opt-in features.
- The service entry point and manifest, with tests of the service contract.

**Does not exist yet**

- Message transport and storage integration in the library itself.
- A stable API. The crate is pre-1.0 and its changelog lists changes.
- Egress control for calls that bypass the router. The README lists which calls those are.

## Source

Public repository `inference-kit`. Published on crates.io as [`slashbuilder-inference-kit`](https://crates.io/crates/slashbuilder-inference-kit), version 0.2.0.
