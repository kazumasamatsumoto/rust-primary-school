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
const Pair: React.FC<{ snippet: typeof K.L2028; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
  <Row gap={30}>
    <CodePanel snippet={snippet} steps={marks} fontSize={cs} width={cw} maxLines={maxLines} />
    <Terminal title={title} lines={lines} at={tAt} perLine={per} fontSize={ts} width={tw} hot={hot} />
  </Row>
);

/** 1 行ずつ並べるリスト（5 つの力など） */
const List: React.FC<{ items: [string, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.06, size = 40 }) => (
  <Col gap={18}>
    {items.map(([t, hot], i) => (
      <Box key={t} d={d + i * step} hot={hot} size={size} style={{ padding: "14px 30px" }}>
        <span style={{ color: hot ? "#111" : C.fire, marginRight: 20, ...mono0 }}>{i + 1}</span>
        {t}
      </Box>
    ))}
  </Col>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={24}>
        <Kw v="returns_closure()" d={at(0.04)} size={40} color={C.fn} />
        <Kw v="returns_initialized_closure(123)" d={at(0.1)} size={40} color={C.fn} />
      </Row>
      <Gap h={20} />
      <Row gap={24}>
        <Box d={at(0.14)} size={34} style={mono0}>impl Fn(i32) -&gt; i32</Box>
        <Box d={at(0.18)} size={34} style={mono0}>impl Fn(i32) -&gt; i32</Box>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（一部）" lines={pick("l2033", [2, 14, 15, 16])} at={at(0.3)} perLine={at(0.04)} fontSize={30} width={1500} hot={/E0308|different opaque/} />
      <Gap h={40} />
      <Title d={at(0.65)} size={60} color={C.fire}>同じ形なのに、別の型？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={96}>
        関数やクロージャは、
        <br />
        値のように渡せる？ 返せる？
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
        第 20 章 Advanced Functions and Closures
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

const Ch1 = () => <ChapterCard no="1" title="関数ポインタ" sub="f: fn(i32) -> i32" />;

const L2028 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2028} steps={[{ lines: [5, 6], at: at(0.04) }, { lines: [10], at: at(0.3) }]} fontSize={30} width={900} maxLines={13} />
        <Terminal title="手元の出力（一部）" lines={ends("l2028")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={560} hot={/^The answer/} />
      </Row>
    </Center>
  );
};

const Calc = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={44} style={mono0}>add_one(5)</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={44} style={mono0}>6</Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} size={44} style={mono0}>6</Box>
        <Title d={at(0.43)} size={56}>＋</Title>
        <Box d={at(0.46)} size={44} style={mono0}>6</Box>
        <Title d={at(0.5)} size={56}>＝</Title>
        <Box d={at(0.55)} hot size={52} style={mono0}>12</Box>
      </Row>
    </Center>
  );
};

const FnType = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={24} center>
          <Box d={at(0.04)} hot size={64} style={mono0}>fn</Box>
          <Title d={at(0.08)} size={40}>関数ポインタ</Title>
          <Title d={at(0.12)} size={36} color={C.dim}>＝ 型</Title>
        </Col>
        <Col gap={24} center>
          <Box d={at(0.3)} size={64} style={mono0}>Fn</Box>
          <Title d={at(0.34)} size={40}>クロージャのトレイト</Title>
          <Title d={at(0.38)} size={36} color={C.dim}>＝ トレイト</Title>
        </Col>
      </Row>
      <Gap h={60} />
      <CodePanel snippet={K.DOTWICE} highlight={[5]} at={at(0.55)} fontSize={36} width={1100} />
      <Gap h={16} />
      <Title d={at(0.6)} size={30} color={C.dim}>fn は型なので、引数の型にそのまま書ける</Title>
    </Center>
  );
};

const Traits = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={48} style={mono0}>fn(i32) -&gt; i32</Box>
      <Gap h={20} />
      <Arrow d={at(0.1)} down />
      <Gap h={20} />
      <Row gap={24}>
        <Ok d={at(0.15)} ok size={40}><Code>Fn</Code></Ok>
        <Ok d={at(0.2)} ok size={40}><Code>FnMut</Code></Ok>
        <Ok d={at(0.25)} ok size={40}><Code>FnOnce</Code></Ok>
      </Row>
      <Gap h={50} />
      <Title d={at(0.5)} size={44}>クロージャを取る所にも、関数を渡せる</Title>
    </Center>
  );
};

