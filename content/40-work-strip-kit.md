---
title: "Work Strip Kit"
---

# Work Strip Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A spike. Three parts exist in one repository, and nothing is published. The name is provisional.

## What it is

Work Strip Kit is workflow as one component. A **work strip** joins a ticket, its pull request and its build, and says which bay it sits in. The **Desk** draws the strips.

The **dispatcher client** talks to the engine that does the work: pairing, signed commands, sealed chat, the work queue and engine administration. A **records** store holds tickets, releases, stages and jobs for a product pipeline.

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

The records store ships a `strip-records` command for one machine. Its source describes a records service that would own the database and be reached over Hearth. No such service binary was found on the main branch, and there is no `kit.toml`. A records daemon built from separate pipeline code runs on the cluster today; no Kit owns that role yet. The dispatcher crate has an optional `v2` feature that depends on Fabric Kit.

## Depends on and used by

**Depends on:** [Interface Kit](40-interface-kit.html), which its screens use, per the Kit registry. It vendors fixtures from [Errand Kit](40-errand-kit.html)'s `queue.json` contract.

**Used by:** two client applications, per the Kit registry.

## What exists and what does not

**Exists**

- The Desk model, source parsers, correlation engine and screens, in Dart.
- The dispatcher client in Rust and Dart: a command key, wire v1 chat cryptography, queue models, pairing and transport.
- The records store in Rust over SQLite, with a command line.

**Does not exist yet**

- Publication. The Rust crates are marked unpublished.
- A settled name.
- A shared code path between the Desk and the dispatcher client. They share a repository and no code.
- A records service behind Hearth.

## Source

Repository `work-strip-kit`: not yet public. Not published on crates.io.
