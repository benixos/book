---
title: "14. Status"
---

# 14. Status

> [!info] State
> A snapshot at **19 December 2026**. Where this page and a repository disagree, the repository is right. What comes next is in the [Roadmap](15-roadmap.html).

## What exists

| Piece | State |
|---|---|
| Hearth wire spec | Public; v0 subset implemented |
| `benix` CLI and kernel (release line 0.2) | CLI built and installed on four Linux nodes. Kernel (`benix serve`) built and tested; not shown running as a service on the live cluster. Six nodes, including two Macs, report ready |
| Exit test for line 0.1 | Passed on the live cluster: 11 of 11 required checks. Seven are measured; four are a person's written sign-off, which the command labels as such |
| Executor | Partial: the interface and its conformance suite are built, with a native executor for Linux behind it. The container executor is a separate program, not yet behind the interface |
| Several-node link and tools | Running on a live cluster; one failover between two hosts proven |
| Venue Kit and `venued` | Alpha; runnable. Placement decides where an app launches, proven on two hosts |
| Message Kit, Fabric Kit | Pre-release; published on crates.io |
| Inference Kit | Alpha; published on crates.io |
| Distribution mechanism (chapter 9) | Prototype, throwaway keys; not changed by release 0.2 |
| Signed app install | Built: owner-signed orders; twelve signed apps installed on one node |
| Local AI maintenance job | Built: it proposes a change, waits for a person's approval, then lands a commit. Run end to end on a scratch repository |
| Third-party crate policy | Advisory; becomes blocking in 0.3. Allowlists are public |
| Gateway and glues | Built; not re-checked on the current cluster |
| Claim agent and mDNS advertiser | Built |
| Storage Kit | Alpha; not yet for real secrets |
| DeviceNix | Partial: boots headless; rollback not shown |
| Node contract v0 | Draft |

## Not yet built

- Owner-signed write grants and signed placements
- Sealing of node messages
- The Hearth conformance suite and a node conformance suite
- A local hub mode, so a household works without the internet
- Workload storage and egress control
- Real key custody for distribution signing (no standby keys yet)
- A demonstrated DeviceNix rollback
- A stable API on any Kit
- A desktop session, and a signed macOS package

## How to read the labels

| Label | Means |
|---|---|
| **Built** | Code exists and is tested |
| **Partial** | Something real exists, but a stated part does not |
| **Draft** | A written design with no code behind it |
| **Planned** | Named in a plan; no design and no code |

## Next

[Roadmap](15-roadmap.html) · [Glossary](90-glossary.html) · [About this book](about.html)
