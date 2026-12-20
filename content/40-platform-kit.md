---
title: "Platform Kit"
---

# Platform Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **design.** The Kit registry's label. What exists is a small code skeleton with five unit tests; nothing depends on it. The Kit registry has folded this Kit into a combined entry for a device program, and that entry is set aside. Work on it is paused.

## What it is

Platform Kit is the board bring-up layer for two device board families, one ARM64 and one AMD64 micro-ATX, selected by feature flags: boot, GPIO, ATX and bus enumeration. It is the lowest layer of that device stack.

It is deliberately not the household Linux and dockerd substrate. That is [Substrate Kit](40-substrate-kit.html)'s job.

## Service

**Designed, not built.** No service is defined, and no `kit.toml` or service binary was found in its repository.

## Depends on and used by

**Depends on:** no other Kit.

**Used by:** [Device Kit](40-device-kit.html) sits above it, per the crate header.

## What exists and what does not

**Exists**

- Modules for each board family, boot and board metadata, with five unit tests.

**Does not exist yet**

- Anything that depends on it.
- A service, a manifest or a published crate.

## Source

Repository `platform-kit`: not yet public. Not published on crates.io. The repository is archived; the code lives in a combined repository that is also not public.
