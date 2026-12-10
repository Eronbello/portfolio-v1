---
title: Clipa
---

## The problem

A one-hour podcast holds five or six moments worth posting. Finding them, cutting them and reframing a wide shot into a vertical one takes an editor hours. Clipa does it from an upload or a YouTube link.

## What I built

- **Transcription with speakers.** AssemblyAI with diarization, so the planner knows who said what.
- **A planner with an editor's review.** A language model proposes moments, a second pass reviews the cuts against timing rules, and a vision model is the fallback when the transcript is not enough.
- **Framing that follows the speaker.** YOLO finds the people and Light-ASD finds who is talking, so the vertical crop moves with the conversation.
- **GPU rendering on demand.** NVENC encoding on a serverless RTX 5090 that scales to zero when nobody is rendering.
- **A pipeline that survives failure.** Durable jobs with idempotent billing: a crash resumes the job, and nobody is charged twice.

## What I measured

Over 607 events, 27 videos and 92 renders:

| Step | Average |
| --- | --- |
| GPU encode per clip | 52.8 s (84 renders) |
| Whole render stage | 175.4 s (92 renders) |

I also benchmarked transcription: on 31 minutes of audio, AssemblyAI took 19 s, Whisper turbo on a serverless GPU 50 s and Whisper large-v3 105 s, with 95–97% text agreement. Whisper turbo costs US$ 0.02–0.035 per hour of audio against US$ 0.23.

## Status

Deployed on Railway with storage on R2 and rendering on Runpod. Not yet open to the public.
