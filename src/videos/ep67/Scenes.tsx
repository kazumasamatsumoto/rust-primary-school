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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.05)} size={48} style={mono0}>Button</Box>
        <Box d={at(0.12)} size={48} style={mono0}>SelectBox</Box>
        <Box d={at(0.19)} size={48} style={mono0}>Image</Box>
      </Row>
      <Arrow d={at(0.3)} down />
      <Title d={at(0.35)} size={64}>順に描きたい</Title>
      <Gap h={50} />
      <Ok d={at(0.65)} ok={false} size={44}>
        <Code>Vec</Code> に入るのは、1 つの型だけ
      </Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        違う型の値を、
        <br />
        1 つの <span style={{ ...mono0, color: C.gold }}>Vec</span> に並べて、
        <br />
        <span style={{ color: C.fire }}>同じように扱える？</span>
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
        第 18 章 Using Trait Objects to Abstract over Shared Behavior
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

const EnumLimit = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>第 8 章（Listing 8-9）</Label>
      <Gap h={20} />
      <Frame d={at(0.08)} title="enum SpreadsheetCell">
        <Row gap={24}>
          <Box d={at(0.2)} size={40} style={mono0}>Int(i32)</Box>
          <Box d={at(0.26)} size={40} style={mono0}>Float(f64)</Box>
          <Box d={at(0.32)} size={40} style={mono0}>Text(String)</Box>
        </Row>
      </Frame>
      <Gap h={50} />
      <Ok d={at(0.7)} ok size={42}>コンパイルのときに、型が全部分かっているなら</Ok>
    </Center>
  );
};

const Gui = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Frame d={at(0.02)} title="gui（ライブラリ）">
          <Col gap={20} center>
            <Box d={at(0.1)} size={40} style={mono0}>Button</Box>
            <Box d={at(0.15)} size={40} style={mono0}>TextField</Box>
          </Col>
        </Frame>
        <Frame d={at(0.3)} title="使う人" color={C.fn}>
          <Col gap={20} center>
            <Box d={at(0.4)} hot size={40} style={mono0}>Image</Box>
            <Box d={at(0.46)} hot size={40} style={mono0}>SelectBox</Box>
          </Col>
        </Frame>
      </Row>
      <Gap h={40} />
      <Label d={at(0.7)}>ライブラリを書くときには、全部の型は分からない</Label>
    </Center>
  );
};

const Inherit = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>継承のある言語なら</Label>
      <Gap h={20} />
      <Box d={at(0.06)} size={44} style={mono0}>class Component {"{"} draw {"}"}</Box>
      <Arrow d={at(0.15)} down />
      <Row gap={24}>
        {["Button", "Image", "SelectBox"].map((t, i) => (
          <Box key={t} d={at(0.2 + i * 0.05)} size={40} style={mono0}>{t}</Box>
        ))}
      </Row>
      <Gap h={50} />
      <Ok d={at(0.6)} ok={false} size={42}>Rust には継承が無い → 別の形がいる</Ok>
    </Center>
  );
};

/* ---------- 1. トレイトオブジェクト ---------- */

const Ch1 = () => <ChapterCard no="1" title="トレイトオブジェクト" sub="Box<dyn Draw>" />;

const L1803 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1803} steps={[{ lines: [1], at: at(0.05) }, { lines: [2], at: at(0.45) }]} fontSize={52} width={1100} />
    </Center>
  );
};

const WhatIs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={48}>トレイトオブジェクト</Box>
        <Arrow d={at(0.1)} />
        <Col gap={20}>
          <Box d={at(0.15)} size={38}>トレイトを実装した型の値</Box>
          <Box d={at(0.22)} size={38}>メソッドを実行時に探す表</Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Row gap={20}>
        <Box d={at(0.55)} size={48} style={mono0}>Box</Box>
        <Title d={at(0.58)} size={44} color={C.fire}>+</Title>
        <Box d={at(0.62)} size={48} style={mono0}>dyn</Box>
        <Title d={at(0.65)} size={44} color={C.fire}>+</Title>
        <Box d={at(0.69)} size={48} style={mono0}>Draw</Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.75)}>ポインタ（参照や Box）・dyn・トレイト名</Label>
    </Center>
  );
};

const L1804 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1804} steps={[{ lines: [6], at: at(0.05) }, { lines: [7], at: at(0.3) }]} fontSize={48} width={1300} />
      <Gap h={40} />
      <Label d={at(0.65)}>Draw を実装した型なら、何でも入る</Label>
    </Center>
  );
};

const L1805 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1805} steps={[{ lines: [12], at: at(0.05) }, { lines: [13], at: at(0.4) }]} fontSize={42} width={1300} />
    </Center>
  );
};

/* ---------- 2. ジェネリクスとの違い ---------- */

const Ch2 = () => <ChapterCard no="2" title="ジェネリクスとの違い" sub="Screen<T: Draw>" />;

const L1806 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1806} steps={[{ lines: [6], at: at(0.05) }, { lines: [7], at: at(0.5) }]} fontSize={26} width={1200} maxLines={14} />
    </Center>
  );
};

const GenMix = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.GENMIX} steps={[{ lines: [20], at: at(0.1) }, { lines: [25], at: at(0.5) }]} fontSize={24} width={1300} maxLines={18} />
    </Center>
  );
};

const E0308 = () => (
  <T k="generic" title="手元の出力（本文にはない）" size={30} hot={/E0308|expected/} />
);

const Homog = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={24} center>
          <Title d={at(0.02)} size={48} color={C.gold}>ジェネリクス</Title>
          <Box d={at(0.1)} size={36}>同じ型だけ</Box>
          <Box d={at(0.18)} size={36}>型ごとのコードになる</Box>
        </Col>
        <Col gap={24} center>
          <Title d={at(0.6)} size={48} color={C.fire}>トレイトオブジェクト</Title>
          <Box d={at(0.68)} hot size={36}>違う型を混ぜられる</Box>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 3. 実装して使う ---------- */

