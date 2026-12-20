---
title: "Device Kit"
---

# Device Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **design.** The Kit registry's label. What exists is a small code skeleton with a few unit tests; nothing depends on it. The Kit registry has folded this Kit into a combined entry for a device program, and that entry is set aside. Work on it is paused.

## What it is

Device Kit is the hardware abstraction layer for the device stack: display, audio, input and sensors, plus a device-enumeration runtime. It sits above [Platform Kit](40-platform-kit.html).

## Service

**Designed, not built.** No service is defined, and no `kit.toml` or service binary was found in its repository.

## Depends on and used by

**Depends on:** no other Kit as a crate. The crate header places it above [Platform Kit](40-platform-kit.html).

**Used by:** [Score Kit](40-score-kit.html), per the crate header.

## What exists and what does not

**Exists**

- Modules for audio, display, input, sensors and enumeration, with a few unit tests.

**Does not exist yet**

- Working drivers or an enumeration runtime beyond the module skeleton.
- A service, a manifest or a published crate.

## Source

Repository `device-kit`: not yet public. Not published on crates.io. The repository is archived; the code lives in a combined repository that is also not public. A different crate with the same name exists on crates.io; it is not this Kit.
