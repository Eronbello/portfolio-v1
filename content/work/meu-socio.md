---
title: Meu Sócio
---

## The problem

A tattoo studio, a gym or a pharmacy runs on WhatsApp. Bookings, prices, commissions and payments live in the owner's head and in chat history. Meu Sócio is a partner that keeps all of that in one place and answers customers on WhatsApp without inventing anything.

## What I built

- **Backend in Rust.** 30 crates in one workspace and three services on Railway: the API, a worker for scheduled jobs and a WhatsApp gateway. Postgres with 160+ migrations, about 1,000 tests and a check script that gates every change.
- **Owner chat with tools.** The owner asks in plain Portuguese ("how much did Ana make this week?") and the model calls typed tools over the real data. If the main model is too slow, the router falls back to a faster one: p95 was measured at about 6.5 s.
- **A support bot that cannot lie about prices.** The model returns only an intent and references to facts. The reply is assembled in code from facts that were validated, and anything unknown goes to the owner.
- **Everything around it.** Vue panel, Expo app for iOS and Android, Pix payments, team commissions and payouts, loyalty, quotes, 20 business types.

## How I chose the support strategy

Before shipping the bot I built a benchmark: three fictional businesses and 192 customer messages, five strategies and five retrievers.

| Strategy | Right | Wrong | US$ per 1,000 messages |
| --- | --- | --- | --- |
| Model alone | 41.7% | 3.1% | 0.174 |
| Rules + cache + retrieval | 94.8% | 1.0% | 0.047 |

The combined pipeline also skipped the model on 38% of messages. The best retriever, a hybrid of Postgres full-text and embeddings fused by reciprocal rank, found the right fact in the top six 99.3% of the time. A small local model (e5 on ONNX) reached 96.6% at 24 ms.

The rules and the cache threshold were tuned on the same messages, so real traffic will score lower. The point of the benchmark was the ranking between strategies, and that held.

## Status

In production with a private pilot. Built with the agent queue described in its own case study.
