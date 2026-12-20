---
title: "6. Venue"
---

# 6. Venue

> [!info] State
> **Venue Kit** and `venued`: **alpha**. The name is provisional.
>
> **Container executor:** **Built**; runs on four Linux nodes of a live cluster. Signed placements and capability grants are **not built** to the node contract; a signed app order carries a per-device allow list for one app.
>
> **Native executor** in the `benix` kernel: **Built** for Linux. It supervises Kit services; Venue does not drive it. A fuller sandbox is **designed, not built**.
>
> **Several nodes:** **Built**; live, with placement chosen for an app launch.

Venue is the directory, scheduler and ledger for **every place work can run**: a machine, a VM, an API provider, a rentable cloud pool, a peripheral behind a host. **It does not run the work.** The node agent does.

## The model

Venue uses the **Kubernetes resource model** instead of a new format: `Node`, `Endpoint`, `NodePool`, `ContractClass`, `ContractClaim`, `Placement` and `Budget`, under a versioned `v1alpha1` API group, with `PriorityClass` and `Lease` accepted verbatim. Kubernetes names and semantics are followed unless a divergence is recorded with a reason.

### Every answer is Yes, No or Unknown

An *Unknown* says what would settle it. Nothing is trusted because a document says so.

- Each manager writes **its own observation**. The effective view is computed on read and keeps disagreements visible.
- Work that carries data classes needs **both a use grant and the data owner's egress grant**, or the answer is Unknown.
- Venue ships **no data about any estate**. Each install builds its own registry as plain YAML.

### Keeping a description alive

`venue pull` asks each machine over ssh to run `venue probe-local` (CPU, memory, disk, GPUs with live free memory, sound cards, container runtimes) and records an observation and a heartbeat. A machine that stops answering goes **Ready, then Unknown**. Containers are not tracked; workloads are another layer's job. In a cluster, a node refreshes its own lease by heartbeat instead (see [Several nodes](#several-nodes)).

## `venued`: the shared registry

`venued` lets several programs, on one machine or many, share one registry.

- **JSON over HTTP.** A **bearer token per app** selects a **manager**, so caps, principals and grants apply.
- **Verbs:** plan, hold, start, renew, release.
- **A long-poll event feed.** Every write is an event.
- **Loopback by default.** With `--tls` it serves the network using a self-signed certificate that each client **pins by fingerprint**, like an ssh host key. No certificate authority.
- **Tokens** are 256 random bits; only the SHA-256 is stored.

A manager has a class: **Authoritative**, **NodeAgent**, **Consumer**, **Observer** or **Untrusted**.

### Holds

A **hold** is a reservation. An app places one with a **Placement** document, **starts** it, **renews** it and **releases** it. A start records that the hold is in use. It runs nothing by itself.

## The executor

