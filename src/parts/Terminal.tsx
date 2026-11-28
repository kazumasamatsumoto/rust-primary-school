import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono } from '../theme';
import { pop } from './motion';

/** 行ごとの色。cargo の見出し（Compiling など）は緑、プログラムの出力は金色、エラーは赤 */
function colorOf(line: string, hot?: RegExp, bad?: RegExp): string {
  if (/^\$ /.test(line)) return C.text;
  if (bad && bad.test(line)) return C.red;
  if (hot && hot.test(line)) return C.gold;
  if (/^\s*(Compiling|Finished|Running|Checking|Creating)\b/.test(line)) return '#4ade80';
  if (/^(error|warning)/.test(line)) return C.red;
  if (/^Hello/.test(line)) return C.gold;
  return C.dim;
}

/** 記録したターミナルの出力を、上から順に流す（at から 1 行ずつ）。hot に合う行は金色（プログラムの出力を目立たせる）、bad に合う行は赤（パニックなど） */
export const Terminal: React.FC<{ lines: string[]; at?: number; perLine?: number; fontSize?: number; width?: number; title?: string; hot?: RegExp; bad?: RegExp }> = ({
  lines,
  at = 6,
  perLine = 3,
  fontSize = 30,
  width = 1600,
  title = 'Terminal',
  hot,
  bad,
}) => {
  const f = useCurrentFrame();
  // 一番長い行が窓に収まる大きさまで字を縮める（等幅の字の幅はおよそ 0.6em）
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(fontSize, Math.floor((width - 56 - 8) / (longest * 0.6)));
  const n = Math.floor(interpolate(f, [at, at + lines.length * perLine], [0, lines.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ width, background: '#0a0a0e', border: `2px solid ${C.line}`, borderRadius: 20, overflow: 'hidden', transform: `scale(${0.94 + pop(f, 0, 160) * 0.06})`, opacity: pop(f, 0, 160), boxShadow: '0 30px 80px #000a' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 22px', borderBottom: `2px solid ${C.line}` }}>
        {[C.red, C.gold, '#4ade80'].map((c) => (
          <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
        ))}
        <span style={{ marginLeft: 12, fontFamily: mono, fontSize: 22, color: C.dim }}>{title}</span>
      </div>
      <div style={{ padding: '18px 28px', fontFamily: mono, fontVariantLigatures: 'none', fontSize: size, lineHeight: 1.5, whiteSpace: 'pre' }}>
        {lines.slice(0, n).map((l, i) => (
          <div key={i} style={{ color: colorOf(l, hot, bad) }}>
            {l.startsWith('$ ') ? (
              <>
                <span style={{ color: C.fire }}>$ </span>
                {l.slice(2)}
              </>
            ) : (
              l || ' '
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
