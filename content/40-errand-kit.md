---
title: "Errand Kit"
---

# Errand Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** The errand lifecycle, its contract schemas and a `kit.toml` with a service entry point exist on the main branch. The service is not shown running under the kernel on the live cluster.

## What it is

An **errand** is a bounded piece of delegated work. Errand Kit owns its lifecycle and data contract: **prepare** with credentials, **verify the boundary**, run an untrusted worker with a hard tool allowlist and no credentials, check engine-owned gates, **record** the result, and wait for a person before anything is applied.

The verdict is computed in code, not by the worker. The Kit never pushes. It does not own UI, model hosting, memory or CI job definitions.

## Service

**Role `agent`.** Service binary `benixos-agent`, built from this repository, with a `kit.toml` at the repository root. Hearth service `benixos.agent/1`; it provides `agent@1` and requires `storage@1` and `inference@1`.

It answers the five mandatory ops (`describe`, `health`, `doctor.list`, `doctor.run`, `shutdown`) and three of its own: `agent.status`, `agent.risks` and `agent.validate`. It reads the endpoint the kernel hands it (`BENIX_ENDPOINT_FD=3`) and contains no socket code. The manifest's binary digest is a placeholder to be filled at package time.

The separate `errand` command is the client that runs errands.

## Depends on and used by

**Depends on:** no other Kit as a crate. Its service manifest requires the `storage` and `inference` profiles, which [Storage Kit](40-storage-kit.html) and [Inference Kit](40-inference-kit.html) provide.

**Used by:** [Work Strip Kit](40-work-strip-kit.html) vendors its `queue.json` contract fixtures.

## What exists and what does not

**Exists**

- The engine, risk tiers with hard tool allowlists, credential-shaped-name detection, built-in and recipe gates, and patch building from a pristine tree.
- JSON Schemas and valid and invalid fixtures for the run record, hand-back and queue snapshot.
- The service entry point and manifest, with tests of the service contract.

**Does not exist yet**

- Running an errand through the service. The service answers status, risk-tier and validation questions; errands run through the `errand` command.
- A stable API or contract: both may change before 1.0.

## Source

Public repository `errand-kit`. Published on crates.io as [`slashbuilder-errand-kit`](https://crates.io/crates/slashbuilder-errand-kit), version 0.1.0.
