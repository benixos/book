---
title: "Venue Kit"
---

# Venue Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A registry, planner and ledger exist, with a command line and an HTTP service. The name is provisional, and so is the `v1alpha1` API.

## What it is

Venue Kit keeps a registry of the places work can run: a machine, a VM, an API provider, a rentable cloud pool, a peripheral behind a host. It answers three questions about them. What exists and what is free (the **directory**). Whether a piece of work may run somewhere, and what it would cost (the **scheduler**, which answers Yes, No or Unknown, with reasons). Who holds what until when (the **ledger**, with leases that lapse).

It does not run the work. See [Venue](06-venue.html) for the model, the executor and the live link.

## Service

**Linked into the kernel, by the rule; not yet in the code.** Under the [One Kit, one service, one binary](04-kits.html#one-kit-one-service-one-binary), Venue core (registry, placement and the node agent) is part of `benix serve`. This Kit has no `kit.toml` and no `benixos.<role>/<major>` op group.

Today it ships two binaries: `venued`, an HTTP and JSON service that binds its own listener, and `venue`, a command line over the same registry. A Kit service under the kernel binds no socket, so `venued` does not yet follow the rule. The node-side crates in the BenixOS repository deliberately do not depend on this Kit; they use the `venued` API.

## Depends on and used by

**Depends on:** no other Kit. It does not require Hearth and does not publish its events over Hearth.

**Used by:** the BenixOS node executor and `venue-ctl`, through the `venued` API rather than the crate. Application Kit's Rust crate has an optional `remote` feature that depends on it.

## What exists and what does not

**Exists**

- Venue's own registry, authority model, planner, holds, history, heartbeat pull, host-key trust and discovery, as a library.
- `venued` with bearer tokens, a long-poll event feed and optional TLS with a pinned certificate; the `venue` command line.
- A hand-written OpenAPI document that a test checks against the router.

**Does not exist yet**

- A stable API or a cleared name.
- Support outside loopback or a trusted LAN, on any host but Linux for `venued`, or with several tenants who distrust each other.
- Running or supervising jobs, which is the node agent's work.
- An outside audit.

## Source

Repository `venue-kit`: not yet public. Not published on crates.io. The crate is marked unpublished.
