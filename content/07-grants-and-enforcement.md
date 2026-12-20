---
title: "7. Grants and enforcement"
---

# 7. Grants and enforcement

> [!info] State
> **Executor policy v0: Built**, default-deny. It is a local policy, not a grant system.
>
> **Owner-signed grants on the node: Draft.** Nothing on a node's grant path checks one, and no node calls the capability-token library that now exists ([below](#the-capability-token-library)). **Signed placements: Draft.**
>
> **Signed app orders, the signed Kit lock and the kernel's admin socket: Built**, as separate mechanisms ([below](#what-is-signed-today)). None is a grant system.

BenixOS enforces authority **at the resource**, not at the edge. The design puts scope, attenuation and revocation checks in the node agent. This chapter first describes that design, then what is built.

## The grant model

This section is the design. No node checks a grant today.

There is one grant system:

- **Owner-signed, per-grantee, typed** *use* and *egress* grants, issued by the device-root holder and **verifiable offline**.
- Venue reads them through a `Grants` trait. Scheduler caller caps are not grants. Today the registry's implementation reads a static grants file kept by the operator; the trait is the seam.
- The issuer chain is **device-root holder, then attenuated delegate, then member**, verified offline. An identity provider authenticates the person to the consent step and is **never an input to a node's check**.

### Three rules for the grant path

1. **Grants name typed resources and match segment by segment.** A grant is never matched against a raw string.
2. **An address is parsed once into a typed value** that rejects every non-canonical spelling. The gate, the proof-of-possession signature and the executor all consume that one value.
3. **The executor builds upstream requests from typed segments** with per-segment encoding, then **asserts** scheme, host, port, base prefix and segment count. Unknown means deny.

A spike of the typed-address rule was written outside any repository's main branch; no released component carries it. The spellings a parser must survive include `//`, `.`, `..`, `%2e`, `%2f`, double encoding, `\`, `?`, `#`, `;`, case variants, Unicode, control characters and empty segments.

### Attenuation and revocation

- Attenuation may **only narrow**: fewer operations, a longer prefix, an earlier expiry. It is checkable offline.
- Revocation is **short-lived grants plus a node-local revocation list**. The revocation SLA is the grant's TTL.

## Placement checks

This is the design; none of it is built. For each placement the agent must check:

1. the **signature**, made with the registry key;
2. the registry **incarnation**;
3. that the **revision exceeds a high-water mark persisted on disk**;
4. that the **lease is live** by the agent's own monotonic clock;
5. that the **grants verify offline** and cover the work;
6. that the spec fits **node-local policy**.

Any failure must refuse the placement. The **fencing token** is `(registry key id, incarnation, hold revision)`, minted by the registry. A restored registry starts a new incarnation, and the owner re-anchors nodes.

### Partition policy

Each workload declares what happens if the node loses its registry.

| Policy | Behaviour |
|---|---|
| **replace** | The replacement starts only after the old lease has expired plus a clock-skew margin |
| **hold** | Keep running until the authority returns |
| **self-stop** | Stop when the lease ends |

"Unknown" refuses new work. It never kills running work by itself.

## The capability-token library

Identity Kit's main branch carries a `cap` feature. It is not in the published 0.2.0 crate, and no node calls it. It holds:

- a grant signed by a realm root, and a chain of caveat blocks, each signed by the previous holder and each strictly narrowing its parent: paths, operations, locality, spend, validity window, delegation depth and audience;
- a signed revocation list that only moves forward, which can revoke a principal or one delegation chain;
- an offline verifier that re-checks narrowing at every hop, fails closed, and returns an opaque error across a wire while keeping the exact reason for a local audit log.

A chain has at most 16 blocks and a delegated block lives at most a day. A path must already be in plain form (no empty, `.` or `..` segment, and only a small set of characters) and is matched segment by segment.

It is the first code behind the design above, and it stops short of it: the verifier takes the revocation list as an optional input, and the typed-address rule for upstream requests is separate. The [Roadmap](15-roadmap.html) lists a breaking release of the identity library with revocation built in.

## What is signed today

Releases 0.1 and 0.2 built three mechanisms that check a signature or a caller. Each has its own format and keys, and none is the grant system above.

| Mechanism | What it checks | What it covers |
|---|---|---|
| **Owner-signed app order** | An Ed25519 signature, verified strictly before the order is parsed. The order names an account, a host, a sequence number, an issue and expiry time, one app with its size and hash, and a per-device list of who may open it. The helper refuses a stale sequence number (a high-water mark is committed before it applies anything), a time outside the window, another host's order, and a component that does not match the signed hash | Installing or removing one Wasm app on one host |
| **Signed Kit lock** | An Ed25519 signature over domain-separated bytes, under a key the operator pinned; at most 256 Kits, each with a manifest hash and an entry hash | Admitting a BenixOS or fork Kit to the kernel, at start-up only |
| **Admin socket** | Mode `0600` in a `0700` directory. The peer's user id, asked of the operating system, must be the kernel's or root | `benix get`, `describe` and `logs` |

**Limits of the signed Kit lock.** The kernel reads it once, at start-up. A Kit the operator declares as `owner` or `dev` needs no lock and runs as a user-class Kit on the operator's word. There is one pinned key per origin, with no rotation or revocation, no persistent floor on the lock's sequence number, and no signed update path. Changing a key means editing the kernel's configuration.

`benix-root`, the privileged helper, runs a closed list of fixed operations. It opens each program it runs and checks that it is a regular file owned by root, not writable by group or others and not setuid, and it has no sockets.

A signed app order carries a sequence number checked against a persisted high-water mark, and an expiry time, which resembles two of the placement checks above. It names one app for one host, and it is not a signed placement.

## Executor policy v0

The executor's policy is **local to the node** and read once at start. Unknown keys are an error. **Nothing runs until the owner's allow list names its image.** An entry can name a repository, a tag, a digest or a path prefix; only a digest pins the content.

| Control | Behaviour |
|---|---|
| Image | Only an owner-allowed image. A tag is always pulled; a digest only if absent |
| Privilege | Privileged mode refused. All capabilities dropped. `no-new-privileges` |
| Docker socket | A workload cannot reach it: v0 has no mounts of any kind |
| Mounts | None. A non-empty mounts list is refused. Named volumes are the next step |
| User | A fixed non-root uid. The policy cannot allow the executor's own uids |
| Filesystem | Read-only root |
| Network | A dedicated user-defined bridge with inter-container traffic disabled. Egress is open |
| Resources | Limits applied |
| Refusals | Reported with the exact rule id; nothing is created |

The executor acts only on containers that carry the managed label, this node's name **and this install's random instance id**. A foreign or old container is never touched.

## Not yet built

- Owner-signed grants on the node. The executor's local policy stands in for them, and the capability-token library is not wired to any node.
- Signed placements. The executor trusts `venued` over a token.
- The typed-address library on the live path.
- An authenticated operator path to the kernel beyond the peer-user check.

## Next

[8. The gateway and services](08-gateway-and-services.html)
