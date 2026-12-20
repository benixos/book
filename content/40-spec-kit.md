---
title: "Spec Kit"
---

# Spec Kit

Part of [4. Kits](04-kits.html).

> [!info] State
> **alpha.** A small library and command-line tool exist and are tested. Its conformance types are the shared test interface other Kits import.

## What it is

Spec Kit is for writing protocol specifications that can be verified. It enforces one shape for spec documents (front matter and required sections), classifies a change between two spec versions as a semver-style bump, and provides the conformance primitives (`Case`, `run_suite`, `ConformanceReport`) that an implementation's tests import to show that it conforms.

The conformance types are kept stable on purpose, because other Kits' conformance tests import them.

## Service

**Library only, no service.** No `kit.toml` and no service binary were found in this Kit's repository, so it has no role and no `benixos.<role>/<major>` op group.

It ships a `spec-kit` command-line tool. That is a client tool, not a service.

## Depends on and used by

**Depends on:** no other Kit.

**Used by:** the conformance tests of [Storage Kit](40-storage-kit.html) and [Identity Kit](40-identity-kit.html), as a development dependency.

## What exists and what does not

**Exists**

- Spec skeleton generation and verification, version diffing and bump rules, and the conformance harness.
- A test that pins the shape of the conformance types.

**Does not exist yet**

- The Hearth and node conformance suites. No Hearth or node suite lives in this repository.
- A stable API. The README advises pinning an exact version.

## Source

Public repository `spec-kit`. Published on crates.io as [`slashbuilder-spec-kit`](https://crates.io/crates/slashbuilder-spec-kit), version 0.1.1.
