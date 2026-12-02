---
name: remotion-captions
description: Transcribing, displaying and animating captions. Supports both Hindi (Devanagari/Hinglish) and English workflows.
version: 4.0.547
---

All captions must be processed in JSON. The captions must use the [`Caption`](https://www.remotion.dev/docs/captions/caption.md) type which is the following:

```ts
import type { Caption } from "@remotion/captions";
```

This is the definition:

```ts
type Caption = {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number | null;
  confidence: number | null;
  pageBreakAfter?: boolean;
};
```

## Generating captions

To transcribe video and audio files to generate captions, load the [transcribe-captions.md](transcribe-captions.md) file for more instructions.

## Displaying captions

To display captions in your video, load the [display-captions.md](display-captions.md) file for more instructions.

## Importing captions

To import captions from a .srt file, load the [import-srt-captions.md](import-srt-captions.md) file for more instructions.

## Post-creation

After you're done, load this skill: Remotion Best Practices (`remotion-best-practices` skill)

If not already done, open the Remotion Studio, unless instructed otherwise.

## Bilingual Support (Hindi & English)

- Support both **Hindi (Devanagari / Hinglish)** and **English** seamlessly based on the user's prompt language.
- When the user writes in Hindi or requests Hindi video output, provide all scripts, plans, beat maps, captions, and explanations in natural **Hindi (Devanagari)** and ensure Devanagari fonts (such as `Noto Sans Devanagari`) are loaded properly for video rendering so characters and matras never break.
- When the user writes in English, deliver crisp, idiomatic **English** output.
