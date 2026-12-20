---
title: "Interface Kit"
---

# Interface Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A Flutter package with a few shared components exists. The Rust half is a scaffold.

## What it is

Interface Kit holds shared, composed UI patterns for household-computing surfaces: the dialog and outcome components that pairing, install and status flows share. It sits above the studio's design tokens, which it consumes and does not redefine, and below the app layer.

It has two platform-native surfaces for one pattern specification, Flutter for mobile and desktop clients and Rust for native shell chrome. They are not bridged, because the two widget trees share no runtime.

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

## Depends on and used by

**Depends on:** the studio's design-token package, which is not a Kit.

**Used by:** per the Kit registry, two client applications and the Venue demo; [Work Strip Kit](40-work-strip-kit.html)'s screens use it.

## What exists and what does not

**Exists**

- A Flutter package with a flow-dialog shell, an outcome card and a fingerprint text style, extracted from a client's pairing and onboarding screens.
- A browser painter for the presenter contract, a spike that is not conformant.

**Does not exist yet**

- Real Rust components: the Rust crate holds a placeholder test only.
- The `mold` module the Kit registry lists for this Kit: the code is still in its own repository. See [Mold Kit](40-mold-kit.html).
- A stable API.

## Source

Repository `interfacekit`: not yet public. Not published on crates.io.
