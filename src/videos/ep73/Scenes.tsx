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
const Pair: React.FC<{ snippet: typeof K.L2013; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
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
      <Kw v={"Animal::baby_name()"} d={at(0.04)} size={64} />
      <Gap h={40} />
      <Terminal title="手元の出力（一部）" lines={wrap(pick("l2021", [2]), 70)} at={at(0.25)} perLine={at(0.03)} fontSize={30} width={1500} hot={/E0790/} />
      <Gap h={50} />
      <Title d={at(0.6)} size={60} color={C.fire}>呼んだだけなのに？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        <span style={{ ...mono0, color: C.fire }}>trait</span> は、
        <br />
        メソッドを並べるだけ？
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
        第 20 章 Advanced Traits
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

const Ch1 = () => <ChapterCard no="1" title="関連型" sub="type Item;" />;

const L2013 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2013} steps={[{ lines: [2], at: at(0.04) }, { lines: [4], at: at(0.45) }]} fontSize={44} width={1200} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.25)} size={40} style={mono0}>Item</Box>
        <Title d={at(0.28)} size={40}>＝ 型の置き場所</Title>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40}>中身は実装する側が決める</Box>
      </Row>
    </Center>
  );
};

const Counter = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.COUNTER} steps={[{ lines: [13], at: at(0.04) }, { lines: [15], at: at(0.5) }]} fontSize={44} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40} style={mono0}>Self::Item</Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} hot size={40} style={mono0}>u32</Box>
      </Row>
    </Center>
  );
};

const L2014 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2014} highlight={[1, 2]} at={at(0.04)} fontSize={48} width={1200} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={38} style={mono0}>impl Iterator&lt;u32&gt; for Counter</Box>
        <Box d={at(0.55)} size={38} style={mono0}>impl Iterator&lt;String&gt; for Counter</Box>
      </Row>
      <Gap h={30} />
      <Ok d={at(0.7)} ok={false} size={36}>1 つの型に、何回でも実装できる</Ok>
    </Center>
  );
};

const Ambig = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.AMBIG} steps={[{ lines: [9, 16], at: at(0.04) }, { lines: [25], at: at(0.25) }]} fontSize={22} width={760} maxLines={18} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("ambig", [2, 5, 6, 8, 11, 14]), 52)} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={960} hot={/E0283|type must be known/} />
      </Row>
    </Center>
  );
};

const OnlyOne = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={40} color={C.dim}>ジェネリクス</Title>
          <Box d={at(0.08)} size={38} style={mono0}>Iterator&lt;T&gt;</Box>
          <Ok d={at(0.14)} ok={false} size={34}>実装がいくつも → 型を書く</Ok>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.3)} size={40} color={C.dim}>関連型</Title>
          <Box d={at(0.34)} hot size={38} style={mono0}>type Item = u32;</Box>
          <Ok d={at(0.4)} ok size={34}>実装は 1 つ → 書かなくていい</Ok>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="既定の型と演算子" sub="Add<Rhs=Self>" />;

const L2015 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2015} steps={[{ lines: [9], at: at(0.04) }, { lines: [10], at: at(0.2) }, { lines: [22], at: at(0.4) }]} fontSize={24} width={900} maxLines={16} />
        <Col gap={20}>
          <CodePanel snippet={K.ADDOUT} highlight={[21]} at={at(0.5)} fontSize={24} width={800} />
          <Terminal title="手元の出力（一部）" lines={[LOGS.addout[0][0], ...LOGS.addout[0].slice(-1)]} at={at(0.6)} perLine={at(0.04)} fontSize={26} width={800} hot={/^Point/} />
        </Col>
      </Row>
    </Center>
  );
};

const AddDef = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.ADDDEF} steps={[{ lines: [131], at: at(0.04) }, { lines: [134], at: at(0.45) }]} fontSize={44} width={1200} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.25)} size={40} style={mono0}>Rhs</Box>
        <Title d={at(0.28)} size={36}>＝ 右側（right-hand side）</Title>
        <Box d={at(0.5)} hot size={40}>書かなければ Self</Box>
      </Row>
    </Center>
  );
};

const L2016 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2016} steps={[{ lines: [6], at: at(0.04) }, { lines: [10], at: at(0.3) }]} fontSize={26} width={950} />
        <Col gap={20}>
          <CodePanel snippet={K.MMOUT} highlight={[15]} at={at(0.5)} fontSize={24} width={760} />
          <Terminal title="手元の出力（一部）" lines={[LOGS.mmout[0][0], ...LOGS.mmout[0].slice(-1)]} at={at(0.6)} perLine={at(0.04)} fontSize={26} width={760} hot={/mm$/} />
        </Col>
      </Row>
    </Center>
  );
};