const Gen = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.GEN} steps={[{ lines: [5], at: at(0.04) }, { lines: [10], at: at(0.3) }, { lines: [11, 12], at: at(0.5) }]} fontSize={26} width={980} maxLines={13} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.gen[0][0], ...LOGS.gen[0].slice(-2)]} at={at(0.4)} perLine={at(0.06)} fontSize={30} width={480} hot={/^(12|30)$/} />
      </Row>
    </Center>
  );
};

const Cap = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.CAP} steps={[{ lines: [1], at: at(0.04) }, { lines: [6], at: at(0.15) }, { lines: [7, 8], at: at(0.3) }]} fontSize={24} width={700} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("cap", [2, 6, 10, 12, 16]), 62)} at={at(0.35)} perLine={at(0.04)} fontSize={22} width={1040} hot={/E0308|do not capture|captured here/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.6)} ok size={32}><Code>|x| x * 2</Code>　何も取り込まない</Ok>
        <Ok d={at(0.66)} ok={false} size={32}><Code>|x| x + n</Code>　n を取り込む</Ok>
      </Row>
    </Center>
  );
};

const CSide = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={40} color={C.dim}>ふつうは</Title>
          <Box d={at(0.08)} hot size={38} style={mono0}>F: Fn(i32) -&gt; i32</Box>
          <Title d={at(0.12)} size={34}>関数もクロージャも受け取れる</Title>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.5)} size={40} color={C.dim}>C とやりとりするとき</Title>
          <Box d={at(0.54)} size={38} style={mono0}>fn(i32) -&gt; i32</Box>
          <Title d={at(0.58)} size={34}>C にはクロージャがない</Title>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="map に名前を渡す" sub="map(ToString::to_string)" />;

const L2029 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L2029} highlight={[5]} at={at(0.04)} fontSize={36} width={1400} />
      <Gap h={60} />
      <Row gap={24}>
        <Seq items={["1", "2", "3"]} d={at(0.3)} size={40} />
        <Arrow d={at(0.45)} />
        <Seq items={['"1"', '"2"', '"3"']} d={at(0.5)} size={40} />
      </Row>
    </Center>
  );
};

const L2030 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2030} highlight={[5]} at={at(0.04)} fontSize={32} width={1400} />
      <Gap h={30} />
      <Row gap={30}>
        <CodePanel snippet={K.MAP} highlight={[3, 4]} at={at(0.35)} fontSize={20} width={1040} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.map[0][0], ...LOGS.map[0].slice(-2)]} at={at(0.55)} perLine={at(0.06)} fontSize={28} width={420} hot={/^\[/} />
      </Row>
    </Center>
  );
};

const Fqs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={40} style={mono0}>to_string</Box>
        <Title d={at(0.08)} size={40}>？</Title>
        <Box d={at(0.12)} size={40} style={mono0}>to_string</Box>
        <Title d={at(0.16)} size={40}>？</Title>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.3)} down />
      <Gap h={30} />
      <Box d={at(0.35)} hot size={52} style={mono0}>ToString::to_string</Box>
      <Gap h={50} />
      <Row gap={20}>
        <Box d={at(0.6)} size={32}>Display を実装した型</Box>
        <Arrow d={at(0.63)} />
        <Box d={at(0.66)} size={32}>標準ライブラリが ToString も実装</Box>
      </Row>
    </Center>
  );
};

const L2031 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.L2031} steps={[{ lines: [4], at: at(0.04) }, { lines: [8], at: at(0.25) }]} fontSize={24} width={1100} />
          <CodePanel snippet={K.STATUS} highlight={[8]} at={at(0.45)} fontSize={24} width={1100} />
        </Col>
        <Terminal title="手元の出力（一部）" lines={ends("status")} at={at(0.55)} perLine={at(0.04)} fontSize={28} width={520} hot={/^20$/} />
      </Row>
    </Center>
  );
};

const Style = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.04)} size={38} style={mono0}>map(|i| i.to_string())</Box>
        <Title d={at(0.1)} size={48}>＝</Title>
        <Box d={at(0.16)} size={38} style={mono0}>map(ToString::to_string)</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.3)} size={44}>同じコードにコンパイルされる</Title>
      <Gap h={30} />
      <Box d={at(0.6)} hot size={44}>読みやすい方でいい</Box>
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="クロージャを返す" sub="-> impl Fn(i32) -> i32" />;

