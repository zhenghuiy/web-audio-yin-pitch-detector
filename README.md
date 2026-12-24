# web-audio-yin-pitch-detector

> **Live Browser Demo (GitHub Pages):** https://zhenghuiy.github.io/web-audio-yin-pitch-detector/

Zero-dependency, browser-local **Float32 YIN vocal pitch detector** (±1 cent accuracy) + **Multi-Regional Vocal Notation & Karaoke Key-Shift Converter** supporting **International Scientific (`C4–A4`)**, **Japanese Karaoke (`mid2G / hiA / hiD`)**, and **Korean Octave (`2옥 솔 / 3옥 도`)** notation.

> Production vocal suite powered by this acoustic architecture: **[VocalSpark Free Browser Vocal Studio](https://vocalspark.app/?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)**

## What's New in v1.2 (2026-12-24)

- Added [`src/vocalNotation.ts`](./src/vocalNotation.ts): standalone zero-dependency converter between Scientific Pitch (`A4`), Hz, Japanese Karaoke bands (`mid2G / hiA / hiC / hiD`), Korean Noraebang octaves (`2옥타브 라 / 3옥타브 도`), and `calculateKaraokeKeyShift()`.
- Upgraded the live [GitHub Pages Demo](https://zhenghuiy.github.io/web-audio-yin-pitch-detector/) with an interactive Scientific ↔ JP ↔ KR notation slider alongside the live YIN microphone detector.

## Why Browser-Local YIN?

- **±1 Cent Accuracy**: Uses the Cumulative Mean Normalized Difference (CMND) function with parabolic sub-sample interpolation to avoid the octave-jump artifacts common in naive FFT peak pickers.
- **4x Faster via Zero-Phase 2:1 Downsampling**: Automatically applies a symmetric `[0.25, 0.5, 0.25]` anti-aliased filter on 44.1 kHz / 48 kHz microphone streams for smooth 60 FPS pitch visualization on mobile & desktop browsers.
- **100% Private (Zero Audio Upload)**: Runs entirely on-device inside `AudioContext` / `AnalyserNode`.
- **Multi-Regional Singing Notation**: Outputs Scientific Pitch (`A4`), Japanese Karaoke bands (`hiA`), and Korean octave notation (`2옥타브 라`) out of the box.

## Live Online Vocal Tools (11 Free Zero-Login Browser Tools)

Try the full production suite directly in your browser without creating an account:

- 🎹 **[Free 30s Online Vocal Range Test](https://vocalspark.app/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Lowest note, highest note, passaggio break & voice type ([日本語](https://vocalspark.app/ja/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector) · [한국어](https://vocalspark.app/ko/vocal-range-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector))
- 🎯 **[Free Real-Time Singing Pitch Detector (±1¢)](https://vocalspark.app/pitch-detector?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — 60fps scrolling pitch graph & cent stability meter
- 🥁 **[Free Online Rhythm & BPM Accuracy Test (ms)](https://vocalspark.app/rhythm-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Hardware-clock Web Audio metronome with Blind Groove silent drop-out & rushing/dragging (±ms) analysis
- 🎼 **[Free Online Vocal Practice Piano + Auto Scales](https://vocalspark.app/vocal-piano?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — 3-octave studio piano with auto-ascending warm-up scales & live YIN mic green-key lock
- 🎧 **[Perfect Pitch Test (Pink-Noise Reset)](https://vocalspark.app/perfect-pitch-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** & **[60s Tone Deaf Test](https://vocalspark.app/tone-deaf-test?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)**
- 🔥 **[60s 3D Interactive Vocal Warm-Up Studio](https://vocalspark.app/vocal-warm-up?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — 8 guided exercises (Lip Trill, Vocal Fry, Straw SOVT, Mixed Voice)
- 📊 **[2026 Global, J-Pop & K-Pop Vocal Range Benchmarks Report](https://vocalspark.app/research/vocal-range-benchmarks-2026?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — Original dataset analyzing 90 hits & 75 vocalists
- 🧩 **[Free Embeddable Vocal Widgets (`/embed`)](https://vocalspark.app/embed?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** — 1-line iframe widgets for music blogs & vocal teachers

## Quick Usage (TypeScript / Web Audio)

```ts
import { detectPitchYIN } from './src/yinPitch';
import { describeMidiNote, calculateKaraokeKeyShift, scientificToMidi } from './src/vocalNotation';

// 1. Real-time ±1¢ pitch detection from microphone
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

// 2. Scientific ↔ Japanese ↔ Korean notation & karaoke key shift
const peak = scientificToMidi('D5')!; // 74 -> hiD / 3옥타브 레
console.log(describeMidiNote(peak));
console.log(calculateKaraokeKeyShift(peak, scientificToMidi('A4')!)); // recommendedShift: -5
```

## Comparison of Popular Vocal Pitch & Training Tools (2026)

| Tool | Free Browser Pitch / Range / Rhythm Tools | Accuracy | JP (`hiA`) / KR (`3옥`) Notation | Mobile Coach App |
| :--- | :--- | :--- | :--- | :--- |
| **[VocalSpark](https://vocalspark.app/vs/simply-sing?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector)** | Yes (11 tools + 8 3D warm-ups, zero login) | ±1¢ Float32 YIN | Yes (6 languages) | iOS & Android (`$29.99/yr` or `$49.99` Lifetime) |
| Simply Sing | App-only | Song pitch line | Western focus | Subscription (`~$119.99/yr`) |
| Smule | Social karaoke app | Basic pitch bar | Multi-lang karaoke | VIP Subscription (`~$7.99/wk`) |
| Perfect Ear | App-only (theory & intervals) | Basic mic interval check | Multi-lang theory | Freemium (`~$4.99–$14.99` IAP) |
| Vocal Pitch Monitor | App-only | Scrolling graph | Basic UI | Monitor only (no guided courses) |
| Singing Carrots | Partial (login for full report) | Pitch monitor | English-centric | Web subscription (`$9.99–$19.99/mo`) |

## License

MIT — built and maintained by [VocalSpark](https://vocalspark.app/?utm_source=github&utm_medium=readme&utm_campaign=yin_pitch_detector).
