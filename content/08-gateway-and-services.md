---
title: "8. The gateway and services"
---

# 8. The gateway and services

> [!info] State
> **Gateway: Built.** Its repository carries a test suite, which was not re-run for this edit. Whether a gateway runs on the current cluster was not re-checked for release 0.2.
>
> The split into a node agent and a smaller gateway is **Draft**: the code has not been split.

## What the gateway is

The per-device **fabric edge** of a household. Today one process does all of this:

- speaks Hearth to a hub (the fabric edge),
- exposes household resources (the resource provider),
- runs services in containers (the service runtime: a first Docker integration, described in its own source as a proof of concept),
- installs services (the installer),
- normalises namespace paths,
- and checks capabilities.

It runs with no hub, in a local-only mode.

**Its capability check is its own.** Authorisation in the gateway is path-prefix based and matched segment by segment. For a mounted service, the paths that may be invoked come from the `grants` block of its catalog manifest; an operator-set list covers a mount whose manifest has none. A household-wide consent record switches on the few capabilities a manifest marks off by default. It is not the owner-signed grant of [Grants and enforcement](07-grants-and-enforcement.html).

## What it becomes

This is the design. The gateway's repository still holds the service runtime, the resource provider and the cluster code.

The Venue node agent takes **resource provision and placement enforcement**. The gateway keeps an **optional cross-network router** plus **system administration and user management**.

| Role | Today | After |
|---|---|---|
| Hub aggregation and routing | gateway | gateway |
| Install request and consent | gateway | gateway |
| Grant minting | gateway | owner-signed, through a thin separate layer |
| Service runtime | gateway | node agent |
| Placement enforcement | none | node agent |
| Scheduler | not built | Venue's planner |
| Local hub role | gateway (discovery only) | the hub binary's local mode |

It stays one repository and one install command, as two units.

## Service glues

A **glue** is a service adapter. It exposes an upstream service, such as a media server, a home-automation hub, a DNS filter or a camera system, as nodes in the namespace. Glues are service adapters, not gateway features.

**The rule is that a glue binds loopback and requires authentication.** The code enforces part of it. Authentication is optional: a glue started with a token completes a mutual challenge with the gateway, and refuses to start on any address that is not loopback. A glue started without a token does neither check.

## The service catalog

The catalog holds service manifests: data only. Its index lists sixteen services today, each with a manifest validated against a schema (`schemaVersion` 1). A manifest names the container image, the glue and the capabilities the service offers, and what the person must supply at install. The catalog is a separate repository from the gateway.

## The namespace operations

The gateway speaks a namespace protocol: **walk, read, write, invoke, watch, manifest**. It is **experimental and not frozen**. It is planned to move into the system tree as a separate spec with a Hearth `payload_type` binding. It is BenixOS's equivalent of Plan 9's file operations over a household.

## Next

[9. Distribution](09-distribution.html)
