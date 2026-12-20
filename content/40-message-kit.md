---
title: "Message Kit"
---

# Message Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **pre-release.** Published on crates.io. The wire layer, the router and the local bus exist and are tested against golden wire vectors.

## What it is

Message Kit owns the Hearth **envelope** and the way two processes on one machine exchange it. It defines one protobuf message envelope, the request, response and delivery grammar (`T*`, `R*`, `D*`, plus `RError`), a router that correlates replies to requests, a local bus over `AF_UNIX` sockets, and the `RemoteTransport` trait that lets a separate component carry messages off the machine.

It does not own the Hearth protocol itself, any remote transport, or the application messages built on the envelope. The crate vendors a pinned copy of the Hearth wire schema; it does not define the schema. See [Hearth](03-hearth.html).

## Service

**Planned: linked into the kernel.** Under the [One Kit, one service, one binary](04-kits.html#one-kit-one-service-one-binary), Hearth (Message Kit and Fabric Kit) is part of `benix serve` and is not a service of its own. This Kit has no `kit.toml`, no service binary and no `benixos.<role>/<major>` op group, and none was found in its repository.

In the 0.2 code the Hearth host and device binaries in the BenixOS repository depend on the published crate. The `benix` crates themselves do not yet depend on it.

## Depends on and used by

**Depends on:** no other Kit. Its `Cargo.toml` declares no Kit dependency.

**Used by:** [Fabric Kit](40-fabric-kit.html), which consumes the envelope types and codec; the Hearth host and device binaries in the BenixOS repository; and Application Kit's Hearth integration crate. By the rule above, the kernel as well.

## What exists and what does not

**Exists**

- The envelope, its encode and decode functions with a size limit, and the `T`/`R`/`D` message set.
- A router with handler registration, tag correlation, death notification and a capability gate for off-machine delivery.
- The local bus over `AF_UNIX`: `SOCK_SEQPACKET` on Linux and Android, a length-prefixed stream backend on macOS and other Unix systems, behind a default-on `runtime` feature. On Windows the wire layer builds and the local bus is unsupported.
- Golden wire vectors under `tests/golden`, and a script that checks the vendored schema against its recorded digest.

**Does not exist yet**

- A remote transport implementation: the crate ships the seam, not a network stack.
- A stable API. Breaking changes between 0.x minor versions are possible and are listed in the changelog.
- A change to the wire package name or the wire token. Renaming either is a coordinated, breaking wire change.

## Source

Public repository `message-kit`. Published on crates.io as [`slashbuilder-message-kit`](https://crates.io/crates/slashbuilder-message-kit), version 0.2.0.
