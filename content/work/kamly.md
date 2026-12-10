---
title: Kamly
---

## The problem

Small shops need video ads and cannot pay a studio for each product. Kamly takes a product link and returns a vertical ad with a script, a voice and, if the shop wants, an avatar.

## What I built

- **A pipeline in four stations.** A language model writes a five-shot script. ElevenLabs voices it with timing per letter, so captions land on the syllable. Each shot is generated from the product image on GPU. Remotion and ffmpeg put it together.
- **Cost on every step.** Each call logs what it cost and how long it took, so choosing an engine is a measured decision, not a guess.
- **A real product around it.** Login by email code, Pix payment, admin panel, backups to R2 with a tested restore (256 files, zero failures).

## What it costs

| Run | GPU cost | Time |
| --- | --- | --- |
| Five-shot ad for a computer mouse | US$ 0.155 | 59 s end to end |
| One 5-second shot, draft engine | US$ 0.025 | 23 s |
| One 5-second shot, 720p engine | US$ 0.50 | 138 s |

The script itself costs about US$ 0.013. The draft engine is 20 times cheaper than the 720p one for a shot that people watch for five seconds on a phone, and that decided the default.

## Status

Live at [kamly.app](https://kamly.app).
