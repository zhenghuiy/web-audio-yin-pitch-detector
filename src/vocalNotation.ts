/**
 * Multi-Regional Vocal Range & Karaoke Notation Converter (MIT License)
 * Supports International Scientific Pitch (C4), Japanese Karaoke Notation (mid2G / hiA / hiD),
 * Korean Karaoke Octave Notation (2옥타브 솔 / 3옥타브 도), Hz, and optimal karaoke -Key shift.
 *
 * Maintained by VocalSpark: https://vocalspark.app
 */

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
const JP_BANDS = ['lowlow', 'low', 'mid1', 'mid2', 'hi', 'hihi', 'hihihi'] as const;
const KR_SOLFEGE = ['도', '도#', '레', '레#', '미', '파', '파#', '솔', '솔#', '라', '라#', '시'] as const;

export interface LocalizedNoteInfo {
  midi: number;
  frequencyHz: number;
  scientific: string;
  japanese: string;
  koreanShort: string;
  koreanFull: string;
}

export function midiToFrequency(midi: number, a4Hz = 440): number {
  return a4Hz * Math.pow(2, (midi - 69) / 12);
}

export function scientificToMidi(note: string): number | null {
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(note.trim());
  if (!m) return null;
  const letterMap: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const base = letterMap[m[1].toUpperCase()];
  if (base === undefined) return null;
  const accidental = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  const octave = parseInt(m[3], 10);
  return (octave + 1) * 12 + base + accidental;
}

export function midiToScientific(midi: number): string {
  const n = Math.round(midi);
  const pc = ((n % 12) + 12) % 12;
  const octave = Math.floor(n / 12) - 1;
  return `${NOTE_NAMES[pc]}${octave}`;
}

/**
 * Japanese karaoke notation (DAM / JOYSOUND / 音域速報 convention):
 * A0=21 starts lowlow; mid2C = C4 (60), mid2G = G4 (67), hiA = A4 (69), hiC = C5 (72), hiD = D5 (74)
 */
export function midiToJapaneseNotation(midi: number): string {
  const clamped = Math.max(21, Math.min(104, Math.round(midi)));
  const bandIdx = Math.max(0, Math.min(JP_BANDS.length - 1, Math.floor((clamped - 21) / 12)));
  const pc = ((clamped % 12) + 12) % 12;
  return `${JP_BANDS[bandIdx]}${NOTE_NAMES[pc]}`;
}

/**
 * Korean noraebang (TJ / KY) octave notation:
 * C3 = 1옥타브 도, C4 = 2옥타브 도, G4 = 2옥타브 솔, A4 = 2옥타브 라, C5 = 3옥타브 도
 */
export function midiToKoreanNotation(midi: number, fullWord = true): string {
  const clamped = Math.max(24, Math.min(108, Math.round(midi)));
  const koOctave = Math.floor(clamped / 12) - 3;
  const pc = ((clamped % 12) + 12) % 12;
  return `${koOctave}${fullWord ? '옥타브 ' : '옥 '}${KR_SOLFEGE[pc]}`;
}

export function describeMidiNote(midi: number, a4Hz = 440): LocalizedNoteInfo {
  const rounded = Math.round(midi);
  return {
    midi: rounded,
    frequencyHz: Number(midiToFrequency(rounded, a4Hz).toFixed(2)),
    scientific: midiToScientific(rounded),
    japanese: midiToJapaneseNotation(rounded),
    koreanShort: midiToKoreanNotation(rounded, false),
    koreanFull: midiToKoreanNotation(rounded, true),
  };
}

/**
 * Computes optimal karaoke semitone key shift (-6 to +6) so a song's peak note
 * sits comfortably within the singer's maximum comfortable note.
 */
export function calculateKaraokeKeyShift(songPeakMidi: number, singerMaxMidi: number): {
  recommendedShift: number;
  transposedPeak: LocalizedNoteInfo;
  fitsOriginalKey: boolean;
} {
  const rawDiff = Math.round(singerMaxMidi - songPeakMidi);
  const clampedShift = Math.max(-6, Math.min(6, rawDiff >= 0 ? 0 : rawDiff));
  return {
    recommendedShift: clampedShift,
    transposedPeak: describeMidiNote(songPeakMidi + clampedShift),
    fitsOriginalKey: rawDiff >= 0,
  };
}
