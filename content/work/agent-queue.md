---
title: Agent queue
---

## The problem

I build several products alone, after work. The bottleneck is not ideas, it is the hours to turn a well-written issue into a tested, deployed change. So I built a queue where coding agents do that work and I do the specifying and the checking.

## How it works

1. I open a GitHub issue and label it for the queue.
2. A triage agent checks whether the issue is specific enough. If not, it asks for details.
3. An executor agent writes the change and runs the repository's own checks: the Rust check script and Postgres tests for the backend, type checks and 27 browser specs for the front end.
4. A reviewer agent reads the diff and approves it or sends it back. After two rounds, or a failed check, the issue comes back to me.
5. Approved changes are released in hourly batches.

Up to eight agents run at once, with three executors. A usage cap pauses the queue before the plan runs out, and a kill switch stops everything.

## What I learned about cost

I ran a small experiment on a 3,800-line Rust project with hidden tests:

| Setup | Cost for the same task |
| --- | --- |
| Opus alone | US$ 0.74 |
| Opus writing the spec, Haiku executing | US$ 0.24 |

Both passed the hidden tests. The sample is small, but it changed how I work: the strong model writes the contract and checks the result, and a smaller one does the typing.

## Status

Running on my own products since November 2026.
