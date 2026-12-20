---
title: "2. Architecture"
---

# 2. Architecture

> [!info] State
> The layering is settled. The node runtime and the placement path are **Partial**: the `benix` kernel and the Venue executor are built, and the several-node link runs on a live cluster of four Linux nodes as of release 0.2. Signed placements and owner-signed grants are **not built**. The node contract is **Draft**.

![BenixOS system architecture](assets/benixos-system-architecture.svg)

## The layers

| Layer | What lives here | Chapter |
|---|---|---|
| **Applications** | Hearth clients, household services, automation, operator tools | 12 |
| **Kits** | The framework layer: one Kit per domain | 4 |
| **System servers** | The registry, the node agent, the gateway, glues, claim and discovery | 5, 6, 8 |
| **Node contract and wire** | Hearth, namespace operations, the node contract, capability grants | 3, 7 |
| **Node runtime** | The `benix` kernel and its native executor, the Venue executor and a container runtime, the local bus | 5, 6, 11 |
| **Hosts** | DeviceNix, Ubuntu, macOS, Windows | 11 |
| **Hardware** | Single-board and AMD64 reference hardware, generic PCs and VMs | 11 |

Since release 0.2 the node runtime has a kernel: `benix serve`, a user-space process that supervises Kit services and is the only `benix` verb that listens ([Venue](06-venue.html), [Hosts](11-hosts-and-devicenix.html)). It runs on Ubuntu only.

The Linux nodes of the live cluster have it in their package, but the package ships no service unit for it, so this chapter does not claim it supervises anything there. The kernel design names `libbenix`, in a separate repository, as its portable-primitives layer; the 0.2 kernel does not link it.

Two things differ from a conventional stack. **Hosts are plural:** there is no single operating-system kernel at the bottom, only "any host that meets the node contract". And **placement is its own concern:** deciding which node runs a workload, and having that node independently decide whether to, is the distributed part.

## Three planes

| Plane | Job | Owner |
|---|---|---|
| **Control** | Decide *where* work may run: registry, planner, leases | Venue (`venued`) |
| **Enforcement** | Decide *whether* it runs, from owner-signed grants and local policy | The node agent |
| **Wire** | Carry messages between nodes with identity, sealing and ordering | Hearth, through Message Kit and Fabric Kit |

> [!important] The central rule
> **A placement is not an authorization.** Venue decides where; the node agent independently decides whether. A placement with no covering grant is refused.

A compromised registry can ask for bad work. It cannot make a node do it. That is why the node agent is a separate process from the registry, and why the registry holds no Docker socket.

## Who trusts whom

```mermaid
flowchart LR
  OWNER["Owner<br/>device-root key"]
  REG["Registry<br/>(venued)"]
  NODE["Node agent"]
  WORK["Workload"]
  HUB["Hub<br/>(untrusted for content)"]

  OWNER -- "signs grants, pins registry key at claim" --> NODE
  OWNER -- "signs admissions" --> NODE
  REG -- "signed placement: where" --> NODE
  NODE -- "starts only what grants + local policy allow" --> WORK
  HUB -. "carries sealed frames; cannot read or forge" .- NODE
```

- **The owner** is the person whose key was pinned on the node at claim. That key is the root of every offline check.
- **The registry** is trusted for placement order, not for authorization.
- **The hub** carries sealed payloads. The seal proves only "some household device", so the registry's signature goes inside the sealed payload.
- **An identity provider** authenticates a person to the consent step. It is never an input to a node's grant check.

**The diagram shows the design.** Signed placements and owner-signed capability grants are not built to the node contract (a signed app order carries a per-device allow list for one app on one host). Today the registry is trusted over an enrolled certificate and a token, and a node's local default-deny policy stands in for grants ([Grants and enforcement](07-grants-and-enforcement.html)).

## Topology

For the Venue link, the several-node topology is a **star**, and it runs: one registry host, a Venue executor on every node, outbound-only connections from the nodes, and mutual TLS on the single inbound port. A live cluster of four Linux nodes uses it. A node's certificate must be listed on the registry, and the registry's certificate is pinned on each node. A certificate admits a machine; the node's token decides which node it speaks for ([Venue](06-venue.html)).

## Next

[3. Hearth](03-hearth.html)
