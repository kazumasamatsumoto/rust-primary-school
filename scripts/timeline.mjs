// 台本と声の長さから、各場面の開始フレームと長さを出す（src/makeVideo.tsx と同じ数え方）。
import { readFileSync } from 'node:fs';

export const FPS = 30;
const PAD = 0.15;
export function timeline(name) {
  const src = readFileSync(`src/videos/${name}/script.ts`, 'utf8');
  const durations = JSON.parse(readFileSync(`src/videos/${name}/durations.json`, 'utf8'));
  const lines = [...src.matchAll(/id: '([a-zA-Z0-9]+)',\s*(?:hold: ([\d.]+),\s*)?text: '([^']*)'/g)].map((m) => ({ id: m[1], hold: Number(m[2] ?? 0), text: m[3] }));
  let at = 0;
  return lines.map((l) => {
    const len = Math.ceil((durations[l.id] + PAD + l.hold) * FPS);
    const row = { ...l, start: at, len };
    at += len;
    return row;
  });
}
export const mmss = (frames) => {
  const s = Math.floor(frames / FPS);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