The executor is the first form of the node agent. It follows `venued`'s event feed and runs containers, **but only if a local, default-deny policy allows it.** This section describes the container executor, the one a Venue hold reaches. The kernel's native executor is described [below](#the-native-executor).

```mermaid
sequenceDiagram
  participant App as App (token = Consumer)
  participant V as venued (no Docker)
  participant E as Executor (the only Docker socket)
  participant P as Local policy (default deny)
  participant D as Docker

  App->>V: POST /v1/holds (Placement + workload spec)
  V-->>App: 201
  App->>V: POST /v1/holds/{n}/start
  E->>V: read this node's holds, long-poll events
  V-->>E: hold + workload annotation
  E->>P: check every rule
  alt a rule refuses
    P-->>E: refuse with the rule id
    E->>V: report the refusal
  else all pass
    E->>D: pull, create, start
    E->>V: report Running
  end
  App->>V: DELETE /v1/holds/{n}
  E->>D: remove the container
```

### Design

1. The executor authenticates as the **NodeAgent** manager for its node. Its token can read the holds on that node and report status. It cannot place or start anything.
2. **What to run** is the JSON in the Placement annotation `workload.benixos.io/spec`. A start is the order to run it.
3. Every started hold passes the executor's **local, default-deny policy** before anything reaches Docker ([Grants and enforcement](07-grants-and-enforcement.html)).
4. The executor reports **Running, Failed or Exited** per hold.
5. It is the **only process with the Docker socket**. It acts only on containers that are its own: managed label, this node, **and this install's random instance id**.
6. It keeps enforcing leases across restarts from a small persisted state. It never stops workloads just because it restarted.

### Behaviour

- Nothing listens off loopback.
- A started hold runs with labels, limits, no capabilities, a read-only root and a non-root uid, on a user-defined network with inter-container traffic disabled.
- Privileged mode, `docker.sock`, a disallowed image, traversal and a plain relative mount are refused with the exact rule id, and nothing is created.
- A restarted executor adopts the same container.
- With `venued` stopped, a restarted executor stops a workload when its *persisted* lease ends, not before.
- No token appears in any log or `docker inspect`.

### Limits

- **The Docker socket is root on the host.** The default-deny policy is the control.
- **Workload egress is open**, and **workloads have no storage**.
- **The token minted for the single-node bundle's executor does not expire.** Tokens minted for the other nodes of a cluster carry an expiry, 90 days by default, and are renewed by hand.
- **No signed placements or grants.** The executor trusts `venued` over a bearer token and applies its local policy.
- **The executor speaks plain HTTP**, and only to a loopback address or to a network the operator declares private; it has no TLS code and refuses an `https://` address. Between machines, a separate tunnel process carries the traffic over mutual TLS (see [Several nodes](#several-nodes)).

## The native executor

Release 0.2 added a second executor, inside the `benix` kernel. It is a different thing from the container executor above, and Venue does not drive it. The kernel (`benix serve`) reads a configuration that names its Kits and supervises each Kit's service as a native process.

**The interface.** An `Executor` is a trait: `kind`, `can_run`, `prepare`, `start`, `status`, `logs`, `stop` and `limits`. A conformance suite of 29 rules checks any implementation. The kinds the interface names are native, container, Wasm and a container inside a VM. Today one real implementation exists: the native executor, for Linux. The container executor above is a separate program and is **not yet behind the interface**.

**What a started service gets.**

- The bytes `prepare` hashed. The executor copies the entry to a private directory, hashes the copy, and runs only that copy.
- A user and group of its own, from a range the operator sets aside for services. Root, the kernel's own user and a shared id are refused.
- A cleared environment holding one variable, which names the descriptor of its endpoint. The endpoint is a pre-opened local socket pair; a service never opens a listening socket.
- `no_new_privs`, a reset signal mask and its own process group.
- A cgroup of its own with memory and process limits and a CPU weight, joined before `exec`. A stop ends the whole tree, including a process that left the process group. A host with no usable cgroup starts nothing unless the operator accepts the weaker process-group kill, and that fallback is reported as degraded.

**What admits a Kit.** The kernel starts a Kit from `owner` or `dev` (the operator's own) on the operator's word. It admits a Kit from BenixOS or from a fork only through an Ed25519-signed lock, verified under a key the operator pinned. A third party's Kit outside those two origins must not be run: there is no install path for one.

**What is not built.**

- The read-only root and the `AF_UNIX`-only address families that the kernel's design requires are left to the service unit the kernel runs in. The package does not ship that unit. Because of this the suite's sandbox rule fails on purpose and a full-conformance claim is not made.
- An egress allow-list, a disk quota, adopting services a crashed kernel left behind, and an authenticated operator path.
- A fuller Linux sandbox with namespaces and syscall filtering is designed, not built.

**Where it runs.** `benix serve` accepts Ubuntu 24.04 only. It refuses a container and refuses macOS. It has been run end to end in tests with a real service process, as its own user, in a cgroup. Whether it supervises Kits on the live cluster is not stated here: the Linux nodes have the binary, and the package ships no unit to run it.

**On macOS** the Venue executor has a second backend, `venue-native`: one sandboxed native process per workload, under a deny-by-default `sandbox-exec` profile, with polled memory and disk limits and no CPU limit. It is a preview, and it does not run under `benix serve`.

## Several nodes

The topology is a **star**, and it runs. One registry host runs `venued`. Every node runs an executor. For the Venue link, nodes connect outward only, and the registry host accepts Venue connections on **one** inbound port, over **mutual TLS**.

- **The tunnel is a sidecar.** The executor holds the Docker socket, so it gets no TLS code. A separate tunnel process on each side carries the traffic.
- **Both ends are pinned.** The registry admits only client certificates listed on it and signed by the cluster's certificate authority. Each node accepts only the registry's own certificate and checks that it names the address dialled.
- **A certificate admits a machine; a token decides which node it speaks for.**
- **Revoking a node** replaces the registry's list and restarts the tunnel, and the restart is checked.
- **A heartbeat route** lets a remote node refresh its own lease. A node with no fresh lease is Unknown and is never placed on.
- **An operator CLI** (`venue-ctl`, now `benix venue-ctl`) and a **lease keeper** (`venue-keepalive`) that renews holds and re-places work before the lease cap.

The link runs on a live cluster of four Linux nodes, with six nodes ready in all, two of them Macs. Placement has chosen a host for an app launch there, using a contract class two hosts declare (recorded by a person's written sign-off, not measured by the exit-test command). The link was built and tested first against a simulated cluster of Docker-in-Docker nodes. The lease keeper is not re-checked on the live cluster.

## Next

[7. Grants and enforcement](07-grants-and-enforcement.html)
