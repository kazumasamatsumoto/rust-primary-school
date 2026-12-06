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
      <Row gap={60}>
        <Box d={at(0.08)} size={56} style={mono0}>thread::spawn</Box>
        <Title d={at(0.2)} size={64} color={C.dim}>と</Title>
        <Box d={at(0.3)} size={56} style={mono0}>async / .await</Box>
      </Row>
      <Gap h={70} />
      <Title d={at(0.7)} size={72} color={C.fire}>どちらを選ぶ？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        <span style={{ color: C.gold }}>スレッド</span> と <span style={{ ...mono0, color: C.gold }}>async</span>、
        <br />
        <span style={{ color: C.fire }}>どちらを使えばいい？</span>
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
        第 17 章 Futures, Tasks, and Threads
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

/* ---------- 1. スレッドとタスク ---------- */

const Ch1 = () => <ChapterCard no="1" title="スレッドとタスク" sub="OS / ランタイム" />;

const ThreadScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48}>OS</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={44}>スレッドを管理</Box>
      </Row>
      <Gap h={50} />
      <Col gap={24} center>
        <Box d={at(0.35)} size={38}>1 本ごとに、かなりメモリを使う（多くの OS）</Box>
        <Ok d={at(0.65)} ok={false} size={38}>OS の無い組み込み機器には、スレッドも無い</Ok>
      </Col>
    </Center>
  );
};

const TaskScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={20} center>
          <Box d={at(0.02)} size={44}>OS</Box>
          <Arrow d={at(0.06)} down />
          <Box d={at(0.1)} size={44}>スレッド</Box>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.4)} hot size={44}>ランタイム（ライブラリ）</Box>
          <Arrow d={at(0.45)} down />
          <Box d={at(0.5)} hot size={44}>タスク</Box>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.7)}>タスクは、ランタイムが管理するスレッドのようなもの</Label>
    </Center>
  );
};

const Spawn = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={40}>
        <Row gap={30}>
          <Box d={at(0.15)} size={48} style={{ ...mono0, minWidth: 560, textAlign: "center" }}>thread::spawn</Box>
          <Title d={at(0.2)} size={44}>スレッドを作る</Title>
        </Row>
        <Row gap={30}>
          <Box d={at(0.4)} hot size={48} style={{ ...mono0, minWidth: 560, textAlign: "center" }}>trpl::spawn_task</Box>
          <Title d={at(0.45)} size={44}>タスクを作る</Title>
        </Row>
      </Col>
    </Center>
  );
};

const Boundary = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70}>
        <Frame d={at(0.02)} color={C.dim} title="スレッド">
          <Row gap={20}>
            <Chip v="A" d={at(0.05)} />
            <Diag d={at(0.1)} ch="⇄" />
            <Chip v="B" d={at(0.12)} />
          </Row>
          <Gap h={20} />
          <Label d={at(0.15)}>間だけ</Label>
        </Frame>
        <Frame d={at(0.35)} title="タスク">
          <Row gap={20}>
            <Frame d={at(0.4)} color={C.fn} title="A">
              <Row gap={10}>
                <Chip v="f1" d={at(0.6)} hot />
                <Diag d={at(0.62)} ch="⇄" />
                <Chip v="f2" d={at(0.64)} hot />
              </Row>
            </Frame>
            <Diag d={at(0.45)} ch="⇄" />
            <Frame d={at(0.48)} color={C.fn} title="B">
              <Chip v="f3" d={at(0.66)} />
            </Frame>
          </Row>
          <Gap h={20} />
          <Label d={at(0.7)}>間と、中でも</Label>
        </Frame>
      </Row>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={44}>ランタイム（エグゼキュータ）</Box>
      <Arrow d={at(0.1)} down />
      <Row gap={40}>
        <Box d={at(0.15)} size={40}>タスク</Box>
        <Box d={at(0.2)} size={40}>タスク</Box>
      </Row>
      <Arrow d={at(0.3)} down />
      <Seq items={["Future", "Future", "Future", "Future"]} d={at(0.35)} size={36} />
      <Gap h={40} />
      <Label d={at(0.7)}>Future は、いちばん細かい単位（ほかの Future の木にもなる）</Label>
    </Center>
  );
};

/* ---------- 2. どう使い分ける ---------- */

const Ch2 = () => <ChapterCard no="2" title="どう使い分ける" sub="CPU / I/O" />;

const Simple = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>スレッド</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} hot size={44}>考え方が単純</Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} size={38}>撃ちっぱなし</Box>
        <Box d={at(0.55)} size={38}>Future にあたるものが無い</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.75)}>OS に止められる以外は、最後まで走る</Label>
    </Center>
  );
};

const Together = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={44}>この章のランタイム（spawn_task・spawn_blocking）</Box>
      <Gap h={30} />
      <Arrow d={at(0.15)} down />
      <Gap h={20} />
      <Row gap={30}>
        {["スレッド 1", "スレッド 2", "スレッド 3"].map((v, i) => (
          <Box key={v} d={at(0.25 + i * 0.08)} size={40}>{v}</Box>
        ))}
      </Row>
      <Gap h={40} />
      <Label d={at(0.6)}>裏では、マルチスレッド</Label>
    </Center>
  );
};

