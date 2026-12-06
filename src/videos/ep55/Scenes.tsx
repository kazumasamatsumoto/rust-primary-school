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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={46}>使い終わった値</Box>
        <Arrow d={at(0.08)} />
        <Ok d={at(0.12)} ok size={46}>自動で片付く</Ok>
      </Row>
      <Gap h={70} />
      <Title d={at(0.6)} size={64}>
        でも <span style={{ color: C.red }}>片付かない</span> ことがある
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={88}>
        Rust でも、メモリが
        <br />
        <span style={{ color: C.fire }}>片付かない</span>ことはある？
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
        第 15 章 Reference Cycles Can Leak Memory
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

/* ---------- 1. 参照の循環を作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="参照の循環を作る" sub="reference cycle" />;

const Leak = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={46}>メモリリーク</Box>
        <Title d={at(0.06)} size={46}>＝ 片付けられずに残るメモリ</Title>
      </Row>
      <Gap h={70} />
      <Ok d={at(0.4)} ok size={42}>Rust が約束する：メモリ安全</Ok>
      <Gap h={26} />
      <Ok d={at(0.6)} ok={false} size={42}>約束しない：リークを完全に防ぐこと</Ok>
    </Center>
  );
};

const L1525 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1525} steps={[{ lines: [8], at: at(0.02) }, { lines: [8], at: at(0.35) }, { lines: [12, 13, 14, 15, 16, 17], at: at(0.62) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const L1526A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1526} steps={[{ lines: [22], at: at(0.02) }, { lines: [27], at: at(0.25) }, { lines: [29], at: at(0.55) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const L1526B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1526} steps={[{ lines: [33], at: at(0.02) }, { lines: [34], at: at(0.3) }, { lines: [37, 38], at: at(0.7) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const CycleRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 15-26・一部）" lines={only(L("cycle"), /^\$|Compiling|Finished|Running|^[ab] /)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} hot={/after changing/} />
    </Center>
  );
};

const Figure = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col center gap={16}>
          <Tag v="a" d={at(0.02)} />
          <Arrow d={at(0.05)} down />
          <Cell v="5" d={at(0.08)} hot />
        </Col>
        <Col center gap={0}>
          <div style={{ height: 120 }} />
          <Diag d={at(0.3)} ch="→" />
          <Diag d={at(0.55)} ch="←" />
        </Col>
        <Col center gap={16}>
          <Tag v="b" d={at(0.12)} />
          <Arrow d={at(0.15)} down />
          <Cell v="10" d={at(0.18)} hot />
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.65)} size={56}>
        指し合って <span style={{ color: C.fire }}>輪</span> になる
      </Title>
    </Center>
  );
};

const Drop = () => {
  const at = useAt();
  const rows: [string, number][] = [
    ["b", 0.05],
    ["a", 0.25],
  ];
  return (
    <Center>
      <Label d={at(0.02)}>main の終わり</Label>
      <Gap h={30} />
      <Col gap={26}>
        {rows.map(([v, d]) => (
          <Row key={v} gap={24}>
            <Box d={at(d)} size={42} style={mono0}>{v} が落ちる</Box>
            <Arrow d={at(d + 0.04)} />
            <Box d={at(d + 0.08)} hot size={42} style={mono0}>2 → 1</Box>
          </Row>
        ))}
      </Col>
      <Gap h={60} />
      <Ok d={at(0.6)} ok={false} size={46}>0 にならない ＝ どちらも片付かない</Ok>
    </Center>
  );
};

const Overflow = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.L1526} steps={[{ lines: [42], at: at(0.02) }]} fontSize={30} width={1500} maxLines={4} />
      <Gap h={30} />
      <Terminal title="手元の出力（コメントを外した・標準出力は捨てた・一部）" lines={only(L("overflow"), /^\$|Compiling|Finished|Running|overflow/)} at={at(0.3)} perLine={at(0.04)} fontSize={28} width={1500} bad={/overflow/} />
    </Center>
  );
};

const Careful = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={46}>Rust はこの循環を見つけてくれない</Ok>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={40} style={mono0}>RefCell&lt;Rc&lt;T&gt;&gt;</Box>
        <Title d={at(0.34)} size={40} color={C.dim}>のような形では</Title>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} size={40}>テスト</Box>
        <Box d={at(0.64)} size={40}>コードレビュー</Box>
        <Title d={at(0.68)} size={40}>で、自分で防ぐ</Title>
      </Row>
    </Center>
  );
};

/* ---------- 2. Weak<T> で持たずに指す ---------- */

const Ch2 = () => <ChapterCard no="2" title="Weak<T> で持たずに指す" sub="Rc::downgrade" />;

const Own = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col center gap={20}>
          <Box d={at(0.04)} hot size={44}>持つ参照</Box>
          <Tag v="Rc<T>" d={at(0.08)} />
        </Col>
        <Col center gap={20}>
          <Box d={at(0.2)} size={44}>持たない参照</Box>
          <Tag v="Weak<T>" d={at(0.24)} />
        </Col>
      </Row>
      <Gap h={70} />
      <Title d={at(0.62)} size={50}>
        片付くかを決めるのは <span style={{ color: C.gold }}>持つ参照だけ</span>
      </Title>
    </Center>
  );
};

const WeakScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>Rc::clone</Box>
        <Arrow d={at(0.05)} />
        <Box d={at(0.08)} size={42} style={mono0}>strong_count + 1</Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.15)} hot size={42} style={mono0}>Rc::downgrade</Box>
        <Arrow d={at(0.18)} />
        <Box d={at(0.21)} hot size={42} style={mono0}>weak_count + 1</Box>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.6)} ok size={42}>weak_count が 0 でなくても、片付く</Ok>
    </Center>
  );
};

const Upgrade = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>weak.upgrade()</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} hot size={44} style={mono0}>Option&lt;Rc&lt;T&gt;&gt;</Box>
      </Row>
      <Gap h={50} />
      <Col gap={24}>
        <Row gap={24}>
          <Box d={at(0.55)} size={40} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>Some</Box>
          <Title d={at(0.58)} size={40}>まだある</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.68)} size={40} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>None</Box>
          <Title d={at(0.71)} size={40}>もう片付いた</Title>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 3. 親と子のいる木 ---------- */

const Ch3 = () => <ChapterCard no="3" title="親と子のいる木" sub="parent / children" />;

const L1527 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center pb={230}>
      {f < at(0.33) ? (
        <CodePanel snippet={K.L1527S} steps={[{ lines: [7, 8], at: at(0.02) }]} fontSize={40} width={1300} />
      ) : (
        <CodePanel snippet={K.L1527} steps={[{ lines: [14, 15, 16, 17], at: at(0.35) }, { lines: [21], at: at(0.65) }]} fontSize={32} width={1400} />
      )}
    </Center>
  );
};

const Parent = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col center gap={20}>
          <Cell v="branch 5" d={at(0.02)} hot />
          <Row gap={80}>
            <Col center gap={4}>
              <Diag d={at(0.08)} ch="↓" />
              <Label d={at(0.1)}>children：持つ（Rc）</Label>
            </Col>
            <Col center gap={4}>
              <Diag d={at(0.5)} ch="↑" />
              <Label d={at(0.52)}>parent：持たない（Weak）</Label>
            </Col>
          </Row>
          <Cell v="leaf 3" d={at(0.04)} />
        </Col>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.3)} ok={false} size={38}>parent も Rc にすると、循環</Ok>
    </Center>
  );
};

const L1528S = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1528S} steps={[{ lines: [8], at: at(0.02) }, { lines: [3], at: at(0.6) }]} fontSize={40} width={1400} />
    </Center>
  );
};

const L1528 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1528} steps={[{ lines: [17], at: at(0.02) }, { lines: [23, 24, 25, 26, 27], at: at(0.35) }, { lines: [29], at: at(0.6) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const WeakRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 15-28・一部）" lines={wrap(only(L("weak"), /^\$|Compiling|Finished|Running|^leaf/), 82)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1700} hot={/leaf parent|^\s+children|\(Weak\)/} />
    </Center>
  );
};

/* ---------- 4. strong と weak を数える ---------- */

const Ch4 = () => <ChapterCard no="4" title="strong と weak を数える" sub="strong_count / weak_count" />;

const L1529 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1529} steps={[{ lines: [25, 26], at: at(0.02) }, { lines: [32], at: at(0.25) }, { lines: [34, 35, 36, 37, 38], at: at(0.5) }, { lines: [45], at: at(0.8) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Counts = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 15-29・一部）" lines={only(L("counts"), /^\$|Compiling|Finished|Running|^leaf|^branch/)} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} hot={/strong|parent/} />
    </Center>
  );
};

const Scope = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>内側のスコープの終わり</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.05)} size={42} style={mono0}>branch</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.11)} hot size={42} style={mono0}>strong 0</Box>
        <Arrow d={at(0.14)} />
        <Box d={at(0.17)} size={42}>片付く</Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40} style={mono0}>weak 1</Box>
        <Title d={at(0.34)} size={40} color={C.dim}>は関係ない</Title>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.65)} ok size={46}>メモリリークは起きない</Ok>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Rc が指し合う", "数が 0 にならず、片付かない", 0.02],
    ["Rc::downgrade", "Weak<T>（数に入らない）", 0.3],
    ["upgrade", "まだあるか確かめる（Option）", 0.62],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 460, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              {v}
            </Title>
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
      <Box d={at(0.06)} hot size={56}>
        ある。<Code>Rc&lt;T&gt;</Code> が指し合うと、片付かない
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={44}>持たない向き</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44}><Code>Weak&lt;T&gt;</Code> で防げる</Box>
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
        The Rust Programming Language 第 15 章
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
        次回：スレッドで同時に動かす
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  leak: Leak,
  l1525: L1525,
  l1526a: L1526A,
  l1526b: L1526B,
  cycle: CycleRun,
  figure: Figure,
  drop: Drop,
  overflow: Overflow,
  careful: Careful,
  ch2: Ch2,
  own: Own,
  weak: WeakScene,
  upgrade: Upgrade,
  ch3: Ch3,
  l1527: L1527,
  parent: Parent,
  l1528s: L1528S,
  l1528: L1528,
  weakrun: WeakRun,
  ch4: Ch4,
  l1529: L1529,
  counts: Counts,
  scope: Scope,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