const Reverse = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.REVERSE} highlight={[15]} at={at(0.04)} fontSize={24} width={880} />
        <Col gap={20}>
          <Ok d={at(0.6)} ok size={30}>Millimeters + Meters</Ok>
          <Ok d={at(0.65)} ok={false} size={30}>Meters + Millimeters</Ok>
        </Col>
      </Row>
      <Gap h={24} />
      <Terminal title="手元の出力（一部）" lines={pick("reverse", [2, 5, 6, 7, 8, 10])} at={at(0.25)} perLine={at(0.04)} fontSize={22} width={1300} hot={/E0369|might be missing/} />
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="同じ名前を呼び分ける" sub="<Type as Trait>" />;

const L2017 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2017} steps={[{ lines: [12, 13], at: at(0.04) }, { lines: [18, 19], at: at(0.15) }, { lines: [24, 25], at: at(0.28) }]} fontSize={22} width={880} maxLines={17} />
        <Col gap={20}>
          <CodePanel snippet={K.L2018} highlight={[32]} at={at(0.45)} fontSize={26} width={720} />
          <Terminal title="手元の出力（一部）" lines={[LOGS.l2018[0][0], ...LOGS.l2018[0].slice(-1)]} at={at(0.6)} perLine={at(0.04)} fontSize={26} width={720} hot={/waving/} />
        </Col>
      </Row>
    </Center>
  );
};

const L2019 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L2019} steps={[{ lines: [32], at: at(0.04) }, { lines: [33], at: at(0.2) }, { lines: [34], at: at(0.36) }]} fontSize={30} width={800} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2019[0][0], ...LOGS.l2019[0].slice(-3)]} at={at(0.3)} perLine={at(0.08)} fontSize={28} width={760} hot={/captain|^Up!|waving/} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.6)} size={34} style={mono0}>Pilot::fly(&amp;person)</Box>
        <Title d={at(0.62)} size={34}>トレイトの名前を前に</Title>
      </Row>
    </Center>
  );
};

const L2020 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.L2020} steps={[{ lines: [8, 9], at: at(0.04) }, { lines: [14, 15], at: at(0.2) }, { lines: [20], at: at(0.4) }]} fontSize={24} width={1000} maxLines={15} />
        <Col gap={20}>
          <Terminal title="手元の出力（一部）" lines={[LOGS.l2020[0][0], ...LOGS.l2020[0].slice(-1)]} at={at(0.5)} perLine={at(0.04)} fontSize={26} width={620} hot={/Spot/} />
          <Ok d={at(0.65)} ok={false} size={32}>ほしいのは puppy</Ok>
        </Col>
      </Row>
    </Center>
  );
};

const L2021 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2021} highlight={[21]} at={at(0.04)} fontSize={28} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 20-21・一部）" lines={wrap(pick("l2021", [2, 8, 9]), 86)} at={at(0.25)} perLine={at(0.04)} fontSize={22} width={1500} hot={/E0790|cannot call associated/} />
      <Gap h={24} />
      <Row gap={20}>
        <Box d={at(0.6)} size={34} style={mono0}>self がない</Box>
        <Arrow d={at(0.63)} />
        <Box d={at(0.66)} hot size={34}>どの型の実装？</Box>
      </Row>
    </Center>
  );
};

const L2022 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2022} highlight={[21]} at={at(0.04)} fontSize={28} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 20-22・一部）" lines={[LOGS.l2022[0][0], ...LOGS.l2022[0].slice(-1)]} at={at(0.25)} perLine={at(0.04)} fontSize={28} width={1500} hot={/puppy/} />
      <Gap h={24} />
      <CodePanel snippet={K.FQS} highlight={[332]} at={at(0.55)} fontSize={30} width={1500} />
    </Center>
  );
};

/* ---------- 4 ---------- */

const Ch4 = () => <ChapterCard no="4" title="スーパートレイト" sub="trait A: B" />;

