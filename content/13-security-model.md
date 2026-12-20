---
title: "13. The security model"
---

# 13. The security model

> [!info] State
> **A design with a built core that is growing.** Built: the executor's default-deny policy, container identity and lease handling, the mutual-TLS link between nodes (running on a live cluster), owner-signed app install orders, an Ed25519-signed lock that admits Kits to the kernel, and the kernel's private admin socket. A signed-channel prototype with throwaway keys also exists. **Draft:** owner-signed capability grants, signed placements, sealing of node messages and typed addresses. The kernel has not been shown running as a service on the live cluster. This page summarises the design; it is not a threat model.

## Principles

1. **A placement is not an authorization.** The registry decides where; the node agent decides whether.
2. **Authority is checked at the resource**, from owner-signed grants verifiable offline.
3. **Default deny.** Unknown means deny. "Unknown" refuses *new* work and never kills running work by itself.
4. **Trust is never self-declared.** The registry records a node's key, never a node's claim about itself.
5. **Separate keys for separate jobs:** owner key, registry key, distribution signer, release channel and device key.
6. **The owner key and device-root material never live on the registry host.**
7. **No identity provider is an input to a grant check.**
8. **The transport is untrusted.** A channel or mirror is static files, and the hub carries sealed frames.

## Trust boundaries

| Boundary | What crosses | Control |
|---|---|---|
| Client to hub | Sealed payloads, roster reads | Sessions, proof of possession, sealing; the roster is attested |
| Hub to node | Sealed frames | The seal proves only "some household device", so the registry signature goes **inside** |
| Operator to kernel | Read-only questions (`get`, `describe`, `logs`) | A private socket (`0600`, in a `0700` directory); the peer's credentials are checked |
| Owner to node | App install orders | An Ed25519 signature from the household root key naming the host, the app and its hash; checked by the small privileged helper |
| Kit to kernel | A Kit service to run | For BenixOS and its forks, a Kit is admitted only through an Ed25519-signed lock checked at start-up. A Kit the operator declares as their own (user class only) needs no lock. Key rotation, revocation and update checks are not built |
| Registry to node | Placements | Signed with the registry key; checked for incarnation, high-water mark, lease and grants |
| App to `venued` | Holds | A bearer token selects a manager; class caps and grants apply |
| Executor to Docker | Container specs | Local default-deny policy; the socket only in the executor |
| Node to upstream service | Invokes | Typed addresses; scheme, host, port and prefix asserted |
| Publisher to node | Releases | Threshold signatures, freshness, no rollback, hash and length |

## Threats and controls

| Threat | Control | State |
|---|---|---|
| **The executor is host root.** It holds the Docker socket | Default-deny policy; the socket in one container only; an optional filtering proxy | Partial |
| **A stolen executor token** | The NodeAgent class cannot place or start anything. It can read the specs on its node and report status. A certificate admits a machine and the token picks the node; both are handed over by hand | The single-node bundle's token does not expire; tokens minted for cluster nodes default to 90 days |
| **A stolen app token** | Limited to that manager's caps and grants; every workload still passes local policy | Built |
| **A stolen publisher key** | Cannot make anything run: the owner's admission is needed | Prototype |
| **Path spellings that slip a grant** | Parse once into a typed value; assert the upstream request | Draft |
| **Replay of a placement** | Fencing token, registry incarnation, a high-water mark on disk | Draft |
| **A partitioned registry** | Partition policy per workload; no new placement | Draft |
| **Remote code execution over the LAN, by design** | Pinned TLS and a token suit the owner's own machines only; signed placements and grants come first | Mutual-TLS link built and running on a live cluster; signed placements and grants are not built |
| **A workload escapes or exfiltrates** | Read-only root, dropped capabilities, non-root uid, isolated network | Built; egress is open |
| **A Kit service escapes or abuses the machine** | Started by the kernel under its own user and group, in its own cgroup, with `no_new_privs` and a cleared environment; a stop ends the whole process tree. Read-only root and a socket-family limit are left to a service unit, and none ships yet. The kernel runs only on Ubuntu 24.04 and refuses other hosts. Without a systemd unit around it, it refuses to start unless an operator accepts an unsandboxed development host. On a Mac, the separate node executor runs workloads under a default-deny sandbox profile with a process-count limit only; CPU is not limited and memory is polled | Partial; the kernel is not shown running as a service on the live cluster |
| **An unsigned or tampered Kit or app is installed** | The kernel admits BenixOS and fork Kits only through a signed lock, checked at start-up; the privileged helper checks an app order's signature offline. An operator's own Kits are admitted unsigned, user class only | Built for those two paths; no rotation, revocation or update path |

## Next

[14. Status](14-status.html)
