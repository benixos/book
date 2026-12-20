---
title: "Substrate Kit"
---

# Substrate Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** Real code for container lifecycle over a local dockerd exists and is tested. Linux is the supported platform.

## What it is

Substrate Kit runs containers on a single Linux host over the local dockerd, and binds what runs there to an identity. It owns container and process lifecycle, cgroup and mount-namespace resolution, declarative named-volume and port mounts, and the **embodiment** of a service principal: resolving a running container to the `ServicePrincipal` type that [Identity Kit](40-identity-kit.html) defines.

Any Docker-capable Linux host qualifies, never one specific board. See [Hosts and DeviceNix](11-hosts-and-devicenix.html).

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

## Depends on and used by

**Depends on:** [Identity Kit](40-identity-kit.html). It is a real run-time dependency, because the public API returns Identity Kit's `ServicePrincipal`.

**Used by:** no Kit in the Kit registry declares it as a dependency.

## What exists and what does not

**Exists**

- `lifecycle`: dockerd-backed create, start, stop and remove, with restart policy, ports, user-defined networks and named volumes; unit tests and live-Docker tests.
- `cgroup`: read-only resolution of a process's cgroup v2 path.
- `mount`: a mount-namespace handle and named-volume declarations. Bind mounts are rejected by design.
- `principal`: `embody()` binds a container to a `ServicePrincipal`.

**Does not exist yet**

- The `socket` module: it is a stub with one doc comment.
- Container resource limits, registry-pull credentials and secret delivery, label lookup and Docker health-check wiring.
- Resolution of cgroups and mounts on macOS or Windows. The crate compiles there, but those paths read the Linux `/proc` filesystem.
- The `host` module the Kit registry lists for this Kit: it is on a separate branch, not on the main branch.

## Source

Public repository `substrate-kit`. Published on crates.io as [`slashbuilder-substrate-kit`](https://crates.io/crates/slashbuilder-substrate-kit), version 0.1.0.
