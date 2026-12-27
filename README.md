# Groupthink

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aunysillyme/groupthink/badge)](https://scorecard.dev/viewer/?uri=github.com/aunysillyme/groupthink)

**Group decisions that never hold a vote.**

Live: https://aunysillyme.github.io/groupthink/

The name is the failure mode. Groupthink is what happens when conformity pressure
suppresses dissent and a group talks itself into a decision nobody actually wanted.
This is the tool built to prevent it.

Majority vote picks the option most people mildly like, which is usually somebody's
worst night. Groupthink does the opposite. Options get **ruled out** by a named
person's stated limit, survivors rank by **who suffers most**, and it is not finished
until **every single person signs**.

## The mechanism

1. **Nobody votes options down.** Each person marks every option `great` / `fine` /
   `can't`. A `can't` is a hard limit and requires a stated reason, which the whole
   group sees. An option dies because it broke a limit somebody actually named, not
   because it lost a popularity contest. That is checkable and impersonal, so nobody
   has to argue anyone down.

2. **Survivors rank by the worst-off person.** `great` costs 0, `fine` costs 1. An
   option's score is its unhappiest person, not its average. The winner is the option
   whose worst-off person is least badly off (minimax regret). Groups accept that as
   fair because it protects whoever drew the short straw.

3. **Deadlock resolves with one question to one person.** If everything is blocked, it
   finds the option blocked by exactly **one** person and asks only them, showing what
   it would reopen. Nobody else is asked to move, and nobody is asked twice. "No" is a
   legitimate answer that ends the round honestly rather than a loss condition.

4. **It is not decided until everyone taps in.** Refusing to sign is not a dead end:
   say what is wrong, it becomes a new limit, and the whole thing re-runs. Unanimity,
   not four out of five.

## Two things that specifically kill groupthink

- **Everyone enters what they want on one row, then who put in what is hidden for the
  whole voting round.** People rule on the option, not on whose it was. The pool is
  also shuffled so entry order carries no weight.
- **Ratings are private.** One device, passed around, and the screen clears before it
  reaches the next pair of hands. Nobody softens a `can't` because they are being
  watched.

## Using it

No accounts, no server, no data leaves the browser.

## Izzy

The companion in the corner is [Izzy](https://auny.media). Her three canonical stages
map onto the decision: **lost** when no path remains, **anchor** once a path exists,
**empowered** only at true unanimity. Click her and she does one of her moves.

She is an ambient witness, never an arbiter. She reacts to the state of the process and
never to a person, stays calm when somebody holds a boundary, and never celebrates an
elimination. Nothing critical is encoded only in her pose, and she can be hidden.
That framing came out of an adversarial design consult with Codex, kept in
[`docs/codex-izzy-consult.md`](docs/codex-izzy-consult.md).

## Build

One file, no dependencies, no build step. The 3D scene is a hand-rolled perspective
projection on a 2D canvas rather than a 3D library, so the whole app stays a single
self-contained HTML file. Interface design follows the three.js example chrome:
viewport first, chrome as raw overlay, monospace, hard edges, grid floor.

`demo.html` is a scripted walkthrough of the mechanism on fixed data, for anyone who
wants to see the whole arc without assembling a group.

## Built for Camp AI

Made in a 30-minute live build window for **[Camp AI](https://campai.space)**, Season 2, Episode 1, theme "Group Decision Maker".

Camp AI is run by Cortex Research Group: a theme drops, everyone builds against the clock, then everyone rates everyone. It is the reason this exists, and the 30 minutes is the point.

Shout out to Mansa for running it: [@NFTmansa](https://x.com/NFTmansa) on X, [NFTcolumn](https://github.com/NFTcolumn) on GitHub. The platform itself is open source under MIT: [cortexresearch/camp-ai-platform](https://github.com/cortexresearch/camp-ai-platform).

## Common questions

### How is Groupthink different from a normal group poll or voting app?

Groupthink never holds a majority vote. Instead, everyone enters what they want, options are ruled out only by a named person's stated limit, and a decision finishes only when every participant signs off.

### Who is Groupthink built for?

It is built for small teams, friend groups, and collaborators making shared decisions where majority voting leaves someone stuck with a bad option.

### Do I need an account or build step to run Groupthink?

No. You can use the hosted web app directly at [aunysillyme.github.io/groupthink](https://aunysillyme.github.io/groupthink/) or open `index.html` locally with zero dependencies.

### How does Groupthink prevent deadlock?

When stated constraints eliminate every option, Groupthink shows the exact blocking limits so the group can negotiate a real trade-off instead of silently stalling.
