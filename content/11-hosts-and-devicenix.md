---
title: "11. Hosts and DeviceNix"
---

# 11. Hosts and DeviceNix

> [!info] State
> **DeviceNix: Partial.** It boots headless on AMD64 and has A/B update plumbing. **Rollback has never been demonstrated.**
>
> **Ubuntu 24.04: Partial.** A host profile and a `.deb` exist, and the `.deb` is installed on four Linux nodes. No service unit for `benix serve` ships.
>
> **macOS: Partial.** Two Macs report ready in the cluster. The `benix` CLI has a client-only macOS build; `benix serve` refuses macOS.
>
> **Windows: Draft**; its profile is client-only and answers "not available" to every question.

BenixOS runs on **any host that meets the node contract**. DeviceNix is the native one.

## DeviceNix

A light, headless, A/B-updated Linux that makes owned hardware a BenixOS node. It covers hardware enablement, root of trust and update. It is **not** the system.

| Fact | Detail |
|---|---|
| Build | Yocto, with a `meta-benixos` layer and a manifest-driven pipeline |
| C library | musl |
| Init | `dinit` |
| Update | A/B plumbing exists on AMD64; rollback is not demonstrated |
| Rule | A node must not be able to brick itself. A rollback must be demonstrated before it claims "native host" |

### Bring-up

The plan is to build an **all-in-one, heavily instrumented AMD64 desktop image first**, then subtract down into role-defined images. An all-in-one image gives far more real-world debugging surface than a headless one. DeviceNix proves itself on a virtual machine, with the rollback proof first.

### Related pieces

| Piece | Role |
|---|---|
| `libbenix` | Portable primitives, in a separate repository; a candidate for the node contract's primitive layer. The 0.2 kernel does not link it |
| Claim agent | Device claim ([Nodes](05-nodes.html)) |
| mDNS advertiser | Unclaimed-box discovery |

## Host profiles

Release 0.2 added a **host-profile interface**. A profile describes one operating system as data: its supervisor, how root operations are authorised, its local transport, where the device key lives, how the kernel updates and ships, which sandbox duties it can hold and which it cannot, and which host checks `benix doctor` runs. A conformance suite checks every profile, a fork's included.

Two profiles are written, `ubuntu` and `darwin`. `devicenix` is **parked** and `win32` is **client-only**: every question about either answers "not available". Detection is strict. On Linux it accepts Ubuntu 24.04 only and refuses a container, a derivative distribution and any other release; on macOS it accepts Apple silicon at or above a verified release.

The table below is the node contract's first cut, to be settled by testing. Where the written profiles differ from it, the cell says so.

| Requirement | DeviceNix | Ubuntu | macOS | Windows | Android and iOS |
|---|---|---|---|---|---|
| Class | full | full | full, reduced (profile); the `benix` CLI has a client-only build | client until a named-pipe transport exists | client |
| Agent supervision | `dinit`, native | `systemd` (no unit for `benix serve` ships yet) | `launchd` | Windows service, later | n/a |
| Rootless runtime | per image | rootless Podman (profile); the executor in use today drives Docker | a VM backend only | WSL2 or a VM | none |
| Local IPC | seqpacket, kernel peer creds | seqpacket (profile); stream-framed in the kernel's runtime | stream-framed, built in the kernel's runtime | named pipe (to build) | n/a |
| Cgroup limits | to build | yes: the native executor sets memory and process limits and a CPU weight | no; process count only | no | n/a |
| Update | A/B image | OS package manager (`.deb`: built) | signed package (not built) | `benix-update` | store |

`AF_UNIX SOCK_SEQPACKET` does not run on macOS. The fix is length-prefixed framing over a stream socket, and it is built: the kernel's runtime uses a four-byte big-endian length and a 1 MiB cap on stream sockets on every host, Linux included, so one codec serves all of them. The Ubuntu profile still names seqpacket. Windows would use named pipes. **Loopback TCP is not allowed for the agent**: it has no peer identity.

## macOS today

Two Macs are in the live cluster and report ready. The `benix` CLI has a client-only macOS build: it dials the cluster and never opens a listening socket. `benix serve` refuses macOS, so the kernel does not run there. The 0.2 package rollout did not include the Macs.

The host profile describes a reduced node: a `launchd` supervisor, a signed package, a device key held in a file-based keychain, and sandboxing that covers a native process but not a container. The Venue executor has a preview backend for sandboxed native processes on macOS ([Venue](06-venue.html)). A signed macOS package is not built.

## Reference hardware

Two reference families: a Raspberry Pi 5 and compute-module class, and an AMD64 micro-ATX class. DeviceNix consumes their board bring-up and peripheral support from a separate hardware program.

## Next

[12. Building on BenixOS](12-building-on-benixos.html)