const Stealing = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Frame d={at(0.02)} color={C.fire} title="スレッド 1（忙しい）">
          <Col gap={14} center>
            <Chip v="タスク" d={at(0.05)} />
            <Chip v="タスク" d={at(0.07)} />
            <Chip v="タスク" d={at(0.09)} hot />
          </Col>
        </Frame>
        <Diag d={at(0.3)} ch="→" />
        <Frame d={at(0.15)} color={C.fn} title="スレッド 2（空いた）">
          <Col gap={14} center>
            <Chip v="タスク" d={at(0.35)} hot />
          </Col>
        </Frame>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.55)} size={44}>ワークスティーリング（work stealing）</Sticker>
    </Center>
  );
};

const Rule: React.FC<{ no: string; work: string; ex: string; tool: string }> = ({ no, work, ex, tool }) => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>目安 {no}</Title>
      <Gap h={30} />
      <Box d={at(0.1)} size={44}>{work}</Box>
      <Gap h={16} />
      <Label d={at(0.2)}>{ex}</Label>
      <Gap h={30} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <Box d={at(0.6)} hot size={56}>{tool}</Box>
    </Center>
  );
};
const Cpu = () => <Rule no="1" work="CPU を使う仕事（CPU-bound）" ex="データを分けて、それぞれ計算する" tool="スレッド" />;
const Io = () => <Rule no="2" work="待ちの多い仕事（I/O-bound）" ex="あちこちから、ばらばらに届くメッセージをさばく" tool="async" />;

/* ---------- 3. 組み合わせる ---------- */

const Ch3 = () => <ChapterCard no="3" title="組み合わせる" sub="Listing 17-25" />;

const L1725Thread = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1725THREAD} steps={[{ lines: [7], at: at(0.02) }, { lines: [9], at: at(0.3) }, { lines: [10, 11, 12], at: at(0.6) }]} fontSize={34} width={1300} />
    </Center>
  );
};

const L1725Async = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1725ASYNC} steps={[{ lines: [16], at: at(0.02) }, { lines: [17], at: at(0.55) }]} fontSize={38} width={1300} />
    </Center>
  );
};

const Run = () => <T k="run" title="手元の出力（Listing 17-25）" size={28} per={0.05} />;

const VideoEx = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Frame d={at(0.02)} color={C.fire} title="スレッド">
          <Box d={at(0.08)} size={40}>動画の変換（重い計算）</Box>
        </Frame>
        <Diag d={at(0.4)} ch="→" />
        <Frame d={at(0.45)} color={C.fn} title="async のチャンネル">
          <Box d={at(0.5)} size={40}>終わったと UI に知らせる</Box>
        </Frame>
      </Row>
    </Center>
  );
};

/* ---------- 4. 手元で試した ---------- */

const Ch4 = () => <ChapterCard no="4" title="手元で試した" sub="move / どのスレッド？" />;

const NoMove = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.NOMOVE} highlight={[6]} at={at(0.1)} fontSize={36} width={1300} />
    </Center>
  );
};

const E0373 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない・一部）" lines={wrap(pick("nomove", [2, 5, 6, 8, 9, 21, 23, 24]), 84)} at={at(0.04)} perLine={at(0.05)} fontSize={28} width={1700} hot={/move/} />
    </Center>
  );
};

const Where = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.WHERE} steps={[{ lines: [5, 6], at: at(0.02) }, { lines: [10, 11, 12], at: at(0.5) }]} fontSize={25} width={1300} maxLines={15} />
    </Center>
  );
};

const WhereRun = () => {
  const at = useAt();
  const out = (i: number) => only(B("where", i), /^(block_on|task)/);
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Terminal title="手元の出力（1 回目）" lines={out(0)} at={at(0.04)} perLine={at(0.04)} fontSize={26} width={820} hot={/tokio/} />
        <Terminal title="手元の出力（2 回目）" lines={out(1)} at={at(0.5)} perLine={at(0.04)} fontSize={26} width={820} hot={/tokio/} />
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["スレッド", "OS が管理", 0.02],
    ["タスク", "ランタイムが管理", 0.2],
    ["Future", "いちばん細かい単位", 0.4],
    ["ランタイム", "裏でスレッドも使う", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 300, textAlign: "center", padding: "12px 24px" }}>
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
        答え：仕事しだい
      </Title>
      <Gap h={40} />
      <Row gap={40}>
        <Box d={at(0.15)} size={40}>CPU を使う仕事 → <span style={{ color: C.gold }}>スレッド</span></Box>
        <Box d={at(0.3)} size={40}>待ちの多い仕事 → <span style={{ ...mono0, color: C.gold }}>async</span></Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={44}>両方要るなら、組み合わせる</Box>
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
        次回：第 18 章 オブジェクト指向の特徴 ― Rust はオブジェクト指向？
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  thread: ThreadScene,
  task: TaskScene,
  spawn: Spawn,
  boundary: Boundary,
  layers: Layers,
  ch2: Ch2,
  simple: Simple,
  together: Together,
  stealing: Stealing,
  cpu: Cpu,
  io: Io,
  ch3: Ch3,
  l1725thread: L1725Thread,
  l1725async: L1725Async,
  run: Run,
  video: VideoEx,
  ch4: Ch4,
  nomove: NoMove,
  e0373: E0373,
  where: Where,
  whererun: WhereRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
