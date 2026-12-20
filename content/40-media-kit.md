---
title: "Media Kit"
---

# Media Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **design.** A document. The repository holds licensing and metadata only.

## What it is

Media Kit is designed to own household audio and video I/O across platforms: audio sink routing, clock-synced LAN audio with latency reporting for lip-sync, bridges to closed consumer speakers, camera streams, and opaque, capability-gated stream and sink handles that applications use without seeing the device.

## Service

**Designed, not built.** No service is defined.

The design anticipates host-level I/O daemons, installed by the device owner and gated by a security pass. How that fits the one-service rule is not settled. See [One Kit, one service, one binary](04-kits.html).

## Depends on and used by

**Depends on:** nothing yet. Per the Kit registry, the design touches [Venue Kit](40-venue-kit.html) for endpoint metadata, [Fabric Kit](40-fabric-kit.html) for transport, [Identity Kit](40-identity-kit.html) for typed grants, and [Application Kit](40-application-kit.html) and [Interface Kit](40-interface-kit.html) for the handles and a sandboxed surface.

**Used by:** nothing.

## What exists and what does not

**Exists**

- A repository with licensing and metadata.

**Does not exist yet**

- Code, a spec or a manifest in the repository.

## Source

Repository `mediakit`: not yet public. Not published on crates.io.
