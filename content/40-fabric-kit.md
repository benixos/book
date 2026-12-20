---
title: "Fabric Kit"
---

# Fabric Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **pre-release.** Published on crates.io. The client library for the Hearth hub exists and has had several rounds of security review. It has not been audited by a third party.

## What it is

Fabric Kit is the Rust client for Hearth. An application uses it to connect to a hub over WebSocket and complete the handshake, publish and subscribe to topics, pair devices, verify the household roster, and seal and open end-to-end encrypted payloads.

It does not define the protocol, which is specified separately, and it does not include the hub. It takes its wire types from [Message Kit](40-message-kit.html). See [Hearth](03-hearth.html).

## Service

**Planned: linked into the kernel.** Under the [One Kit, one service, one binary](04-kits.html#one-kit-one-service-one-binary), Hearth (Message Kit and Fabric Kit) is part of `benix serve` and is not a service of its own. This Kit has no `kit.toml`, no service binary and no `benixos.<role>/<major>` op group, and none was found in its repository.

In the 0.2 code the Hearth host and device binaries in the BenixOS repository depend on the published crate. The `benix` crates themselves do not yet depend on it.

## Depends on and used by

**Depends on:** [Message Kit](40-message-kit.html), which owns the one canonical copy of the wire types.

**Used by:** the Hearth host and device binaries in the BenixOS repository, the gateway, and Application Kit's Hearth integration crate. By the rule above, the kernel as well.

## What exists and what does not

**Exists**

- A tag-correlated publish and subscribe client over WebSocket, with the public web roots or a pinned household CA.
- Device pairing, the roster verifier, sender authentication for sealed frames, and a pin store for device keys.
- Key wrapping with HPKE and payload sealing with XChaCha20-Poly1305.
- Golden wire vectors and an end-to-end encrypted messaging test.

**Does not exist yet**

- A third-party audit.
- A refusal of plain `ws://` to remote hosts when no pinned CA is configured: it is accepted today, and the token then travels unencrypted. Use `wss://`.
- A stable API. Breaking changes between 0.x minor versions are listed in the changelog.
- The `stream` module the Kit registry lists for this Kit: it is not on the repository's main branch.

## Source

Public repository `fabric-kit`. Published on crates.io as [`slashbuilder-fabric-kit`](https://crates.io/crates/slashbuilder-fabric-kit), version 0.1.1.
