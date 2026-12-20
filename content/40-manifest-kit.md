---
title: "Manifest Kit"
---

# Manifest Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** Build tooling exists. The repository's README still describes the contents from before the Kit was renamed.

## What it is

Manifest Kit generates operating systems from a manifest. The charter is that each OS or app is one manifest over a common component catalog, resolved by one build pipeline. It is build-time only and nothing of it runs on a node.

It also owns the shared target schema (`os`, `arch`, `board`, `platform`) that any Kit with more than one build target selects against.

## Service

**No service.** Build-time tooling; nothing of it runs on a node. No `kit.toml` and no service binary were found in its repository.

## Depends on and used by

**Depends on:** no other Kit as a crate.

**Used by:** per the Kit registry, the BenixOS build pipeline and the base library's cross-platform build. Its Kit-selection graph lists the other Kits.

## What exists and what does not

**Exists**

- A Kit-selection graph in Kconfig, with resolver and dependency-check scripts.
- The target schema and target list under `docs/`.
- A Yocto meta-layer and build entry scripts from the earlier tooling.

**Does not exist yet**

- The manifest schema, resolver and shared pipeline library the charter describes, as a code base. The Kit registry describes them; the repository holds scripts and documents.
- Rust code. The Kit registry lists Rust; none is on the main branch.
- A README that matches the Kit.

## Source

Repository `manifest-kit`: not yet public. Not published on crates.io.
