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
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>a</Box>
        <Box d={at(0.06)} size={44} style={mono0}>b</Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.16)} hot size={44} style={mono0}>trpl::select(a, b)</Box>
      </Row>
      <Gap h={50} />
      <Row gap={14}>
        {["a", "a", "a", "a", "b", "b", "b", "b"].map((v, i) => (
          <Chip key={i} v={v} d={at(0.4 + i * 0.03)} hot={v === "a"} />
        ))}
      </Row>
      <Gap h={50} />
      <Ok d={at(0.7)} ok={false} size={42}>交互には、まったく動かない</Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={76}>
        重い仕事をする <span style={{ ...mono0, color: C.gold }}>async</span> ブロックに、
        <br />
        ほかの <span style={mono0}>Future</span> と交代させるには、
        <br />
        <span style={{ color: C.fire }}>どうする？</span>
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
        第 17 章 Working With Any Number of Futures
      </Sticker>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={34} style={mono0}>
          rustc 1.100.1
        </Box>
        <Box d={at(0.56)} size={34} style={mono0}>
          cargo 1.100.1
        </Box>
        <Box d={at(0.62)} size={34} style={mono0}>
          trpl 0.3.0
        </Box>
        <Box d={at(0.68)} size={34}>
          手元の Mac で録った出力
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 1. await の間は、ゆずらない ---------- */

const Ch1 = () => <ChapterCard no="1" title="await の間は、ゆずらない" sub="starving" />;

const AwaitOnly = () => {
  const at = useAt();
  const parts = ["同期の処理", ".await", "同期の処理", ".await", "同期の処理"];
  return (
    <Center>
      <Row gap={14}>
        {parts.map((v, i) => (
          <Row key={i} gap={14}>
            {i > 0 && <Arrow d={at(0.04 + i * 0.06)} />}
            <Box d={at(0.04 + i * 0.06)} hot={v === ".await"} size={34} style={{ ...(v === ".await" ? mono0 : {}), padding: "16px 24px" }}>{v}</Box>
          </Row>
        ))}
      </Row>
      <Gap h={50} />
      <Box d={at(0.45)} size={42}>切り替えられるのは <Code>.await</Code> のところだけ</Box>
    </Center>
  );
};

const Starve = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={42}>重い仕事（<Code>await</Code> なし）</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={42}>ほかの <Code>Future</Code> は待つだけ</Box>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.6)} size={48} color={C.fire}>
        飢えさせる（starving）
      </Sticker>
    </Center>
  );
};

const L1714 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1714} highlight={[13]} at={at(0.2)} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={40} style={mono0}>thread::sleep</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>スレッドごと止まる</Box>
      </Row>
    </Center>
  );
};

const L1715 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1715} steps={[{ lines: [10, 11, 12], at: at(0.02) }, { lines: [13], at: at(0.35) }, { lines: [27], at: at(0.7) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Slow = () => <T k="slow" title="手元の出力（Listing 17-15）" size={31} hot={/'b'/} per={0.03} />;

const Order = () => {
  const at = useAt();
  const seq: [string, boolean][] = [
    ["a: slow ×3", true],
    ["a: .await", true],
    ["b: slow ×4", false],
    ["b: .await", false],
    ["a: finished", true],
  ];
  return (
    <Center>
      <Col gap={22} center>
        {seq.map(([v, a], i) => (
          <Row key={v} gap={20}>
            <Box d={at(0.04 + i * 0.15)} hot={a} size={40} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>{v}</Box>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const NoSleep = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元で試した出力（Listing 17-15 から a の最後の sleep を消した）" lines={L("nosleep")} at={at(0.04)} perLine={at(0.03)} fontSize={32} width={1400} hot={/'a'/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={42}><Code>b</Code> は 1 行も動かない</Ok>
    </Center>
  );
};

/* ---------- 2. sleep と yield_now で、ゆずる ---------- */

const Ch2 = () => <ChapterCard no="2" title="sleep と yield_now で、ゆずる" sub="yield_now" />;

const L1716 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1716} steps={[{ lines: [8], at: at(0.02) }, { lines: [13, 15, 17], at: at(0.3) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Sleep = () => <T k="sleep" title="手元の出力（Listing 17-16）" size={34} hot={/'b'/} per={0.03} />;

const L1717 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1717} steps={[{ lines: [11, 13, 15], at: at(0.25) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Yield = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Terminal title="手元の出力（Listing 17-17）" lines={L("yield")} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1000} hot={/'b'/} />
        <Col gap={24} center>
          <Box d={at(0.5)} size={36}>sleep のときと同じ順</Box>
          <Box d={at(0.7)} hot size={36}>やりたいことが読める</Box>
        </Col>
      </Row>
    </Center>
  );
};

const Nanos = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <Terminal title="手元で測った（本文にはない・1000 回ずつ await・3 回）" lines={[...LOGS.nanos[0], ...LOGS.nanos[1], ...LOGS.nanos[2]]} at={at(0.04)} perLine={at(0.03)} fontSize={27} width={1200} hot={/yield_now/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.45)} size={38}><Code>sleep</Code> は 1 回 1 ミリ秒より長い</Box>
        <Box d={at(0.65)} hot size={38}><Code>yield_now</Code> は眠らない</Box>
      </Row>
    </Center>
  );
};

const Coop = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>それぞれの <Code>Future</Code></Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} size={42}><Code>.await</Code> で、いつゆずるか決める</Box>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.6)} size={54}>
        協調的マルチタスク
      </Sticker>
    </Center>
  );
};

