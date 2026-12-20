---
title: "3. Hearth"
---

# 3. Hearth

> [!info] State
> **Partial.** The wire spec is public. The v0 subset (sessions, pub/sub, presence digest) is implemented by Fabric Kit, the client SDK, and by a reference hub. Message Kit implements the base layer: the envelope, tags and the T/R/D grammar. Message Kit 0.2.0 and Fabric Kit 0.1.1 are on crates.io.
>
> **Sealing is Partial.** Sealing under a household content key is implemented in Fabric Kit. Per-resource keys and content-key rotation are specified and not implemented. The capability-grant model is specified; Fabric Kit holds only a stub declaration type for it. Its `ContentKeyGrant` wraps a content key for one device and is not a capability grant.
>
> **There is no Hearth conformance suite.** Message Kit carries golden wire vectors for its own envelope code; that tests one crate, not an independent implementation.

Hearth is the wire contract between nodes. It is tier-agnostic. BenixOS depends on it; it never depends on BenixOS.

## Design discipline

Hearth borrows the discipline of Plan 9's 9P, not its encoding.

- **A small, fixed set of message types.** v1 has **24** envelope variants: nine request/response pairs, an error response, and five pushes. The target is to stay under 30. New interactions should be new *steps* of existing ones, or application-layer payloads.
- **One response per request**, matched by a per-message **tag**.
- **Pushes are a separate category.**
- **Multi-step interactions use server-issued handles.**
- **Errors are first-class.** Any request can be answered with `RError`.
- **Versioned from the first message.**

### T, R, D

| Prefix | Direction | Semantics |
|---|---|---|
| **T** | client to server | A request with a tag. The server answers with exactly one R or `RError`. |
| **R** | server to client | The response, with the same tag. |
| **D** | server to client | An unsolicited push with `tag = 0`. No reply. |

There is no fourth category.

## Two layers

| Layer | Covers | Implemented by |
|---|---|---|
| **Base** | The envelope, tags, the T/R/D grammar, `RError`, addressing | Message Kit |
| **Fabric** | Sessions, pub/sub, pairing, presence, offline catch-up, end-to-end encryption | The hub, and Fabric Kit as the client SDK |

A message is **one envelope end to end**. Crossing the box boundary swaps only the transport: a Unix socket on the device, a WebSocket to the hub. Message Kit's local bus runs over `AF_UNIX SOCK_SEQPACKET` on Linux and Android, and over a length-prefixed `AF_UNIX SOCK_STREAM` backend on macOS and other Unix systems. On Windows only the wire layer builds, and the local bus returns an unsupported error.

## Transport

- WebSocket with a versioned subprotocol string.
- One Protobuf `Envelope` per binary frame.
- Maximum message size **1 MiB**. Larger payloads go out of band.
- Timestamps are **unix milliseconds, UTC**.
- The schema package name and the WebSocket subprotocol string still carry an earlier name. Renaming either is a coordinated, breaking wire change, and it is not done.

## Session lifecycle

1. Version negotiation
2. Hello (authentication)
3. Ready
4. Heartbeats

## What the protocol covers

| Area | Content |
|---|---|
| **Topics** | Naming, subscribe, unsubscribe, publish; `DDeliver` pushes to subscribers |
| **Presence** | `DPresence` is advisory; `DSessionRevoked` ends a session |
| **Offline catch-up** | A returning device reads what it missed |
| **Device pairing** | `TPair`/`RPair`, an attestation, a displayed fingerprint |
| **Roster** | Devices read the household roster and verify its attestations in a fixed order |
| **Sealing** | End-to-end encrypted payloads under a household content key (implemented in Fabric Kit), and a capability-grant model (specified; not implemented in Fabric Kit) |

The spec's own status note records one gap in the reference hub, as checked against its source on 27 October 2026: the reference hub has no handler for `TUnsubscribe`, which the schema defines, and answers it with an unknown-message-type error. It also records, from a check on 11 November 2026, that the reference hub does not echo the `quickring.v1` subprotocol and that Fabric Kit does not offer it. Fabric Kit's current source still does not.

### What the hub can and cannot do to the roster

- It **can** withhold an entry or the whole roster, serve a stale entry, delay, reorder or refuse, and observe which device asked about which.
- It **cannot** substitute a key, fabricate a device, transplant an attestation from another household, or downgrade a v2 attestation.

Withholding and staleness are *denial*, not *substitution*. A transparency log would close that gap and is outside v1.

## How BenixOS uses Hearth

The node contract adds one Hearth clause: a node must speak Hearth v1, prove possession of its device key, verify the roster, and pass the conformance suite.

- **Node messages are payload conventions.** Heartbeats, advertisements, claims, grants and placements add no envelope variants.
- **Node liveness is advertisement freshness.** `DPresence` is advisory.
- **Handles never cross the remote boundary.** Over Hearth a handle means capability plus route plus lease, resolved again on the far side.
- **Placements and invokes are sealed off the LAN**, with the registry's signature inside the sealed payload.

**Release 0.2 does not implement this clause for placement.** The Venue executor talks plain HTTP to the registry, over a mutual-TLS tunnel between machines, and no placement or invoke travels over Hearth. The one thing Venue does publish over Hearth is read-only: a separate exporter, `benix-venue-exporter`, serves the node, workload and expose lists to an allow-listed paired device, sealed under the household content key. It is not part of the executor path ([Venue](06-venue.html)).

## Next

[4. Kits](04-kits.html)
