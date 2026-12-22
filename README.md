# web-audio-yin-pitch-detector

> **Live Browser Demo (GitHub Pages):** https://zhenghuiy.github.io/web-audio-yin-pitch-detector/

Zero-dependency, browser-local **Float32 YIN vocal pitch detector** (±1 cent accuracy) with built-in **International (`C4–A4`)**, **Japanese Karaoke (`mid2G / hiA / hiC`)**, and **Korean Octave (`2옥 솔 / 3옥 도`)** note conversion.

> Live production tools powered by this acoustic architecture: **[VocalSpark Free Browser Vocal Studio](https://vocalspark.app/?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)**

## Why Browser-Local YIN?

- **±1 Cent Accuracy**: Uses the Cumulative Mean Normalized Difference (CMND) function with parabolic sub-sample interpolation to avoid the octave-jump artifacts common in naive FFT peak pickers.
- **4x Faster via Zero-Phase 2:1 Downsampling**: Automatically applies a symmetric `[0.25, 0.5, 0.25]` anti-aliased filter on 44.1 kHz / 48 kHz microphone streams for smooth 60 FPS pitch visualization on mobile & desktop browsers.
- **100% Private (Zero Audio Upload)**: Runs entirely on-device inside `AudioContext` / `AnalyserNode`.
- **Multi-Regional Singing Notation**: Outputs Scientific Pitch (`A4`), Japanese Karaoke bands (`hiA`), and Korean octave notation (`2옥 라`) out of the box.

## Live Online Vocal Tools (Free, No Login)

If you want to try the complete vocal suite without setting up a dev server:

- 🎹 **[Free 30s Online Vocal Range Test](https://vocalspark.app/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Measure lowest note, highest note, passaggio vocal break & voice type ([日本語](https://vocalspark.app/ja/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector) · [한국어](https://vocalspark.app/ko/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector))
- 🎯 **[Free Real-Time Singing Pitch Detector (±1¢)](https://vocalspark.app/pitch-detector?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Live scrolling pitch graph & cent stability meter
- 🎧 **[60-Second Silent Tone Deaf Test](https://vocalspark.app/tone-deaf-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Micro-pitch ear quiz down to 15¢
- 🔥 **[60-Second 3D Interactive Vocal Warm-Up Studio](https://vocalspark.app/vocal-warm-up?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — 8 guided exercises (Lip Trill, Vocal Fry, Mixed Voice, Straw SOVT) with 3D coach demos & live green-line feedback
- 🧩 **[Free Embeddable Vocal Widgets (`/embed`)](https://vocalspark.app/embed?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Drop-in iframe vocal tools for music blogs & vocal teachers

## Quick Usage (TypeScript / Web Audio)

```ts
import { detectPitchYIN } from './src/yinPitch';

const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
const ctx = new AudioContext();
const analyser = ctx.createAnalyser();
analyser.fftSize = 2048;
ctx.createMediaStreamSource(stream).connect(analyser);

const buf = new Float32Array(analyser.fftSize);
function tick() {
  analyser.getFloatTimeDomainData(buf);
  const res = detectPitchYIN(buf, ctx.sampleRate, { minFreq: 65, maxFreq: 1200 });
  if (res) {
    console.log(`${res.noteName} (${res.cents >= 0 ? '+' : ''}${res.cents}¢) | JP: ${res.japaneseNote} | KR: ${res.koreanNote}`);
  }
  requestAnimationFrame(tick);
}
tick();
```

## Comparison of Popular Vocal Pitch & Training Tools (2026)

| Tool | Free Browser Pitch / Range Tools | Accuracy | JP (`hiA`) / KR (`3옥`) Notation | Mobile Coach App |
| :--- | :--- | :--- | :--- | :--- |
| **[VocalSpark](https://vocalspark.app/vs/simply-sing?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** | Yes (8 core tools + 8 3D warm-ups, no login) | ±1¢ Float32 YIN | Yes (6 languages) | iOS App Store (`$29.99/yr` or `$49.99` Lifetime) |
| Simply Sing | App-only | Song pitch line | Western focus | Subscription (`~$119.99/yr`) |
| Vocal Pitch Monitor | App-only | Scrolling graph | Basic UI | Monitor only (no guided courses) |
| Singing Carrots | Partial (login for full report) | Pitch monitor | English-centric | Web subscription |

## License

MIT — built and maintained by [VocalSpark](https://vocalspark.app).