const RetFn = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.RETFN} steps={[{ lines: [1], at: at(0.04) }, { lines: [2], at: at(0.2) }]} fontSize={22} width={760} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("retfn", [2, 8, 12, 17, 20]), 60)} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={980} hot={/E0308|impl Fn|type-erased/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.6)} ok={false} size={32}><Code>-&gt; fn(i32) -&gt; i32</Code></Ok>
        <Arrow d={at(0.65)} />
        <Ok d={at(0.7)} ok size={32}><Code>-&gt; impl Fn(i32) -&gt; i32</Code></Ok>
      </Row>
    </Center>
  );
};

const L2032 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2032} highlight={[1]} at={at(0.04)} fontSize={40} width={1300} />
      <Gap h={30} />
      <Row gap={30}>
        <CodePanel snippet={K.RET} highlight={[6, 7]} at={at(0.4)} fontSize={30} width={760} />
        <Terminal title="手元の出力（一部）" lines={ends("ret")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={560} hot={/^6$/} />
      </Row>
    </Center>
  );
};

const L2033 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.L2033V} highlight={[2]} at={at(0.04)} fontSize={22} width={920} />
          <CodePanel snippet={K.L2033F} highlight={[9, 13]} at={at(0.2)} fontSize={22} width={920} />
        </Col>
        <Terminal title="手元の出力（一部）" lines={wrap(pick("l2033", [2, 14, 15, 16]), 54)} at={at(0.45)} perLine={at(0.04)} fontSize={22} width={810} hot={/E0308|opaque type|distinct|different/} />
      </Row>
    </Center>
  );
};

const Opaque = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Frame d={at(0.04)} title="impl Fn(i32) -> i32" color={C.fn}>
          <Box d={at(0.1)} size={36}>型 A（中は見えない）</Box>
        </Frame>
        <Title d={at(0.25)} size={64} color={C.red}>≠</Title>
        <Frame d={at(0.3)} title="impl Fn(i32) -> i32" color={C.fn}>
          <Box d={at(0.36)} size={36}>型 B（中は見えない）</Box>
        </Frame>
      </Row>
      <Gap h={50} />
      <Box d={at(0.55)} hot size={40}>トレイトが同じでも、型は別（不透明な型）</Box>
    </Center>
  );
};

const L2034 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2034} steps={[{ lines: [10, 11], at: at(0.04) }, { lines: [14, 15], at: at(0.25) }]} fontSize={26} width={1080} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2034[0][0], ...LOGS.l2034[0].slice(-2)]} at={at(0.5)} perLine={at(0.1)} fontSize={30} width={460} hot={/^(6|128)$/} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.6)} size={34}>5 + 1 ＝ 6</Box>
        <Box d={at(0.66)} size={34}>5 + 123 ＝ 128</Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["関数ポインタ", "f: fn(i32) -> i32", C.gold, 0.04],
    ["map に名前を渡す", "map(ToString::to_string)", C.fn, 0.2],
    ["impl Fn で返す", "-> impl Fn(i32) -> i32", C.fire, 0.4],
    ["Box<dyn Fn> でそろえる", "-> Box<dyn Fn(i32) -> i32>", C.gold, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={26}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 560 }}>
              <Title d={at(d)} size={40} color={color}>{h}</Title>
            </div>
            <Box d={at(d + 0.04)} size={34} style={mono0}>{code}</Box>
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
      <Gap h={30} />
      <Box d={at(0.08)} hot size={52}>できる</Box>
      <Gap h={40} />
      <Row gap={24}>
        <Title d={at(0.2)} size={36} color={C.dim}>渡す</Title>
        <Seq items={["fn", "Fn トレイト"]} d={at(0.22)} size={36} />
        <Title d={at(0.4)} size={36} color={C.dim}>返す</Title>
        <Seq items={["impl Fn"]} d={at(0.42)} size={36} />
      </Row>
      <Gap h={24} />
      <Row gap={24}>
        <Title d={at(0.62)} size={36} color={C.dim}>違うクロージャをまとめる</Title>
        <Seq items={["Box<dyn Fn>"]} d={at(0.66)} size={36} />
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
        The Rust Programming Language 第 20 章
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
        次回：第 20 章 マクロ
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l2028: L2028,
  calc: Calc,
  fntype: FnType,
  traits: Traits,
  gen: Gen,
  cap: Cap,
  cside: CSide,
  ch2: Ch2,
  l2029: L2029,
  l2030: L2030,
  fqs: Fqs,
  l2031: L2031,
  style: Style,
  ch3: Ch3,
  retfn: RetFn,
  l2032: L2032,
  l2033: L2033,
  opaque: Opaque,
  l2034: L2034,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
