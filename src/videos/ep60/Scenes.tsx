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
/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={40} center>
        <Row gap={24}>
          <Box d={at(0.02)} size={46} style={mono0}>page_title(url);</Box>
          <Arrow d={at(0.08)} />
          <Ok d={at(0.4)} ok={false} size={42}>警告。何も起きない</Ok>
        </Row>
        <Row gap={24}>
          <Box d={at(0.6)} hot size={46} style={mono0}>page_title(url).await</Box>
          <Arrow d={at(0.64)} />
          <Ok d={at(0.68)} ok size={42}>ページを取りに行く</Ok>
        </Row>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        Rust の <span style={{ ...mono0, color: C.gold }}>async</span> 関数は、
        <br />
        呼んだだけで、<span style={{ color: C.fire }}>何をしている？</span>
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
        第 17 章 Futures and the Async Syntax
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

/* ---------- 1. Future と async・await ---------- */

const Ch1 = () => <ChapterCard no="1" title="Future と async・await" sub="Future" />;

const FutureScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>今はまだ無い</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.14)} hot size={42}>いつか用意される値</Box>
      </Row>
      <Gap h={30} />
      <Box d={at(0.3)} hot size={64} style={mono0}>Future</Box>
      <Gap h={50} />
      <Title d={at(0.6)} size={38} color={C.dim}>他の言語では</Title>
      <Gap h={20} />
      <Row gap={24}>
        <Box d={at(0.65)} size={40} style={mono0}>task</Box>
        <Box d={at(0.69)} size={40} style={mono0}>promise</Box>
      </Row>
    </Center>
  );
};

const TraitScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>Future トレイト</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={44}>実装した型が Future</Box>
      </Row>
      <Gap h={60} />
      <Box d={at(0.55)} size={42}>どこまで進んだかを、自分で持っている</Box>
    </Center>
  );
};

const AsyncAwait = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={52} style={mono0}>async</Box>
        <Title d={at(0.05)} size={42}>関数・ブロック</Title>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={40}>止まって、また再開できる</Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={52} style={mono0}>.await</Box>
        <Arrow d={at(0.64)} />
        <Box d={at(0.68)} size={40}>用意できるまで待つ</Box>
      </Row>
    </Center>
  );
};

const Poll = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>値はできた？</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.14)} size={44} style={mono0}>Future</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.45)} size={60} color={C.gold}>ポーリング（polling）</Title>
    </Center>
  );
};

const Trpl = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>futures</Box>
        <Title d={at(0.05)} size={44}>＋</Title>
        <Box d={at(0.08)} size={42} style={mono0}>tokio</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} hot size={48} style={mono0}>trpl</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.4)} size={36} color={C.dim}>（The Rust Programming Language の略）</Title>
      <Gap h={50} />
      <Box d={at(0.7)} size={40} style={mono0}>$ cargo add trpl</Box>
    </Center>
  );
};

/* ---------- 2. 最初の async 関数 ---------- */

const Ch2 = () => <ChapterCard no="2" title="最初の async 関数" sub="async fn" />;

const L1701 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1701} steps={[{ lines: [10], at: at(0.02) }, { lines: [11], at: at(0.35) }, { lines: [12], at: at(0.7) }]} fontSize={34} width={1400} />
    </Center>
  );
};

const TitleScene = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1701} steps={[{ lines: [13, 14], at: at(0.02) }, { lines: [15], at: at(0.4) }, { lines: [10], at: at(0.7) }]} fontSize={34} width={1400} />
    </Center>
  );
};

const Lazy = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>Future は<span style={{ color: C.fire }}>怠け者</span></Title>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} size={42} style={mono0}>.await</Box>
        <Title d={at(0.18)} size={40}>するまで、何もしない</Title>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} size={40}>イテレータ</Box>
        <Title d={at(0.63)} size={40}>も</Title>
        <Box d={at(0.66)} size={40} style={mono0}>next</Box>
        <Title d={at(0.69)} size={40}>までは動かない</Title>
      </Row>
    </Center>
  );
};

const LazyCode = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.LAZY} steps={[{ lines: [8], at: at(0.02) }, { lines: [10], at: at(0.4) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const LazyRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（await を外した版・一部）" lines={pick("lazy", [2, 5, 8, 13])} at={at(0.04)} perLine={at(0.08)} fontSize={30} width={1500} bad={/^warning|futures do nothing/} hot={/を呼んだ$/} />
    </Center>
  );
};

const Postfix = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>ほかの言語</Box>
        <Box d={at(0.05)} size={40} style={mono0}>await x</Box>
        <Title d={at(0.08)} size={40} color={C.dim}>／</Title>
        <Box d={at(0.11)} size={40}>Rust</Box>
        <Box d={at(0.14)} hot size={40} style={mono0}>x.await</Box>
      </Row>
      <Gap h={50} />
      <CodePanel snippet={K.L1702} highlight={[11]} at={at(0.45)} fontSize={34} width={1500} />
    </Center>
  );
};