const Ch3 = () => <ChapterCard no="3" title="実装して使う" sub="Button / SelectBox" />;

const Impls = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L1807} highlight={[24]} at={at(0.05)} fontSize={26} width={820} maxLines={11} />
        <CodePanel snippet={K.L1808} highlight={[10]} at={at(0.4)} fontSize={26} width={820} maxLines={13} />
      </Row>
    </Center>
  );
};

const L1809 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1809} steps={[{ lines: [21], at: at(0.02) }, { lines: [30], at: at(0.35) }, { lines: [38], at: at(0.7) }]} fontSize={28} width={1300} maxLines={14} />
    </Center>
  );
};

const RunOut = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 18-9 をそのまま・一部）" lines={pick("run", [0, 1, 2, 15, 16, 17])} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} hot={/warning|Running/} />
      <Gap h={30} />
      <Label d={at(0.5)}>Running のあと、何も出ない（draw の中身が空）</Label>
    </Center>
  );
};

const DrawPrint = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.DRAWSB} highlight={[11]} at={at(0.05)} fontSize={28} width={1500} />
      <Gap h={30} />
      <CodePanel snippet={K.DRAWBTN} highlight={[25]} at={at(0.3)} fontSize={28} width={1500} />
    </Center>
  );
};

const DrawRun = () => <T k="draw" title="手元の出力（本文にはない）" size={34} hot={/^(SelectBox|Button)/} per={0.06} />;

const Duck = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>鳴き方がアヒルなら、アヒル</Title>
      <Gap h={20} />
      <Label d={at(0.15)}>ダックタイピング（duck typing）に似ている</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.55)} size={44} style={{ opacity: 0.6, textDecoration: "line-through" }}>型を調べる</Box>
        <Arrow d={at(0.62)} />
        <Box d={at(0.68)} hot size={44}><Code>draw</Code> を呼ぶだけ</Box>
      </Row>
    </Center>
  );
};

const L1810 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1810} highlight={[5]} at={at(0.3)} fontSize={40} width={1300} />
    </Center>
  );
};

const E0277 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="cargo run（Listing 18-10・一部）" lines={pick("string", [0, 2, 3, 5, 6, 8, 13])} at={at(0.04)} perLine={at(0.05)} fontSize={28} width={1700} hot={/E0277|not implemented/} />
    </Center>
  );
};

/* ---------- 4. 動的ディスパッチ ---------- */

const Ch4 = () => <ChapterCard no="4" title="動的ディスパッチ" sub="dynamic dispatch" />;

const Static = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>ジェネリクス</Label>
      <Gap h={20} />
      <Row gap={24}>
        <Box d={at(0.08)} size={42} style={mono0}>Screen&lt;Button&gt;</Box>
        <Box d={at(0.14)} size={42} style={mono0}>Screen&lt;TextField&gt;</Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.25)}>型ごとにコードが作られる（単相化）</Label>
      <Gap h={50} />
      <Box d={at(0.6)} hot size={46}>静的ディスパッチ：コンパイル時に分かる</Box>
    </Center>
  );
};

const Dynamic = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={46}>動的ディスパッチ：実行時に探す</Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.2)} size={40} style={mono0}>Box&lt;dyn Draw&gt;</Box>
        <Arrow d={at(0.25)} />
        <Box d={at(0.3)} size={40}>中のポインタで表を引く</Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={40} style={mono0}>draw</Box>
      </Row>
      <Gap h={50} />
      <Col gap={20}>
        <Ok d={at(0.6)} ok={false} size={36}>探す手間（実行時のコスト）</Ok>
        <Ok d={at(0.72)} ok={false} size={36}>インライン化できない</Ok>
      </Col>
    </Center>
  );
};

const Tradeoff = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.05)} size={46}>少し遅くなる</Box>
        <Title d={at(0.15)} size={60} color={C.fire}>⇄</Title>
        <Box d={at(0.25)} hot size={46}>柔軟になる</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.55)}>どちらを選ぶかは、トレードオフ</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Box<dyn Draw>", "違う型を 1 つの Vec に", 0.02],
    ["E0277", "実装していない型は止まる", 0.3],
    ["dyn", "メソッドは実行時に探す", 0.6],
  ];
  return (
    <Center>
      <Col gap={30}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={46}>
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
        答え：できる
      </Title>
      <Gap h={40} />
      <Box d={at(0.2)} hot size={52} style={mono0}>Vec&lt;Box&lt;dyn Draw&gt;&gt;</Box>
      <Gap h={40} />
      <Label d={at(0.65)}>代わりに、メソッドは実行時に探す（動的ディスパッチ）</Label>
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
        The Rust Programming Language 第 18 章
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
        次回：第 18 章 ステートパターン ― 下書きから公開まで
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  enumlimit: EnumLimit,
  gui: Gui,
  inherit: Inherit,
  ch1: Ch1,
  l1803: L1803,
  whatis: WhatIs,
  l1804: L1804,
  l1805: L1805,
  ch2: Ch2,
  l1806: L1806,
  genmix: GenMix,
  e0308: E0308,
  homog: Homog,
  ch3: Ch3,
  impls: Impls,
  l1809: L1809,
  runout: RunOut,
  drawprint: DrawPrint,
  drawrun: DrawRun,
  duck: Duck,
  l1810: L1810,
  e0277: E0277,
  ch4: Ch4,
  static: Static,
  dynamic: Dynamic,
  tradeoff: Tradeoff,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
