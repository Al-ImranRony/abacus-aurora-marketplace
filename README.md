# irony-mods

Claude Code mods by Rony. MIT licensed. Changes go through a pull request (see CONTRIBUTING.md).

## Abacus Aurora

**See where your 5-hour limit goes.** One bar split into this device and other devices, each task's share, live token
counts in the status strip, an optional next-step pick with the model to use, and optional fireworks when a piece of
work lands.

![Abacus Aurora pane](docs/aurora.gif)

*An illustration rebuilt from the pane's real layout and colours. The numbers are example data.*

Full details, commands and how the split is worked out: [abacus-aurora/README.md](abacus-aurora/README.md).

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
show.
