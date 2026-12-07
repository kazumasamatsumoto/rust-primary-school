import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, mono, sans } from "../../theme";
import { ChapterCard } from "../../parts/ChapterCard";
import { CodePanel } from "../../parts/CodePanel";
import { Sticker } from "../../parts/Sticker";
import { Terminal } from "../../parts/Terminal";
import { enter, pop } from "../../parts/motion";
import { useAt } from "../../parts/sceneLength";
import * as K from "./code";
import { LOGS } from "./logs";

const Center: React.FC<{ children: React.ReactNode; row?: boolean; pb?: number }> = ({
  children,
  row,
  pb = 200,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: row ? "row" : "column",
        gap: row ? 40 : 0,
        padding: `40px 80px ${pb}px`,
        ...enter(f),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
const Gap: React.FC<{ h?: number }> = ({ h = 30 }) => (
  <div style={{ height: h }} />
);
const mono0: React.CSSProperties = {
  fontFamily: mono,
  fontVariantLigatures: "none",
  fontWeight: 800,
};
const Box: React.FC<{
  children: React.ReactNode;
  d: number;
  hot?: boolean;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, d, hot, size = 44, style }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: 900,
        fontSize: size,
        color: hot ? "#111" : C.text,
        background: hot ? C.gold : C.panel,
        border: `3px solid ${hot ? C.gold : C.line}`,
        borderRadius: 20,
        padding: "22px 34px",
        whiteSpace: "nowrap",
        transform: `scale(${pop(f, d)})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
const Arrow: React.FC<{ d: number; down?: boolean }> = ({ d, down }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontSize: 60, color: C.fire, opacity: pop(f, d) }}>
      {down ? "↓" : "→"}
    </div>
  );
};
const Title: React.FC<{
  children: React.ReactNode;
  d?: number;
  size?: number;
  color?: string;
}> = ({ children, d = 0, size = 96, color = C.text }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: 900,
        fontSize: size,
        color,
        textAlign: "center",
        lineHeight: 1.2,
        transform: `scale(${pop(f, d)})`,
      }}
    >
      {children}
    </div>
  );
};
const Col: React.FC<{
  children: React.ReactNode;
  gap?: number;
  center?: boolean;
}> = ({ children, gap = 30, center }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap,
      alignItems: center ? "center" : "flex-start",
    }}
  >
    {children}
  </div>
);
const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({
  children,
  gap = 30,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap }}>{children}</div>
);

const L = (k: keyof typeof LOGS) => [...LOGS[k][0]];
/** 正規表現に合う行だけ */
const only = (log: readonly string[], re: RegExp) => log.filter((l) => re.test(l));
const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={mono0}>{children}</span>
);
const Label: React.FC<{ children: React.ReactNode; d: number }> = ({
  children,
  d,
}) => (
  <Title d={d} size={36} color={C.dim}>
    {children}
  </Title>
);



const B = (k: keyof typeof LOGS, i: number) => [...LOGS[k][i]];
/** 長い 1 行を、語の切れ目で折り返す（ターミナルの幅で折り返したのと同じ。字は変えない） */
const wrap = (log: readonly string[], max = 76) =>
  log.flatMap((l) => {
    if (l.length <= max) return [l];
    const out: string[] = [];
    let rest = l;
    while (rest.length > max) {
      const cut = rest.lastIndexOf(" ", max);
      out.push(rest.slice(0, cut));
      rest = "  " + rest.slice(cut + 1);
    }
    return [...out, rest];
  });
const File: React.FC<{ children: React.ReactNode; d: number; hot?: boolean; size?: number }> = ({ children, d, hot, size = 40 }) => (
  <Box d={d} hot={hot} size={size} style={mono0}>
    {children}
  </Box>
);

/** 枠で囲んだ入れ物（モジュールやフォルダを表す） */
const Frame: React.FC<{ children: React.ReactNode; d: number; color?: string; title: React.ReactNode }> = ({ children, d, color = C.gold, title }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ border: `3px solid ${color}`, borderRadius: 28, padding: "26px 44px", opacity: pop(f, d) }}>
      <Title d={d} size={40} color={color}>
        <span style={mono0}>{title}</span>
      </Title>
      <Gap h={20} />
      {children}
    </div>
  );
};

const Ok: React.FC<{ children: React.ReactNode; d: number; ok: boolean; size?: number }> = ({ children, d, ok, size = 38 }) => (
  <Box d={d} size={size} style={{ borderColor: ok ? "#4ade80" : C.red }}>
    <span style={{ color: ok ? "#4ade80" : C.red, marginRight: 16 }}>{ok ? "○" : "✕"}</span>
    {children}
  </Box>
);


/** ログの行を番号で選ぶ（長いエラーの一部だけを見せる。字は変えない） */
const pick = (k: keyof typeof LOGS, idx: number[]) => idx.map((i) => LOGS[k][0][i]);
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

/** 矢印で指す絵（参照・Box・MyBox が値を指す） */
const Points: React.FC<{ from: string; to: string; d: number; hot?: boolean }> = ({ from, to, d, hot }) => (
  <Row gap={24}>
    <Box d={d} hot={hot} size={48} style={mono0}>{from}</Box>
    <Arrow d={d + 0.05} />
    <Box d={d + 0.1} size={44}>{to}</Box>
  </Row>
);

/** リストの 1 つの要素（Cons の値） */
const Cell: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={44} style={{ ...mono0, padding: "14px 26px", minWidth: 70, textAlign: "center" }}>
    {v}
  </Box>
);
const Tag: React.FC<{ v: string; d: number; color?: string }> = ({ v, d, color = C.fn }) => (
  <Title d={d} size={44} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);
const Diag: React.FC<{ d: number; ch: string }> = ({ d, ch }) => {
  const f = useCurrentFrame();
  return <div style={{ fontSize: 60, color: C.fire, opacity: pop(f, d) }}>{ch}</div>;
};


/** 小さな札（スレッドの番号など） */
const Chip: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={32} style={{ ...mono0, padding: "10px 18px", minWidth: 40, textAlign: "center" }}>
    {v}
  </Box>
);
const T: React.FC<{ k: keyof typeof LOGS; title: string; size?: number; hot?: RegExp; per?: number }> = ({ k, title, size = 30, hot, per = 0.04 }) => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title={title} lines={L(k)} at={at(0.04)} perLine={at(per)} fontSize={size} width={1500} hot={hot} />
    </Center>
  );
};


/** パターンの形を表す札（斜体の PATTERN など、本文の書式を絵で出す） */
const Slot: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={36} style={{ ...mono0, padding: "12px 22px", fontStyle: "italic" }}>
    {v}
  </Box>
);
const Kw: React.FC<{ v: string; d: number; color?: string; size?: number }> = ({ v, d, color = C.text, size = 44 }) => (
  <Title d={d} size={size} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);

/** 最初の行（$ cargo run）と最後の行（プログラムの出力）だけ */
const ends = (k: keyof typeof LOGS) => [LOGS[k][0][0], LOGS[k][0][LOGS[k][0].length - 1]];
/** コードと出力を横に並べる */
const Pair: React.FC<{ snippet: typeof K.L1911; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
  <Row gap={30}>
    <CodePanel snippet={snippet} steps={marks} fontSize={cs} width={cw} maxLines={maxLines} />
    <Terminal title={title} lines={lines} at={tAt} perLine={per} fontSize={ts} width={tw} hot={hot} />
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Kw v="let y = 10;" d={at(0.04)} size={60} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.2)} hot size={56} style={mono0}>Some(y)</Box>
        <Kw v="=> ..." d={at(0.22)} size={56} />
        <Ok d={at(0.3)} ok size={40}>合った</Ok>
      </Row>
      <Gap h={40} />
      <Box d={at(0.5)} size={48} style={{ ...mono0, color: C.gold }}>Matched, y = 5</Box>
      <Gap h={40} />
      <Title d={at(0.75)} size={60} color={C.fire}>10 じゃないの？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        <span style={{ color: C.fire }}>パターン</span>には、
        <br />
        何が書ける？
      </Title>
    </Center>
  );
};

const Setup = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.06)} size={76}>
        The Rust Programming Language
      </Title>
      <Gap h={20} />
      <Sticker delay={at(0.2)} size={34}>
        第 19 章 Pattern Syntax
      </Sticker>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={34} style={mono0}>
          rustc 1.100.1
        </Box>
        <Box d={at(0.56)} size={34} style={mono0}>
          cargo 1.100.1
        </Box>
        <Box d={at(0.62)} size={34}>
          手元の Mac で録った出力
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 1 ---------- */

const Ch1 = () => <ChapterCard no="1" title="値と範囲" sub="1 | 2 / 1..=5 / 'a'..='j'" />;

const Multi = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Pair snippet={K.MULTI} marks={[{ lines: [7], at: at(0.04) }, { lines: [6], at: at(0.3) }]} lines={ends("multi")} tAt={at(0.55)} per={at(0.04)} cw={980} tw={640} cs={36} ts={30} hot={/^one or two$/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={40} style={mono0}>1 | 2</Box>
        <Title d={at(0.33)} size={40}>＝ 1 か 2 なら合う</Title>
      </Row>
    </Center>
  );
};

const Ranges = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.RANGES} highlight={[6]} at={at(0.04)} fontSize={30} width={820} />
          <Terminal title="手元の出力（一部）" lines={ends("ranges")} at={at(0.3)} perLine={at(0.03)} fontSize={26} width={820} hot={/^one through five$/} />
        </Col>
        <Col gap={20}>
          <CodePanel snippet={K.CHARS} highlight={[6]} at={at(0.6)} fontSize={30} width={820} />
          <Terminal title="手元の出力（一部）" lines={ends("chars")} at={at(0.72)} perLine={at(0.03)} fontSize={26} width={820} hot={/^early ASCII letter$/} />
        </Col>
      </Row>
    </Center>
  );
};

const L1911 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1911} steps={[{ lines: [4], at: at(0.04) }, { lines: [8], at: at(0.3) }]} fontSize={28} width={1300} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={38} style={mono0}>Some(y)</Box>
        <Title d={at(0.38)} size={38}>の y は、新しい変数（外の y を隠す）</Title>
      </Row>
    </Center>
  );
};

const L1911Run = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-11）" lines={L("l1911")} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1300} hot={/^Matched|^at the end/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={38}>match の中の y = 5</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={38}>外の y = 10 のまま</Box>
      </Row>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="分ける" sub="Point { x, y }" />;

const L1912 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1912} highlight={[9]} at={at(0.04)} fontSize={30} width={1200} />
      <Gap h={24} />
      <CodePanel snippet={K.L1913} highlight={[9]} at={at(0.6)} fontSize={30} width={1200} />
      <Gap h={24} />
      <Row gap={24}>
        <Kw v="x: x, y: y" d={at(0.65)} size={40} color={C.dim} />
        <Arrow d={at(0.68)} />
        <Box d={at(0.7)} hot size={40} style={mono0}>x, y</Box>
      </Row>
    </Center>
  );
};

const L1914 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1914} steps={[{ lines: [11], at: at(0.04) }, { lines: [12], at: at(0.5) }]} fontSize={34} width={1400} />
    </Center>
  );
};

const L1914Run = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-14）" lines={L("l1914")} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={1300} hot={/^On the/} />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={36}><Code>(0, 7)</Code> → y 軸の腕</Ok>
        <Box d={at(0.55)} size={36}><Code>(0, 0)</Code> → 最初の x 軸の腕だけ</Box>
      </Row>
    </Center>
  );
};

const L1915 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1915} steps={[{ lines: [15], at: at(0.2) }, { lines: [21], at: at(0.5) }]} fontSize={26} width={1500} />
      <Gap h={20} />
      <Terminal title="手元の出力（Listing 19-15・一部）" lines={ends("l1915")} at={at(0.65)} perLine={at(0.03)} fontSize={24} width={1500} hot={/^Change/} />
    </Center>
  );
};

const L1916 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1916} steps={[{ lines: [17], at: at(0.04) }, { lines: [20], at: at(0.3) }]} fontSize={28} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 19-16・一部）" lines={ends("l1916")} at={at(0.6)} perLine={at(0.03)} fontSize={26} width={1500} hot={/^Change/} />
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="無視する" sub="_ / _x / .." />;

const L1917 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1917} highlight={[1]} at={at(0.04)} fontSize={36} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（Listing 19-17・一部）" lines={ends("l1917")} at={at(0.45)} perLine={at(0.03)} fontSize={28} width={1300} hot={/^This code/} />
    </Center>
  );
};

const L1919 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1919} highlight={[6]} at={at(0.04)} fontSize={36} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（Listing 19-19・一部）" lines={ends("l1919")} at={at(0.45)} perLine={at(0.03)} fontSize={28} width={1300} hot={/^Some numbers/} />
    </Center>
  );
};

const L1920 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1920} highlight={[2]} at={at(0.04)} fontSize={32} width={900} />
      <Gap h={30} />
      <Terminal title="手元の出力（Listing 19-20・一部）" lines={wrap(pick("l1920", [2, 3, 4, 5, 6]), 70)} at={at(0.4)} perLine={at(0.04)} fontSize={26} width={1400} hot={/unused variable/} />
    </Center>
  );
};

const L1921 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L1921} steps={[{ lines: [5], at: at(0.04) }, { lines: [9], at: at(0.4) }]} fontSize={30} width={780} />
        <Terminal title="手元の出力（Listing 19-21・一部）" lines={pick("l1921", range(2, 10))} at={at(0.35)} perLine={at(0.04)} fontSize={24} width={960} hot={/E0382|moved here|after partial move/} />
      </Row>
    </Center>
  );
};

const L1922 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L1922} highlight={[5]} at={at(0.04)} fontSize={30} width={780} />
        <Terminal title="手元の出力（Listing 19-22・一部）" lines={[LOGS.l1922[0][0], ...LOGS.l1922[0].slice(-2)]} at={at(0.35)} perLine={at(0.04)} fontSize={30} width={760} hot={/^found|^Some/} />
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok={false} size={36}><Code>Some(_s)</Code> 受け取る</Ok>
        <Ok d={at(0.3)} ok size={36}><Code>Some(_)</Code> 受け取らない</Ok>
      </Row>
    </Center>
  );
};

const L1924 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.L1923} highlight={[12]} at={at(0.04)} fontSize={30} width={760} />
          <Terminal title="手元の出力（Listing 19-23・一部）" lines={ends("l1923")} at={at(0.25)} perLine={at(0.03)} fontSize={26} width={760} hot={/^x is/} />
        </Col>
        <Col gap={20}>
          <CodePanel snippet={K.L1924} highlight={[5]} at={at(0.45)} fontSize={30} width={900} />
          <Terminal title="手元の出力（Listing 19-24・一部）" lines={ends("l1924")} at={at(0.65)} perLine={at(0.03)} fontSize={26} width={900} hot={/^Some numbers/} />
        </Col>
      </Row>
    </Center>
  );
};

const L1925 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1925} highlight={[5]} at={at(0.04)} fontSize={28} width={1200} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 19-25・一部）" lines={pick("l1925", range(2, 9))} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={1300} hot={/can only be used once/} />
    </Center>
  );
};

/* ---------- 4 ---------- */

const Ch4 = () => <ChapterCard no="4" title="条件と @" sub="if のガード / id @ 3..=7" />;

const L1926 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1926} highlight={[6]} at={at(0.04)} fontSize={36} width={1400} />
      <Gap h={30} />
      <Terminal title="手元の出力（Listing 19-26・一部）" lines={ends("l1926")} at={at(0.55)} perLine={at(0.03)} fontSize={28} width={1400} hot={/^The number/} />
    </Center>
  );
};

const L1927 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L1927} steps={[{ lines: [7], at: at(0.04) }, { lines: [8], at: at(0.6) }]} fontSize={26} width={960} />
        <Terminal title="手元の出力（Listing 19-27・一部）" lines={pick("l1927", [0, 4, 5])} at={at(0.55)} perLine={at(0.04)} fontSize={26} width={760} hot={/^Default|^at the end/} />
      </Row>
    </Center>
  );
};

const L1928 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L1928} highlight={[7]} at={at(0.04)} fontSize={32} width={900} />
        <Terminal title="手元の出力（Listing 19-28・一部）" lines={ends("l1928")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={760} hot={/^no$/} />
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok size={38}><Code>(4 | 5 | 6) if y</Code></Ok>
        <Ok d={at(0.35)} ok={false} size={38}><Code>4 | 5 | (6 if y)</Code></Ok>
      </Row>
    </Center>
  );
};

const L1929 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1929} highlight={[10]} at={at(0.04)} fontSize={29} width={1400} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 19-29・一部）" lines={ends("l1929")} at={at(0.6)} perLine={at(0.03)} fontSize={28} width={1400} hot={/^Found/} />
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string[], string, number][] = [
    ["比べる", ["1", "1 | 2", "1..=5"], C.gold, 0.04],
    ["分ける", ["Point { x, y }", "Message::Move { x, y }"], C.fn, 0.25],
    ["無視する", ["_", "_x", ".."], C.fire, 0.45],
    ["もう一歩", ["if x % 2 == 0", "id @ 3..=7"], C.gold, 0.65],
  ];
  return (
    <Center>
      <Col gap={30}>
        {rows.map(([h, items, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 260 }}>
              <Title d={at(d)} size={40} color={color}>{h}</Title>
            </div>
            {items.map((t, i) => (
              <Box key={t} d={at(d + 0.04 + i * 0.04)} size={36} style={mono0}>{t}</Box>
            ))}
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={40} />
      <Row gap={18}>
        {["値", "|", "..=", "構造体・enum の形"].map((p, i) => (
          <Box key={p} d={at(0.1 + i * 0.06)} hot size={42} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={30} />
      <Row gap={18}>
        {["_", "..", "@"].map((p, i) => (
          <Box key={p} d={at(0.4 + i * 0.06)} hot size={42} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={30} />
      <Row gap={18}>
        <Title d={at(0.7)} size={38}>match の腕には</Title>
        <Box d={at(0.74)} size={42} style={mono0}>if のガード</Box>
      </Row>
    </Center>
  );
};

const Outro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.05)} size={64}>
        The Rust Programming Language 第 19 章
      </Title>
      <Gap h={20} />
      <div
        style={{
          fontFamily: mono,
          fontSize: 36,
          color: C.fn,
          opacity: pop(useCurrentFrame(), at(0.1)),
        }}
      >
        doc.rust-lang.org/book
      </div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={44} color={C.fire}>
        次回：第 20 章 unsafe な Rust
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  multi: Multi,
  ranges: Ranges,
  l1911: L1911,
  l1911run: L1911Run,
  ch2: Ch2,
  l1912: L1912,
  l1914: L1914,
  l1914run: L1914Run,
  l1915: L1915,
  l1916: L1916,
  ch3: Ch3,
  l1917: L1917,
  l1919: L1919,
  l1920: L1920,
  l1921: L1921,
  l1922: L1922,
  l1924: L1924,
  l1925: L1925,
  ch4: Ch4,
  l1926: L1926,
  l1927: L1927,
  l1928: L1928,
  l1929: L1929,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
