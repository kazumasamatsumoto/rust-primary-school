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
      <Row gap={20}>
        {["hi", "from", "the", "future"].map((w, i) => (
          <Chip key={w} v={`'${w}'`} d={at(0.02 + i * 0.04)} />
        ))}
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} size={40}>0.5 秒おきに送る</Box>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.45)} ok={false} size={42}>全部まとめて届く</Ok>
      <Gap h={30} />
      <Ok d={at(0.7)} ok={false} size={42}>プログラムが終わらない</Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        <span style={{ ...mono0, color: C.gold }}>async</span> で、2 つの仕事を
        <br />
        並行に進めるには、<span style={{ color: C.fire }}>どうする？</span>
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
        第 17 章 Applying Concurrency with Async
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

/* ---------- 1. spawn_task でタスクを作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="spawn_task でタスクを作る" sub="spawn_task" />;

const L1706 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1706} steps={[{ lines: [8], at: at(0.02) }, { lines: [11, 17], at: at(0.55) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Spawn = () => <T k="spawn" title="手元の出力（Listing 17-6）" hot={/first task/} />;

const Shutdown = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}><Code>main</Code> の <Code>for</Code> ループが終わる</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} hot size={42}><Code>main</Code> が終わる</Box>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.55)} ok={false} size={42}><Code>spawn_task</Code> のタスクも、途中で止められる</Ok>
    </Center>
  );
};

const L1707 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1707} steps={[{ lines: [8], at: at(0.02) }, { lines: [20], at: at(0.35) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Handle = () => <T k="handle" title="手元の出力（Listing 17-7）" size={23} hot={/number [6-9] from the first/} />;

/* ---------- 2. join で 2 つの Future ---------- */

const Ch2 = () => <ChapterCard no="2" title="join で 2 つの Future" sub="trpl::join" />;

const NoThread = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={42}>OS のスレッドを作る</Ok>
      <Gap h={24} />
      <Ok d={at(0.3)} ok={false} size={42}>タスクを作る</Ok>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={46} style={mono0}>async {"{ … }"}</Box>
        <Title d={at(0.63)} size={44}>＝</Title>
        <Box d={at(0.66)} size={46}>それ自体が <Code>Future</Code></Box>
      </Row>
    </Center>
  );
};

const L1708 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1708} steps={[{ lines: [8, 15], at: at(0.02) }, { lines: [22], at: at(0.4) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Join = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Terminal title="手元の出力（Listing 17-8）" lines={L("join")} at={at(0.04)} perLine={at(0.03)} fontSize={24} width={1100} />
        <Col gap={20} center>
          {[1, 2, 3, 4, 5].map((n, i) => (
            <Box key={n} d={at(0.6 + i * 0.04)} size={32}>{n} 回目 同じ順</Box>
          ))}
        </Col>
      </Row>
    </Center>
  );
};

const Fair = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}><Code>join</Code> は<span style={{ color: C.gold }}>公平</span></Title>
      <Gap h={30} />
      <Row gap={16}>
        {["1", "2", "1", "2", "1", "2"].map((v, i) => (
          <Chip key={i} v={v === "1" ? "fut1" : "fut2"} d={at(0.12 + i * 0.04)} hot={v === "1"} />
        ))}
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.65)} size={38}>スレッド → OS が決める</Box>
        <Box d={at(0.75)} hot size={38}><Code>async</Code> → ランタイムが決める</Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. async のチャネル ---------- */

const Ch3 = () => <ChapterCard no="3" title="async のチャネル" sub="trpl::channel" />;

const L1709 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1709} steps={[{ lines: [6], at: at(0.02) }, { lines: [11], at: at(0.55) }]} fontSize={30} width={1400} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 17-9・一部）" lines={pick("channel", [0, 3])} at={at(0.7)} perLine={at(0.03)} fontSize={26} width={1400} hot={/^received/} />
    </Center>
  );
};

const RecvSend = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={42} style={mono0}>rx.recv().await</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={40}>届くまで、ランタイムに任せる</Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} size={42} style={mono0}>tx.send(val)</Box>
        <Arrow d={at(0.44)} />
        <Box d={at(0.48)} size={40}>止まらない。await しない</Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.75)} size={36} color={C.dim}>（上限の無いチャネルだから）</Title>
    </Center>
  );
};