const Cost = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={42}>長く止める</Ok>
      <Gap h={26} />
      <Ok d={at(0.4)} ok={false} size={42}>細かく分けすぎる（ゆずるのも、ただではない）</Ok>
      <Gap h={26} />
      <Ok d={at(0.75)} ok size={42}>必ず測る</Ok>
    </Center>
  );
};

/* ---------- 3. timeout を自分で作る ---------- */

const Ch3 = () => <ChapterCard no="3" title="timeout を自分で作る" sub="select + sleep" />;

const L1718 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1718} steps={[{ lines: [9], at: at(0.2) }, { lines: [13], at: at(0.5) }]} fontSize={34} width={1500} />
    </Center>
  );
};

const E0425 = () => <T k="e0425" title="手元の出力（Listing 17-18）" size={30} hot={/^error\[/} per={0.04} />;

const Api = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["async fn", "await できる関数", 0.02],
    ["F: Future", "どんな Future でもよい", 0.25],
    ["Duration", "待てる時間の上限", 0.5],
    ["Result", "結果を返す", 0.75],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 320, textAlign: "center", padding: "12px 24px" }}>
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

const L1719 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1719} steps={[{ lines: [25], at: at(0.02) }, { lines: [26], at: at(0.6) }]} fontSize={34} width={1400} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 17-19・一部）" lines={pick("e0308", [2, 9])} at={at(0.65)} perLine={at(0.03)} fontSize={24} width={1400} hot={/^error\[/} />
    </Center>
  );
};

const L1720 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1720} steps={[{ lines: [32], at: at(0.02) }]} fontSize={34} width={1500} />
    </Center>
  );
};

const Either = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={42} style={mono0}>Left(output)</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={42} style={mono0}>Ok(output)</Box>
        <Title d={at(0.14)} size={36} color={C.dim}>間に合った</Title>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.5)} hot size={42} style={mono0}>Right(_)</Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} size={42} style={mono0}>Err(max_time)</Box>
        <Title d={at(0.62)} size={36} color={C.dim}>時間切れ</Title>
      </Row>
    </Center>
  );
};

const Unfair = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}><Code>trpl::select</Code> は<span style={{ color: C.fire }}>公平ではない</span></Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={40}>1. <Code>future_to_try</Code></Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={40}>2. <Code>sleep(max_time)</Code></Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={40} color={C.dim}>渡した順に、準備ができたか確かめる</Title>
    </Center>
  );
};

const Timeout = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-20）" lines={L("timeout")} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1300} hot={/Failed/} />
      <Gap h={40} />
      <Box d={at(0.5)} hot size={42}>5 秒待たずに、2 秒で打ち切り</Box>
    </Center>
  );
};

const Compose = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={42} style={mono0}>timeout</Box>
        <Title d={at(0.08)} size={44}>＋</Title>
        <Box d={at(0.14)} hot size={42}>やり直し</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.46)} size={42}>ネットワークの呼び出し</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.7)} size={44} color={C.dim}>小さな部品から、大きな道具を組み立てる</Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["await の間", "ゆずらない", 0.02],
    ["yield_now", "眠らずにゆずる", 0.3],
    ["select + sleep", "timeout を作る", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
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
      <Row gap={24}>
        <Box d={at(0.06)} size={44}><Code>.await</Code> する場所を作る</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={44}>ランタイムに制御を返す</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={44} style={mono0}>trpl::yield_now().await</Box>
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
        The Rust Programming Language 第 17 章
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
        次回：ストリーム ― 順に届く Future
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  awaitonly: AwaitOnly,
  starve: Starve,
  l1714: L1714,
  l1715: L1715,
  slow: Slow,
  order: Order,
  nosleep: NoSleep,
  ch2: Ch2,
  l1716: L1716,
  sleep: Sleep,
  l1717: L1717,
  yield: Yield,
  nanos: Nanos,
  coop: Coop,
  cost: Cost,
  ch3: Ch3,
  l1718: L1718,
  e0425: E0425,
  api: Api,
  l1719: L1719,
  l1720: L1720,
  either: Either,
  unfair: Unfair,
  timeout: Timeout,
  compose: Compose,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
