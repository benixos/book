---
title: "Stash Kit"
---

# Stash Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** The Kit registry's label, not re-checked here: there is no repository to check it against.

## What it is

The Kit registry describes Stash Kit as a content-addressed working-memory layer: pure data and operations with no device knowledge. A stash is a manifest anchored on a document's context rather than its bytes, so it survives edits and renames. The Kit registry describes content sealed under per-principal keys and deletion by destroying a key. None of those properties is checked here.

## Service

**None defined.** The Kit registry describes a library layer. There is no repository to look in for a `kit.toml` or a service binary.

## Depends on and used by

**Depends on:** [Storage Kit](40-storage-kit.html) for bytes, per the Kit registry.

**Used by:** nothing yet.

## What exists and what does not

**Exists**

- A Kit registry entry with a description and a list of intended modules.

**Does not exist yet**

- A public repository: none has been created.
- A published crate.
- Anything this Book can verify. Treat the description as a draft.

## Source

No repository yet. Not published on crates.io.