const L1710 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1710} steps={[{ lines: [17, 18, 19], at: at(0.02) }, { lines: [22], at: at(0.55) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const WhileLet = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={46} style={mono0}>while let</Box>
        <Title d={at(0.05)} size={42}>＝</Title>
        <Box d={at(0.08)} size={46} style={mono0}>if let</Box>
        <Title d={at(0.11)} size={42}>のループ版</Title>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} size={40}><Code>Some(value)</Code> → 続ける</Box>
        <Box d={at(0.65)} size={40}><Code>None</Code> → 終わる</Box>
      </Row>
    </Center>
  );
};

const Many = () => <T k="many" title="手元の出力（Listing 17-10・行の頭は始めてからの秒数・5 秒で止めた）" size={34} hot={/received/} per={0.03} />;

const Linear = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>1 つの <Code>async</Code> ブロックの中</Title>
      <Gap h={30} />
      <Row gap={14}>
        {["send", "sleep", "send", "sleep", "…", "recv", "recv"].map((v, i) => (
          <Row key={i} gap={14}>
            {i > 0 && <Arrow d={at(0.1 + i * 0.05)} />}
            <Chip v={v} d={at(0.1 + i * 0.05)} hot={v === "recv"} />
          </Row>
        ))}
      </Row>
      <Gap h={50} />
      <Box d={at(0.7)} size={42}>送り終わってから、受け取り始める</Box>
    </Center>
  );
};

/* ---------- 4. ブロックを分けて、move する ---------- */

const Ch4 = () => <ChapterCard no="4" title="ブロックを分けて、move する" sub="async move" />;

const L1711 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1711} steps={[{ lines: [10], at: at(0.02) }, { lines: [24], at: at(0.3) }, { lines: [30], at: at(0.6) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const TwoBlocks = () => <T k="two-blocks" title="手元の出力（Listing 17-11・行の頭は始めてからの秒数・5 秒で止めた）" size={34} hot={/received/} per={0.06} />;

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={36} style={mono0}>join</Box>
        <Arrow d={at(0.04)} />
        <Box d={at(0.06)} size={36} style={mono0}>rx_fut</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.1)} size={36}><Code>None</Code> を待つ</Box>
      </Row>
      <Gap h={30} />
      <Row gap={20}>
        <Box d={at(0.35)} size={36}><Code>None</Code> は <Code>tx</Code> が捨てられると来る</Box>
      </Row>
      <Gap h={30} />
      <Row gap={20}>
        <Box d={at(0.65)} hot size={36}><Code>tx</Code> は外のブロックに残ったまま</Box>
        <Arrow d={at(0.7)} />
        <Ok d={at(0.75)} ok={false} size={36}>終わらない</Ok>
      </Row>
    </Center>
  );
};

const L1712 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1712} highlight={[10]} at={at(0.05)} fontSize={40} width={1200} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={40}><Code>tx</Code> がブロックの中へ</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.6)} hot size={40}>送り終わると捨てられる</Box>
      </Row>
    </Center>
  );
};

const Move = () => <T k="move" title="手元の出力（Listing 17-12・行の頭は始めてからの秒数）" size={34} hot={/received/} per={0.06} />;

const L1713 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1713} steps={[{ lines: [10, 11], at: at(0.02) }, { lines: [31], at: at(0.25) }, { lines: [45], at: at(0.5) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const Multi = () => <T k="multi" title="手元の出力（Listing 17-13・行の頭は始めてからの秒数）" size={32} hot={/'(more|messages|for|you)'/} per={0.05} />;

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["spawn_task", "タスクを作る", 0.02],
    ["trpl::join", "Future を束ねて待つ", 0.25],
    ["channel", "async 版のチャネル", 0.45],
    ["async move", "tx を手放す", 0.65],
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

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.06)} size={44}>仕事ごとに <Code>async</Code> ブロック</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={44}><Code>join</Code> で束ねて await</Box>
      </Row>
      <Gap h={40} />
      <Ok d={at(0.65)} ok={false} size={40}>1 つずつ await すると、順番に動くだけ</Ok>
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
        次回：いくつもの Future を扱う
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l1706: L1706,
  spawn: Spawn,
  shutdown: Shutdown,
  l1707: L1707,
  handle: Handle,
  ch2: Ch2,
  nothread: NoThread,
  l1708: L1708,
  join: Join,
  fair: Fair,
  ch3: Ch3,
  l1709: L1709,
  recvsend: RecvSend,
  l1710: L1710,
  whilelet: WhileLet,
  many: Many,
  linear: Linear,
  ch4: Ch4,
  l1711: L1711,
  twoblocks: TwoBlocks,
  why: Why,
  l1712: L1712,
  move: Move,
  l1713: L1713,
  multi: Multi,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
