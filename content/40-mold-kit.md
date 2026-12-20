---
title: "Mold Kit"
---

# Mold Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A small, pure library with 14 unit tests exists. The Kit registry has folded this Kit into Interface Kit as a module.

## What it is

Mold Kit decides how an installed service is drawn. Given a mount path and whatever a client knows about the service there (a catalog id, a category, or a runtime manifest's kind), `select_mold` returns one of seven molds: `tiles`, `stats`, `library`, `activity`, `jobs`, `resources` or `keyvalue`. A second function resolves the display name, and a third builds the credit line.

The functions are pure and total: no I/O, no clock, no locale, no randomness. That is what lets one implementation serve several clients.

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

## Depends on and used by

**Depends on:** no other Kit.

**Used by:** per the Kit registry, a client application, through a git dependency. It is now registered as a module of [Interface Kit](40-interface-kit.html).

## What exists and what does not

**Exists**

- `select_mold`, the display-name resolver and the credit-line helper, with a versioned mold table and 14 unit tests.

**Does not exist yet**

- The move into Interface Kit's repository: the code is still in the original repository, which is archived.
- Publication: the crate is marked unpublished.

## Source

Repository `mold-kit`: not yet public. Not published on crates.io. The repository is archived.
