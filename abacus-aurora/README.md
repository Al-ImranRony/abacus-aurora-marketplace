# Abacus Aurora

The abacus counts, the aurora celebrates. A Claude Code mod that shows where your 5-hour limit goes.

![Abacus Aurora: the 5-hour bar split by device, each task's share, live tokens, a next-step pick and fireworks](../docs/aurora.gif)

*An illustration rebuilt from the pane's real layout and colours. The numbers are example data.*

## What you get

- **One bar for the 5-hour window**, split into *this device* (blue) and *other devices* (lemon), with the reset time
  and the weekly figure.
- **Each task's share of the limit.** Every task on this machine in the current window, from all sessions, with its
  share. The running one is marked ●.
- **Live tokens in the status strip.** `task 1.42M tok · $0.74` while a task runs, then `last task …` with its share of
  the 5-hour window.
- **A card under each task**: its share, billed tokens, cost, duration and where the window stands now.
- **Next step** *(off by default)*: once a task goes quiet, Haiku suggests the next prompt and the model to run it on.
  Use **Use as prompt** or **Switch to model**.
- **Fireworks** *(off by default)*: they go off when a real piece of work lands, like a feature built or a polish pass
  finished. Reviews, one-line fixes and decisions don't trigger them.

## Install

Needs Claude Code. No GitHub login required.

```bash
claude plugin marketplace add Al-ImranRony/abacus-aurora-marketplace
```

```bash
claude plugin install abacus-aurora@irony-mods
```

Start a new Claude Code session and run `/aurora` to open the pane. Inside a session the same works as
`/plugin marketplace add Al-ImranRony/abacus-aurora-marketplace`, then `/plugin install abacus-aurora@irony-mods`.

**Update:**

```bash
claude plugin marketplace update irony-mods
```

```bash
claude plugin update abacus-aurora@irony-mods
```

**Remove:**

```bash
claude plugin uninstall abacus-aurora@irony-mods
```

The 5-hour bar and the device split read your Claude subscription sign-in. An API-key account has no 5-hour window to
show. The Mods pane's On/Off switch turns the mod off in every chat.

## Commands

| Command | What it does |
|---|---|
| `/aurora` | Open the pane |
| `/aurora recs on\|off` | Turn the next-step suggestion on or off |
| `/aurora fx on\|off` | Turn the fireworks on or off |
| `/aurora next` | Recompute the last suggestion |
| `/aurora party` | Fireworks now |
| `/aurora rate` | Show the %-per-dollar rate in use |
| `/aurora rate <n>` | Fix the rate (use the same figure on every device) |
| `/aurora rate auto` | Go back to learning the rate |
| `/aurora reset` | Forget the calibration (a fixed rate stays) |

## How the numbers are worked out

- **The window total** is the account-wide reading. It comes from every API response and from a poll of the usage
  endpoint every 60 s, so every device shows the same total. On 429 or 5xx the poll backs off: it honours
  `retry-after`, otherwise waits 2, 4, 8, 16, then 30 min.
- **A task's share** = its API-equivalent cost, from the engine's own cost ledger (exact per model), × this account's
  %-per-dollar rate. Nothing another device does enters a task's cost.
- **The rate is learned on this device.** Each time the window moves a full point during continuous activity, the
  movement is divided by what this device spent meanwhile. Other devices only ever *add* movement, so those samples
  read high. The rate is the 15th percentile of the last 20 samples, and a gap over 10 minutes restarts the span.
- **Movement seen while this device is idle** counts as other devices'. This device's share is capped at the window
  minus that, so the two parts never add up to more than the window.
- **A task is what you asked for.** When a background job or subagent finishes and wakes the session, that turn joins
  its task (one row, one card, counted once). Only a prompt you send starts a new task. The next step and the
  milestone check wait 30 s after the task goes quiet, so a burst of wake-ups asks Haiku once.
- The ledger lives in the mod's store, so every session on this machine shares it. It empties when the window resets.

Not counted as this device: the mod's own Haiku calls. They are outside the engine's cost ledger and tiny.

### Several devices: fix one rate on all of them

Each device learns its rate alone, and its *other devices* figure is whatever its own estimate leaves over. Two devices
only mirror each other when they use the same rate. A light device that mostly works while a busy one is running
learns a rate that is too high, and the pane flags it: "Rate likely inflated".

Read the rate off your main device's pane (or run `/aurora rate`), then run `/aurora rate <n>` with that figure on
every device. Each device's *this device* then equals the other's *other devices*. Use from claude.ai, or anywhere
outside Claude Code, still counts as other devices.

## License

MIT
