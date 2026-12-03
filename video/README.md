# Shetu · Aethermind 2026 video

The Round 1 video (2:43, 1920×1080, 30 fps) is built with [Remotion](https://www.remotion.dev). Every scene is timed to Mahadi's recorded voiceover. The video shows only the Round 1 static mockup and synthetic data.

## Run it
```
pnpm install
pnpm run studio     # preview and scrub in the browser
pnpm run render     # writes out/Shetu-Team_Anomaly-Aethermind-2026.mp4 (BT.709, PNG frames, CRF 16)
pnpm exec remotion render ShetuAethermindVoiceOnly out/voice-only.mp4 --crf=16 --color-space=bt709 --image-format=png
```
Always render with `--color-space=bt709`. Without it, players show the colours washed out.

## Files
| Path | What it holds |
|---|---|
| `src/script.ts` | Scene start times and captions, in seconds of the recording |
| `src/scenes/Story.tsx` | Opening, drop-out chart, the three problems, the solution |
| `src/scenes/Demo.tsx` | The interview on a phone, the cover plan, during leave, the return guard (mockup screenshots with camera moves and spotlight rings) |
| `src/scenes/Close.tsx` | AI approach, SDG 8.5, what we measure, what is new, the pilot, the close |
| `src/ui.tsx` | Shared pieces: headline, cards, the `Window` camera, the `Phone`, the arch |
| `capture/capture.cjs` | Re-captures the mockup screenshots and element boxes (`src/shots.json`) |
| `capture/review.mjs` | Renders review stills: `node capture/review.mjs 10,61,95` |
| `public/mix.wav`, `public/voice.wav` | The voice with the music bed, and the voice alone (not in git) |

## Changing something
- **A spoken line:** re-record only that line, replace it in the audio, then move the times in `src/script.ts`.
- **The mockup's look:** run the mockup (`cd ../mockup && npx vite preview --port 4173`), then run `pnpm run capture`.
- **Rendered videos:** these are kept out of git (`*.mp4`). The YouTube upload is the shared copy.
