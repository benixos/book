---
title: "15. Roadmap"
---

# 15. Roadmap

> [!info] State
> A plan, last revised **19 December 2026**. It has **no dates**: the order of the releases is firm for now, what is inside each one can move, and a release ships when its exit test passes. Where this page and [Status](14-status.html) disagree, Status is right about what exists.

## How releases work

BenixOS ships in numbered lines, `0.1` to `0.8`, then `1.0`. Each line has an **exit test**, run with `benix verify <line>`, and a line is done only when that command exits 0 on a real cluster. Some checks in an exit test are measured by the command. Others are a person's written sign-off, and the command labels them as such.

A breaking change happens only at a line boundary, and the release notes list it. Products built on BenixOS pin a line and move forward when they choose.

## Done

**0.1. The existing cluster, operated and proven through one tool.** The exit test passed on a live cluster: the records service failing over between two hosts, Venue placing an app launch, twelve signed apps installed, and a local AI job that proposed a change, waited for human approval and landed a commit.

**0.2. One CLI, one runtime.** The separate tools became a single `benix` binary. `benix serve` is the only verb that listens; it supervises Kits under a native executor and admits Kits only through a signed lock. The privileged parts moved into a small separate helper. `benix doctor` checks a cluster and `benix verify` runs a line's exit test. What was proven is in [Status](14-status.html).

## Next

**0.3. Foundations.** The things everything later stands on, done once:

- Per-device keys for shared encrypted storage, including taking a device's access away.
- One breaking release of the identity library, with revocation built in.
- The third-party crate policy becomes blocking: no crate or version outside the allowlist, checked offline before a release is tagged.
- Approving an AI-proposed change from a phone, over Hearth.
- Cluster settings, a native secret store, and enrolment and recovery.
- Rooms and zones in the cluster's topology.
- The Hearth conformance suite and a first draft of node contract v1.
- The hub becomes a Kit service, and products built on BenixOS stop pinning an old line.

## Later

**0.4. Desktop.** A BenixOS desktop session on ordinary hardware: packages, an unattended install image, an app store that shows where an app came from and asks for consent, a signed macOS package, and a signed update client with rollback.

**0.5. The household is one computer.** Audio that follows a person between rooms, voice in and out, screens and input shared across machines on the local network with consent, small compute devices enrolling themselves, and settings that follow the person.

**0.6. Beyond the house.** Scoped peering between separate households or offices, media across the wide-area network, and a desktop compositor of our own.

**0.7. Kit by Kit.** A person reviews every Kit, one at a time: its public interface, tests, documentation, status label and how it fits the one-Kit, one-service, one-binary rule. Each review ends in one recorded decision: stay alpha, move to pre-release, become a candidate for stable, fold into another Kit, or retire. The Kit pages in this book carry the result. One person does every review, starting with the Kits the kernel is meant to link, then the Kits that run a service, then the libraries. A Game Kit, which is only a sketch today, is decided here: whether it becomes a Kit at all.

**0.8. Lock-down.** An end-to-end review of the code and the interfaces, so that what ships in `1.0` is what was reviewed. Every wire message, grant, token, manifest format and public interface is listed once with an owner and decided: freeze it, keep it experimental, or remove it. The security model is re-checked from each threat to its control. The conformance suites run on every release, every temporary exemption is closed, and every known limit is either fixed or written down. This book is checked against the code as part of it. This line comes after the Kit review, so its freeze decisions use what that review found.

**Games.** A sketch of a Game Kit, with Casement as the shell host, is recorded in [Game Kit (sketch)](41-game-kit.html). It is staged across the later lines, it is very early, and it is not a commitment.

**1.0. Public.** Key custody with second and third signing keys held by two owners. Frozen contracts for the wire, grants, tokens and the node contract, with a conformance suite. And a **stranger test**: someone who did not build it starts from a fresh machine, follows only this book and reaches the exit test.

## What is not promised

There are no dates and nothing in `0.4` or later is a commitment. `0.7` and `0.8` are a first draft of how the lock-down will work. Nothing here is a comparison with another system. If a line's exit test cannot be written honestly, the line is not ready to be called done.

## Next

[Glossary](90-glossary.html) · [About this book](about.html)