const Desugar = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.DESUGAR} steps={[{ lines: [165], at: at(0.02) }, { lines: [166], at: at(0.4) }]} fontSize={30} width={1600} />
    </Center>
  );
};

/* ---------- 3. ランタイムで動かす ---------- */

const Ch3 = () => <ChapterCard no="3" title="ランタイムで動かす" sub="block_on" />;

const L1703 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1703} steps={[{ lines: [6], at: at(0.02) }, { lines: [9], at: at(0.45) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const E0752 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-3）" lines={L("no-runtime")} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} bad={/^error|not allowed/} />
    </Center>
  );
};

const Runtime = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}><Code>async</Code> のコード</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={46}>ランタイムが要る</Box>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.45)} ok={false} size={40}>Rust は、ランタイムを同梱しない</Ok>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.7)} size={36}>大きなサーバー</Box>
        <Title d={at(0.72)} size={36} color={C.dim}>／</Title>
        <Box d={at(0.74)} size={36}>小さなマイコン</Box>
        <Arrow d={at(0.77)} />
        <Box d={at(0.8)} hot size={36}>用途で選ぶ</Box>
      </Row>
    </Center>
  );
};

const L1704 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1704} steps={[{ lines: [9], at: at(0.02) }, { lines: [11], at: at(0.55) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const OnePage = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-4）" lines={wrap(L("one-page"), 84)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1600} hot={/The title|Rust Programming Language$/} />
    </Center>
  );
};

const State = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={20}>
        <Chip v="get().await" d={at(0.02)} />
        <Arrow d={at(0.05)} />
        <Chip v="ランタイムへ戻る" d={at(0.08)} hot />
        <Arrow d={at(0.11)} />
        <Chip v="text().await" d={at(0.14)} />
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.STATE} steps={[{ lines: [5], at: at(0.4) }, { lines: [6], at: at(0.55) }, { lines: [7], at: at(0.7) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const Executor = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>状態機械</Box>
        <Title d={at(0.05)} size={40}>を動かすのは</Title>
        <Box d={at(0.08)} hot size={42}>ランタイム</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.12)} size={34} color={C.dim}>（実行する部分を executor とも呼ぶ）</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={42} style={mono0}>fn main</Box>
        <Arrow d={at(0.48)} />
        <Box d={at(0.51)} size={42}>ランタイムを用意する側</Box>
      </Row>
      <Gap h={30} />
      <Ok d={at(0.75)} ok={false} size={40}><Code>async fn main</Code> にはできない</Ok>
    </Center>
  );
};

/* ---------- 4. 2 つの URL を競わせる ---------- */

const Ch4 = () => <ChapterCard no="4" title="2 つの URL を競わせる" sub="select" />;

const L1705 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1705} steps={[{ lines: [10, 11], at: at(0.02) }, { lines: [14], at: at(0.4) }, { lines: [15, 16], at: at(0.7) }]} fontSize={30} width={1500} maxLines={13} />
    </Center>
  );
};

const EitherScene = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.EITHER} highlight={[374, 375]} at={at(0.1)} fontSize={36} width={1100} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={38}>1 つ目が勝つ → <Code>Left</Code></Box>
        <Box d={at(0.45)} size={38}>2 つ目が勝つ → <Code>Right</Code></Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.7)} size={38} color={C.dim}>Result と違い、成功・失敗の意味は無い</Title>
    </Center>
  );
};

const Race = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-5）" lines={wrap(L("race"), 80)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1600} hot={/returned first|page title/} />
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Future", "いつか用意される値", 0.02],
    ["async", "Future を作る", 0.25],
    [".await", "用意できるまで待つ", 0.45],
    ["block_on", "ランタイムが動かす", 0.65],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 240, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={50}>
        <Code>Future</Code> という値を作るだけ
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={44}><Code>.await</Code> ＋ ランタイム</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.6)} size={44}>はじめて動く</Box>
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
        次回：async で並行処理
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  future: FutureScene,
  trait: TraitScene,
  asyncawait: AsyncAwait,
  poll: Poll,
  trpl: Trpl,
  ch2: Ch2,
  l1701: L1701,
  title: TitleScene,
  lazy: Lazy,
  lazycode: LazyCode,
  lazyrun: LazyRun,
  postfix: Postfix,
  desugar: Desugar,
  ch3: Ch3,
  l1703: L1703,
  e0752: E0752,
  runtime: Runtime,
  l1704: L1704,
  onepage: OnePage,
  state: State,
  executor: Executor,
  ch4: Ch4,
  l1705: L1705,
  either: EitherScene,
  race: Race,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
