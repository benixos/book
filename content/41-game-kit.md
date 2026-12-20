---
title: "Game Kit (sketch)"
---

# Game Kit (sketch)

> [!info] State
> **Planned, and very early.** This page records an idea so we can plan around it. It is **not a design** and **not a commitment**: it may change shape, change name or be dropped. There is no Game Kit code, it is **not a registered Kit**, and it has no entry in the Kit registry ([Kits](04-kits.html)).
>
> A **sketch** is a set of names and boundaries on paper. A **spike** is a small experiment run once, on one machine. Two spikes have been run; neither built a Game Kit.
>
> Every part below is **Planned**: the Cartridge host API, the Fat CAS Manifest, the surface and input-grab contract, and the sound part.

## The problem

A game or spatial app needs things an ordinary app does not. It needs a display surface and raw input, low-latency sound, saves for each person in a household, and one build that reaches machines with different processors and operating systems.

The sketch asks how to provide those without each game bundling its own shell and engine runtime. It also asks how to do it without giving a game authority over the trusted parts of the screen.

An earlier idea was that every game builds its own shell. The sketch replaces it: most games are ordinary apps, and only a real alternative shell needs shell privileges.

## Three rungs, and two forms between them

| Rung | For | How it runs |
|---|---|---|
| **1** | Puzzle, card, board and casual games; viewers; ordinary apps | Wasm, hosted by an application runtime (Application Kit is the candidate; see "What is not decided") and painted by the stock shell. No extra privilege |
| **2** | Games and spatial apps with their own renderer and raw input | A normal native app that asks Casement for a local GPU surface and an input grab. Casement can take both back at any time |
| **3** | A real alternative shell, such as a living-room gamepad shell or a kiosk | A thin program over the shell-host library. It needs an owner-signed admission, which is not designed yet |

**Rung 1.5, Cartridge.** A game ships one portable Wasm module plus its shared assets. A trusted runner, compiled once for each platform by the platform's maintainers, runs it. The runner uses the platform's own graphics and audio and takes input as actions. The sketch gives the runner the job of enforcing memory and frame budgets. Neither spike tested such a runner.

**Rung 2, Fat CAS Manifest.** Rung 2 describes how a game is trusted. The Fat CAS Manifest describes how it would be delivered.

One signed manifest points at mostly shared, architecture-neutral assets in Storage Kit, plus thin per-operating-system, per-architecture slices of native code. A machine fetches the assets and only its own slice, and household machines can share asset chunks over the local network.

The sketch assumes most of a game's bytes are assets, not code. That has not been measured.

**Not planned.**
- A single fat native binary. Each operating system has its own executable format, and none of them gives one file a loader for every other system.
- A Windows executable format as a native BenixOS game format.
- A game-engine Kit, a general state Kit, or extra sub-Kits split out of the shell.
- Adopting a Wasm GPU standard now. See the spike results.

## Casement and the shell

Casement is the compositor and shell server. It stays a server and is not a Kit. Shell logic that needs no window system is extracted as an internal library inside Casement's own repository (working name `shell-host`; the spike called it `casement-shell-core`). A painter interface separates laying out a scene from drawing it, so a second shell can supply its own painter.

Casement remains the only authority for focus, the system key chord and trusted consent dialogs. A game never draws a consent dialog.

A Rung 2 game may embed `shell-host` only in a permanently reduced-trust overlay mode. In that mode it cannot draw consent dialogs, hold signing keys or grant capabilities.

The revocable grab is only real once Casement owns the screen. Today Casement runs as an ordinary window under another desktop, which is not a full-trust mode. Casement as a full compositor is a later line on the [Roadmap](15-roadmap.html).

## The one-Kit rule

The Kit rule is one Kit, one service role, one binary. The sketch describes the Game Kit as a client-side library. It has no daemon of its own in the first version, and it is never linked into the kernel, the privileged helper or the Venue node.

**OPEN.** A library with no service role and no binary does not obviously fit the rule. It would also have to pass the test in [Kits](04-kits.html): two independent consumers, an invariant no Kit holds, and more than a module's worth of surface. The sources do not settle this. No game consumer exists yet.

## What it would sit on

- **Storage Kit** for content-addressed assets, and for per-person saves. Storage Kit is alpha and not yet for real secrets.
- **The Kit manifest** for delivery forms. A manifest lists the forms a Kit ships in, such as a container image, a native binary or Wasm. The sketch needs each form keyed by form, operating system and architecture, next to shared asset digests. Whether the manifest already carries that has not been checked.
- **A consent and capability grammar** for surface and input-grab grants. The plan is to design one grammar before the next breaking Identity Kit release, so these grants do not become a second format. It is not designed.
- **Identity Kit** for household members as players, **Application Kit** for live game state, and **Fabric Kit** for rooms over the local network.

## A mobile host shell

The same Rung 1 bundle and the same Cartridge are meant to run in a mobile host shell. The sketch assumes some mobile platforms refuse downloaded native code. That assumption has not been verified here.

Heavy native games would reach a phone by being streamed from a household machine, not by running on it. The mobile host shell stays outside the desktop's trusted compositor, Casement.

## What the two spikes found

**S1 (shell library).** The idea survived. A library with no window system, behind a painter interface, passed the same 68 tests before and after. Six rendered pictures were byte-identical, an 83-line example hosted a real Wasm app with a text painter, and the files another component pins were unchanged. The result stayed on a local branch. The dependency swap in the host crate was never compiled, and nothing Linux-only was run. The painter interface is still 2D and pixel-based.

**E1 (Wasm with GPU access).** The spike ran an existing open-source host and its verdict was to prototype further and not adopt it now. The compute example was correct. One drawing example failed on its first frame in three of six runs, and another showed a black window. The host sets no limits on guest memory, time or GPU work, and all guests share one process. Real engines were not run.

## What is staged for later lines

The order below is the current plan and can change.

1. Design the non-audio parts, the Cartridge host API and the Fat CAS Manifest, with a research spike for the Cartridge runner on desktop and mobile.
2. Build the sound part after the audio layer exists, then saves and sessions on the Kits they use.
3. Specify the surface and input-grab contract together with cross-machine input consent. Build it when Casement runs as the compositor.
4. Optionally add a first Rung 3 shell once a real consumer exists, and a hardened Wasm GPU host.
5. Freeze the Cartridge and manifest formats with the other public formats before the first public release.

## What is not decided

- Whether this becomes a registered Kit, and how it fits the one-Kit rule (**OPEN**).
- The name. "Game Kit" is a working name until clearance.
- The Cartridge host API: what the scene, sprite, mesh, audio and input surface contains.
- The consent grammar for surface and input-grab grants.
- How a third-party native game is trusted. Container delivery has no device passthrough today.
- Where the Wasm session server lives: in Casement's repository or in Application Kit.
- The conflict policy for saves.
- Whether the Wasm GPU path is ever adopted.

## Next

[4. Kits](04-kits.html) · [15. Roadmap](15-roadmap.html)
