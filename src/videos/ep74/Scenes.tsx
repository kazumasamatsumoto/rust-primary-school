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
const Pair: React.FC<{ snippet: typeof K.MIXUP; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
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
      <CodePanel snippet={K.NOSTR} highlight={[3]} at={at(0.04)} fontSize={40} width={1300} />
      <Gap h={40} />
      <Terminal title="手元の出力（一部）" lines={pick("nostr", [16, 19, 20])} at={at(0.25)} perLine={at(0.04)} fontSize={28} width={1500} hot={/E0277|size known/} />
      <Gap h={40} />
      <Title d={at(0.6)} size={60} color={C.fire}>入れただけなのに？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        型は、
        <br />
        値の形を決めるだけ？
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
        第 20 章 Advanced Types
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

const Ch1 = () => <ChapterCard no="1" title="ニュータイプ" sub="struct Meters(u32);" />;

const Mixup = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.MIXUP} steps={[{ lines: [4], at: at(0.04) }, { lines: [9], at: at(0.2) }]} fontSize={26} width={680} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("mixup", [2, 5, 6, 8]), 76)} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={1060} hot={/E0308|expected `Millimeters`/} />
      </Row>
      <Gap h={40} />
      <Ok d={at(0.65)} ok size={36}>単位の取り違えを、コンパイルで防ぐ</Ok>
    </Center>
  );
};

const Hide = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={40} color={C.dim}>使う側</Title>
          <Box d={at(0.08)} size={38}>名前を足すメソッドだけ</Box>
        </Col>
        <Arrow d={at(0.15)} />
        <Frame d={at(0.2)} title="People">
          <Box d={at(0.3)} size={36} style={mono0}>HashMap&lt;i32, String&gt;</Box>
        </Frame>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.5)} ok size={36}>ID の仕組みは中に隠れる</Ok>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="型の別名" sub="type Kilometers = i32;" />;

const Km = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.KM1} highlight={[4]} at={at(0.04)} fontSize={40} width={1200} />
      <Gap h={24} />
      <Row gap={30}>
        <CodePanel snippet={K.KM2} highlight={[10]} at={at(0.35)} fontSize={32} width={760} />
        <Terminal title="手元の出力（一部）" lines={ends("km")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={500} hot={/^x \+ y/} />
      </Row>
    </Center>
  );
};

const Same = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={40} color={C.dim}>型の別名</Title>
          <Box d={at(0.08)} size={38} style={mono0}>Kilometers ＝ i32</Box>
          <Ok d={at(0.14)} ok={false} size={34}>混ぜてもエラーにならない</Ok>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.3)} size={40} color={C.dim}>ニュータイプ</Title>
          <Box d={at(0.34)} hot size={38} style={mono0}>Meters ≠ u32</Box>
          <Ok d={at(0.4)} ok size={34}>取り違えると E0308</Ok>
        </Col>
      </Row>
    </Center>
  );
};

const L2025 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.LONG} highlight={[74]} at={at(0.04)} fontSize={44} width={1200} />
      <Gap h={30} />
      <CodePanel snippet={K.L2025} steps={[{ lines: [3], at: at(0.3) }, { lines: [5], at: at(0.5) }]} fontSize={30} width={1500} />
    </Center>
  );
};

const L2026 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2026} steps={[{ lines: [3], at: at(0.04) }, { lines: [5, 7], at: at(0.3) }]} fontSize={32} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40} style={mono0}>Thunk</Box>
        <Title d={at(0.53)} size={38}>＝ あとで動かすコード</Title>
      </Row>
    </Center>
  );
};

const IoResult = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.WRITE} highlight={[5, 6]} at={at(0.04)} fontSize={22} width={860} />
        <Col gap={20}>
          <CodePanel snippet={K.RALIAS} highlight={[4]} at={at(0.3)} fontSize={22} width={860} />
          <CodePanel snippet={K.WRITE2} highlight={[9, 10]} at={at(0.55)} fontSize={22} width={860} />
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="never 型" sub="fn bar() -> !" />;

