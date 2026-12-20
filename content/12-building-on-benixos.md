---
title: "12. Building on BenixOS"
---

# 12. Building on BenixOS

> [!info] State
> **Application Kit: alpha**, the canonical successor to App Context Kit, which is **legacy**. Three ways to run something exist today: a container under the Venue executor, a Kit service under the kernel, and a Wasm app installed by a signed order. How a third party would package and publish an app is **Draft**.

## What can run on a node

| Kind | Delivered as | State |
|---|---|---|
| **A container** | An OCI image, named in the executor's allow list | **Built**: the Venue executor runs it under local policy. The four Linux nodes of the live cluster run the executor and report Ready |
| **A Kit service** | A native binary described by a `kit.toml`, started by `benix serve` | **Built** for Linux (Ubuntu 24.04 only). Not shown running as a service on the live cluster. The kernel starts a Kit from `owner` or `dev` on the operator's word, or from BenixOS or a fork through a signed lock; there is no install path for anyone else's |
| **A Wasm app** | One component, installed on one host by an owner-signed order (`benix app`), with a per-device list of who may open it | **Built**: twelve signed apps installed on one node (recorded by a person's written sign-off) |
| **A binary, through the distribution mechanism** | A signed artifact, only if the operator allows | **Partial**: a prototype with throwaway keys ([Distribution](09-distribution.html)) |
| **A service behind the gateway** | A glue plus the upstream service | **Built**, outside Venue and outside the release 0.2 exit check ([Gateway](08-gateway-and-services.html)) |

A workload's language is not the OS's concern. The OS runs it.

## Application Kit

Application Kit is the application runtime Kit. The Kit registry gives it three things: application manifests and capability declarations, `SyncedStore` (replicated key-value state), and the `app` Kit service.

What its main branch holds today:

- **A manifest parser.** An application's `app.json` is read for a reverse-DNS id, a name, a version, the list of Kits it uses, an environment prefix and a Venue mode. It does not read capability declarations yet.
- **`SyncedStore`**, in Rust and in Dart with the same wire shape: key-value state with compare-and-swap writes, prefix watches, snapshots and catch-up from a sequence number. It keeps its state in memory and in snapshot files; it does not sit on Storage Kit yet.
- **The `app` Kit service**, `benixos-app`, with a `kit.toml`. It answers the mandatory Kit service operations plus `app.status` and `app.validate`, and it asks for a Storage Kit partition, `household/shared`. The entry hash in its `kit.toml` is a placeholder until the binary is packaged.
- **A work runtime.** A worker daemon reachable over TCP or a Unix socket, with no authentication of its own (it must be bound to loopback or a restricted socket), an executor backed by Venue that moves work to another worker if one dies mid-run, and a transport adapter shaped like Hearth topics over a pluggable link (it does not depend on Fabric Kit itself).

The repository is private, and its README still describes the earlier Kit.

## App Context Kit (legacy)

Application Kit supersedes this Kit, and its repository is kept for history. This is what it did:

One spec, two implementations (a Dart core with a Flutter companion, and a Rust crate), both held to **shared conformance fixtures**. It gives an app:

- an **identity**,
- **directories and settings**, with **test and scratch modes**,
- a **roster presence** entry,
- a **Venue session**, and
- **opt-in peers**.

## Other Kits an app composes

| Need | Kit |
|---|---|
| Declare an application and keep its replicated state | Application Kit |
| Talk to the household | Fabric Kit over Message Kit |
| Place work on a machine | Venue Kit |
| Store content | Storage Kit |
| Know who someone is | Identity Kit |
| Run a gated agent task | Errand Kit |
| Local model inference | Inference Kit |
| UI | Interface Kit |
| A workflow strip | Work Strip Kit |

## What a workload needs from the node

A small, read-only web service is a useful test of the mechanism. It forces the gaps that matter.

| Needs | What the node must provide | Today |
|---|---|---|
| A directory mounted **read-only** | A typed, owner-granted resource, **never a host path** | None. Policy v0 refuses every mount |
| A **secret file** | Secrets delivery: not an environment variable, a command line or an image layer | Not built. The policy refuses an environment value shaped like a credential |
| **Exposure with no network** | The node proxies a Unix socket to loopback or the fabric | Not built. A policy can allow a published port, bound to loopback by default |
| An image to **pin by digest** | A registry whose manifest digest a lock can name | The policy accepts a digest pin and always pulls a tag |
| An **unprivileged user** | The node's own user, not a uid baked into the image | A fixed non-root uid from the policy |

## Next

[13. The security model](13-security-model.html)
