import { AbsoluteFill } from 'remotion';
import { C, mono, sans } from '../theme';
import type { Thumb } from '../thumbs';

/** YouTube のサムネイル（1280×720）。小さく表示されても読めるよう、題と回の番号を大きく出す */
export const Thumbnail: React.FC<{ thumb: Thumb }> = ({ thumb }) => {
  const lines = thumb.title.split('\n');
  const longest = Math.max(...lines.map((l) => l.length));
  // 題は左の 680px、記号は右の 450px に収め、重ならないようにする。2 行のときは高さにも合わせる
  const titleSize = Math.min(lines.length === 1 ? 210 : 150, Math.floor(680 / longest));
  const glyphSize = Math.min(300, Math.floor(450 / (thumb.glyph.length * 0.62)));
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line}66 1px, transparent 1px), linear-gradient(90deg, ${C.line}66 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 82% 45%, ${C.fire}55, transparent 46%), radial-gradient(circle at 5% 100%, ${C.red}33, transparent 40%)`,
        }}
      />
      {/* 右：その回の記号 */}
      <div
        style={{
          position: 'absolute',
          right: 40,
          top: 150,
          width: 450,
          height: 400,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: mono,
          fontWeight: 800,
          fontSize: glyphSize,
          lineHeight: 1,
          color: C.fire,
          textShadow: `0 0 60px ${C.fire}aa, 0 10px 0 #000`,
          transform: 'rotate(-6deg)',
          whiteSpace: 'nowrap',
          fontVariantLigatures: 'none',
        }}
      >
        {thumb.glyph}
      </div>
      {/* 左上：シリーズ名と回 */}
      <div style={{ position: 'absolute', left: 56, top: 44, display: 'flex', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 900,
            fontSize: 72,
            lineHeight: 1,
            color: '#111',
            background: C.gold,
            borderRadius: 16,
            padding: '14px 30px 18px',
            boxShadow: `0 10px 0 ${C.fire}`,
            transform: 'rotate(-3deg)',
          }}
        >
          第{thumb.no}回
        </div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 64, color: C.text, textShadow: '0 6px 0 #000' }}>
          Rust<span style={{ color: C.fire }}>入門</span>
        </div>
      </div>
      {/* 左：題 */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          top: 170,
          height: 380,
          width: 700,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          fontFamily: sans,
          fontWeight: 900,
          fontSize: titleSize,
          lineHeight: 1.12,
          color: C.text,
          textShadow: `0 10px 0 #000, 0 0 40px #000`,
          whiteSpace: 'nowrap',
        }}
      >
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
      {/* 下：キーワード */}
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 44, display: 'flex', gap: 18 }}>
        {thumb.tags.map((t) => (
          <div
            key={t}
            style={{
              fontFamily: mono,
              fontWeight: 800,
              fontSize: 46,
              lineHeight: 1,
              color: C.text,
              background: C.panel,
              border: `3px solid ${C.fire}`,
              borderRadius: 14,
              padding: '16px 24px',
              whiteSpace: 'nowrap',
              fontVariantLigatures: 'none',
            }}
          >
            {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