const Bar = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BAR} highlight={[2]} at={at(0.04)} fontSize={56} width={1000} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.25)} size={44} style={mono0}>!</Box>
        <Title d={at(0.28)} size={40}>＝ 値が 1 つもない型</Title>
      </Row>
      <Gap h={30} />
      <Box d={at(0.55)} hot size={40}>決して戻ってこない</Box>
    </Center>
  );
};

const Arms = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.ARMS} steps={[{ lines: [5], at: at(0.04) }, { lines: [6], at: at(0.2) }]} fontSize={28} width={720} />
        <Terminal title="手元の出力（一部）" lines={pick("arms", [2, 7, 8, 9, 10])} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={1000} hot={/E0308|expected integer/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} size={36} style={mono0}>{"{integer}"}</Box>
        <Title d={at(0.62)} size={36}>と</Title>
        <Box d={at(0.64)} size={36} style={mono0}>&amp;str</Box>
        <Ok d={at(0.7)} ok={false} size={32}>そろわない</Ok>
      </Row>
    </Center>
  );
};

const L2027 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.L2027} highlight={[28]} at={at(0.04)} fontSize={26} width={760} />
          <CodePanel snippet={K.SKIP} highlight={[2, 5]} at={at(0.25)} fontSize={22} width={760} />
        </Col>
        <Terminal title="手元の出力（一部）" lines={[LOGS.skip[0][0], ...LOGS.skip[0].slice(-2)]} at={at(0.5)} perLine={at(0.08)} fontSize={30} width={620} hot={/You guessed/} />
      </Row>
    </Center>
  );
};

const Coerce = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={100}>
        <Col gap={20} center>
          <Kw v="Ok(num) => num" d={at(0.04)} size={40} />
          <Box d={at(0.08)} size={40} style={mono0}>u32</Box>
        </Col>
        <Col gap={20} center>
          <Kw v="Err(_) => continue" d={at(0.15)} size={40} />
          <Box d={at(0.19)} size={40} style={mono0}>!</Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Title d={at(0.35)} size={40}>! は、どんな型にもなれる</Title>
      <Arrow d={at(0.55)} down />
      <Box d={at(0.6)} hot size={44} style={mono0}>guess: u32</Box>
    </Center>
  );
};

const Unwrap = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.UNWRAP} steps={[{ lines: [12], at: at(0.04) }, { lines: [13], at: at(0.3) }]} fontSize={30} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.2)} size={36} style={mono0}>val: T</Box>
        <Box d={at(0.35)} size={36} style={mono0}>panic!: !</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={36} style={mono0}>match 全体: T</Box>
      </Row>
    </Center>
  );
};

const Loop = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.LOOP} highlight={[5, 6, 7]} at={at(0.04)} fontSize={32} width={1000} />
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.3)} ok size={32}>終わらない loop の型は !</Ok>
        <Ok d={at(0.55)} ok={false} size={32}>break を入れたら ! ではない</Ok>
      </Row>
      <Gap h={16} />
      <Title d={at(0.6)} size={28} color={C.dim}>（止まらないので、手元では動かしていない）</Title>
    </Center>
  );
};

/* ---------- 4 ---------- */

const Ch4 = () => <ChapterCard no="4" title="大きさが決まらない型" sub="str・dyn Trait" />;

const NoStr = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.NOSTR} highlight={[3, 4]} at={at(0.04)} fontSize={36} width={1200} />
      <Gap h={24} />
      <Terminal title="手元の出力（一部）" lines={pick("nostr", [16, 19, 20, 22])} at={at(0.2)} perLine={at(0.04)} fontSize={24} width={1500} hot={/E0277|Sized/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.5)} size={36}>s1 は 12 バイト</Box>
        <Box d={at(0.55)} size={36}>s2 は 15 バイト</Box>
        <Ok d={at(0.65)} ok={false} size={32}>同じ大きさにできない</Ok>
      </Row>
    </Center>
  );
};

