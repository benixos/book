---
title: "Service Kit"
---

# Service Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A small library exists and is tested. Metrics export is not yet wired to an endpoint.

## What it is

Service Kit is an `axum` and `tower` foundation for Rust HTTP services. It collects the parts every such service repeats: an app builder, a structured error type, a default middleware stack, layered configuration, structured tracing, and graceful shutdown.

The Kit registry also lists metrics and an audit trail as its scope. Of those, the metrics dependency is present and the audit trail is not in the code.

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

It builds services that bind their own HTTP listener. A Kit service under the kernel receives a pre-opened endpoint and binds no socket, so this library is for services outside that contract. See [One Kit, one service, one binary](04-kits.html).

## Depends on and used by

**Depends on:** no other Kit.

**Used by:** no Kit in the Kit registry declares it as a dependency.

## What exists and what does not

**Exists**

- `AppBuilder`, `AppError`, the default middleware stack, layered config loading, `observability::init` and `run` with graceful shutdown.

**Does not exist yet**

- A Prometheus endpoint: the metrics crates are dependencies, but nothing serves them yet.
- An audit trail.
- A stable API.

## Source

Public repository `service-kit`. Published on crates.io as [`slashbuilder-service-kit`](https://crates.io/crates/slashbuilder-service-kit), version 0.1.0.
