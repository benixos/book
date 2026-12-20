---
title: "Score Kit"
---

# Score Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **design.** The Kit registry's label. What exists is a small code skeleton with one unit test; nothing depends on it. The Kit registry has folded this Kit into a combined entry for a device program, and that entry is set aside. Work on it is paused.

## What it is

Score Kit is the per-device conductor framework: capability declarations, notification discipline, conductor patterns, and a sound-identity module. The crate header says it sits on top of [Fabric Kit](40-fabric-kit.html).

## Service

**Designed, not built.** No service is defined, and no `kit.toml` or service binary was found in its repository.

## Depends on and used by

**Depends on:** per the crate header, [Fabric Kit](40-fabric-kit.html) and [Device Kit](40-device-kit.html). Its `Cargo.toml` declares no Kit dependency.

**Used by:** nothing.

## What exists and what does not

**Exists**

- Modules for capability, conductor, notification and sound identity, with one unit test.

**Does not exist yet**

- The sound format its stated invariants refer to: no such format exists in code.
- A settled capability vocabulary. The Kit registry records an unresolved naming collision with other capability concepts.
- A service, a manifest or a published crate.

## Source

Repository `score-kit`: not yet public. Not published on crates.io. The repository is archived; the code lives in a combined repository that is also not public.