const L2023 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={40}>
        <CodePanel snippet={K.L2023} steps={[{ lines: [4], at: at(0.04) }, { lines: [6], at: at(0.55) }]} fontSize={24} width={1000} maxLines={13} />
        <Col gap={20} center>
          <Box d={at(0.3)} size={36} style={mono0}>fmt::Display</Box>
          <Title d={at(0.33)} size={32}>を実装した型だけ</Title>
          <Arrow d={at(0.5)} down />
          <Box d={at(0.55)} hot size={36} style={mono0}>self.to_string()</Box>
        </Col>
      </Row>
    </Center>
  );
};

const NoDisplay = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.NODISPLAY} highlight={[21]} at={at(0.04)} fontSize={30} width={640} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("nodisplay", [2, 5, 6, 8, 16, 17]), 56)} at={at(0.25)} perLine={at(0.04)} fontSize={22} width={1000} hot={/E0277|required by this bound/} />
      </Row>
    </Center>
  );
};

const Display = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.DISPLAY} highlight={[23, 25]} at={at(0.04)} fontSize={26} width={980} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.display[0][0], ...LOGS.display[0].slice(-5)]} at={at(0.35)} perLine={at(0.05)} fontSize={30} width={520} hot={/\(1, 3\)/} />
      </Row>
    </Center>
  );
};

/* ---------- 5 ---------- */

const Ch5 = () => <ChapterCard no="5" title="ニュータイプ" sub="struct Wrapper(Vec<String>);" />;

const Orphan = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.ORPHAN} highlight={[3]} at={at(0.04)} fontSize={22} width={1000} />
        <Col gap={16} center>
          <Box d={at(0.6)} size={30} style={mono0}>Display（std）</Box>
          <Box d={at(0.64)} size={30} style={mono0}>Vec（std）</Box>
          <Ok d={at(0.7)} ok={false} size={30}>どちらも自分のでない</Ok>
        </Col>
      </Row>
      <Gap h={20} />
      <Terminal title="手元の出力（一部）" lines={wrap(pick("orphan", [2, 5, 8, 12]), 86)} at={at(0.25)} perLine={at(0.04)} fontSize={22} width={1500} hot={/E0117|not defined in the current crate/} />
    </Center>
  );
};

const L2024 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.L2024} steps={[{ lines: [3], at: at(0.04) }, { lines: [5, 7], at: at(0.3) }]} fontSize={24} width={1050} maxLines={14} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2024[0][0], ...LOGS.l2024[0].slice(-1)]} at={at(0.55)} perLine={at(0.04)} fontSize={28} width={520} hot={/^w =/} />
      </Row>
    </Center>
  );
};

const Deref = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} hot size={40} style={mono0}>Wrapper</Box>
        <Arrow d={at(0.07)} />
        <Box d={at(0.1)} size={40} style={mono0}>Vec&lt;String&gt;</Box>
      </Row>
      <Gap h={40} />
      <Col gap={20}>
        <Ok d={at(0.15)} ok={false} size={36}>Vec のメソッドは、そのままでは使えない</Ok>
        <Ok d={at(0.35)} ok size={36}>全部ほしい → Deref を実装する</Ok>
        <Ok d={at(0.6)} ok size={36}>実行時のコストはかからない</Ok>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["関連型", "type Item;", C.gold, 0.04],
    ["既定の型", "Add<Rhs=Self>", C.fn, 0.15],
    ["完全修飾構文", "<Dog as Animal>::baby_name()", C.fire, 0.3],
    ["スーパートレイト", "trait OutlinePrint: fmt::Display", C.gold, 0.45],
    ["ニュータイプ", "struct Wrapper(Vec<String>);", C.fn, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={22}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 360 }}>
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
      <Box d={at(0.08)} hot size={48}>並べるだけではない</Box>
      <Gap h={40} />
      <Seq items={["型を持たせる", "既定を決める", "呼び分ける"]} d={at(0.25)} size={36} />
      <Gap h={24} />
      <Seq items={["他のトレイトを求める", "包んで付ける"]} d={at(0.5)} size={36} />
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
        次回：第 20 章 高度な型
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l2013: L2013,
  counter: Counter,
  l2014: L2014,
  ambig: Ambig,
  onlyone: OnlyOne,
  ch2: Ch2,
  l2015: L2015,
  adddef: AddDef,
  l2016: L2016,
  reverse: Reverse,
  ch3: Ch3,
  l2017: L2017,
  l2019: L2019,
  l2020: L2020,
  l2021: L2021,
  l2022: L2022,
  ch4: Ch4,
  l2023: L2023,
  nodisplay: NoDisplay,
  display: Display,
  ch5: Ch5,
  orphan: Orphan,
  l2024: L2024,
  deref: Deref,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