const Slice = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.SIZE} highlight={[4]} at={at(0.04)} fontSize={28} width={820} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.size[0][0], ...LOGS.size[0].slice(-3)]} at={at(0.2)} perLine={at(0.06)} fontSize={30} width={560} hot={/^&str/} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Kw v="&str" d={at(0.45)} size={44} color={C.fn} />
        <Title d={at(0.47)} size={40}>＝</Title>
        <Box d={at(0.5)} size={36}>場所（8）</Box>
        <Title d={at(0.53)} size={40}>＋</Title>
        <Box d={at(0.56)} size={36}>長さ（8）</Box>
        <Arrow d={at(0.62)} />
        <Box d={at(0.66)} hot size={36}>いつも 16</Box>
      </Row>
    </Center>
  );
};

const Pointer = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={48}>大きさが決まらない型は、ポインタの向こうへ</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.2)} size={40} style={mono0}>&amp;str</Box>
        <Box d={at(0.25)} size={40} style={mono0}>Box&lt;str&gt;</Box>
        <Box d={at(0.3)} size={40} style={mono0}>Rc&lt;str&gt;</Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.5)} hot size={40} style={mono0}>&amp;dyn Trait</Box>
        <Box d={at(0.55)} hot size={40} style={mono0}>Box&lt;dyn Trait&gt;</Box>
      </Row>
    </Center>
  );
};

/* ---------- 5 ---------- */

const Ch5 = () => <ChapterCard no="5" title="Sized トレイト" sub="T: ?Sized" />;

const Implicit = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <CodePanel snippet={K.GEN12} highlight={[1]} at={at(0.06)} fontSize={34} width={720} />
        </Col>
        <Arrow d={at(0.3)} />
        <Col gap={16} center>
          <CodePanel snippet={K.GEN13} highlight={[1]} at={at(0.4)} fontSize={34} width={760} />
        </Col>
      </Row>
      <Gap h={50} />
      <Box d={at(0.6)} hot size={40}>書かなくても Sized が付いている</Box>
    </Center>
  );
};

const SizedScene = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.SIZED} steps={[{ lines: [1], at: at(0.04) }, { lines: [6], at: at(0.2) }]} fontSize={26} width={700} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("sized", [2, 11, 14, 15]), 58)} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={1000} hot={/E0277|implicit `Sized`/} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.6)} size={36} style={mono0}>T = str</Box>
        <Arrow d={at(0.63)} />
        <Ok d={at(0.66)} ok={false} size={34}>Sized ではない</Ok>
      </Row>
    </Center>
  );
};

const Maybe = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.GEN14} highlight={[1]} at={at(0.04)} fontSize={28} width={820} />
          <CodePanel snippet={K.MAYBE} highlight={[1, 2]} at={at(0.3)} fontSize={24} width={820} />
        </Col>
        <Col gap={30} center>
          <Box d={at(0.2)} hot size={34}>?Sized ＝ Sized でなくてもいい</Box>
          <Terminal title="手元の出力（一部）" lines={ends("maybe")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={560} hot={/^12$/} />
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["ニュータイプ", "struct Meters(u32);", C.gold, 0.04],
    ["型の別名", "type Kilometers = i32;", C.fn, 0.15],
    ["never 型", "fn bar() -> !", C.fire, 0.3],
    ["大きさが決まらない型", "str・dyn Trait", C.gold, 0.45],
    ["Sized", "fn generic<T: ?Sized>(t: &T)", C.fn, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={22}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 460 }}>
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
      <Box d={at(0.08)} hot size={48}>形を決めるだけではない</Box>
      <Gap h={40} />
      <Seq items={["取り違えを防ぐ", "短く名付ける"]} d={at(0.25)} size={36} />
      <Gap h={24} />
      <Seq items={["戻らないことを表す", "大きさまで表す"]} d={at(0.5)} size={36} />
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
        次回：第 20 章 高度な関数とクロージャ
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  mixup: Mixup,
  hide: Hide,
  ch2: Ch2,
  km: Km,
  same: Same,
  l2025: L2025,
  l2026: L2026,
  ioresult: IoResult,
  ch3: Ch3,
  bar: Bar,
  arms: Arms,
  l2027: L2027,
  coerce: Coerce,
  unwrap: Unwrap,
  loop: Loop,
  ch4: Ch4,
  nostr: NoStr,
  slice: Slice,
  pointer: Pointer,
  ch5: Ch5,
  implicit: Implicit,
  sized: SizedScene,
  maybe: Maybe,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
