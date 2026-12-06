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

/** スレッドの帯（左に名前、右に順に出る箱） */
const Lane: React.FC<{ name: string; items: string[]; d: number; hot?: boolean; step?: number }> = ({ name, items, d, hot, step = 0.04 }) => (
  <Row gap={20}>
    <Box d={d} hot={hot} size={36} style={{ ...mono0, minWidth: 220, textAlign: "center", padding: "14px 20px" }}>
      {name}
    </Box>
    {items.map((t, i) => (
      <Box key={t + i} d={d + (i + 1) * step} size={34} style={{ ...mono0, padding: "14px 22px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>仕事 A</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={44}>仕事 B</Box>
        <Title d={at(0.14)} size={40} color={C.dim}>（1 つずつ順に）</Title>
      </Row>
      <Gap h={70} />
      <Col center gap={20}>
        <Row gap={24}>
          <Box d={at(0.6)} hot size={44}>仕事 A</Box>
          <Box d={at(0.6)} hot size={44}>仕事 B</Box>
        </Row>
        <Title d={at(0.66)} size={56}>
          <span style={{ color: C.fire }}>同時に</span>進めたい
        </Title>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={88}>
        Rust で、2 つの仕事を
        <br />
        <span style={{ color: C.fire }}>同時に</span>動かすには？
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
        第 16 章 Using Threads to Run Code Simultaneously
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

/* ---------- 1. スレッドとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="スレッドとは" sub="process / thread" />;

const Process = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="プロセス（動いているプログラム）">
        <Row gap={30}>
          <Box d={at(0.3)} hot size={40}>スレッド 1</Box>
          <Box d={at(0.34)} hot size={40}>スレッド 2</Box>
          <Box d={at(0.38)} hot size={40}>スレッド 3</Box>
        </Row>
      </Frame>
      <Gap h={50} />
      <Title d={at(0.65)} size={44}>
        例：Web サーバーが、<span style={{ color: C.gold }}>複数の要求に同時に</span>答える
      </Title>
    </Center>
  );
};

const Risk = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok size={42}>速くなることも</Ok>
        <Ok d={at(0.06)} ok={false} size={42}>複雑になる</Ok>
      </Row>
      <Gap h={40} />
      <Title d={at(0.25)} size={44}>
        どれが先に動くかは <span style={{ color: C.fire }}>決まっていない</span>
      </Title>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={36}>競合状態（順番が乱れる）</Box>
        <Box d={at(0.62)} size={36}>デッドロック（互いに待つ）</Box>
      </Row>
      <Gap h={24} />
      <Box d={at(0.7)} size={36}>再現しにくいバグ</Box>
    </Center>
  );
};

const Model = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>
        標準ライブラリは <span style={{ color: C.gold }}>1:1</span> モデル
      </Title>
      <Gap h={60} />
      <Col gap={24}>
        {[0, 1].map((i) => (
          <Row key={i} gap={24}>
            <Box d={at(0.3 + i * 0.1)} size={40}>Rust のスレッド</Box>
            <Arrow d={at(0.34 + i * 0.1)} />
            <Box d={at(0.38 + i * 0.1)} hot size={40}>OS のスレッド</Box>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- 2. thread::spawn で作る ---------- */

const Ch2 = () => <ChapterCard no="2" title="thread::spawn で作る" sub="thread::spawn" />;

const L1601 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1601} steps={[{ lines: [5], at: at(0.02) }, { lines: [6, 7, 8, 9], at: at(0.3) }, { lines: [12, 13, 14, 15], at: at(0.65) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const Sleep = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1601} steps={[{ lines: [8, 14], at: at(0.02) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const SpawnRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-1）" lines={L("spawn")} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1400} hot={/spawned thread/} />
    </Center>
  );
};

const Shutdown = () => {
  const at = useAt();
  return (
    <Center>
      <Lane name="main" items={["1", "2", "3", "4", "終わり"]} d={at(0.02)} hot />
      <Gap h={30} />
      <Lane name="spawned" items={["1", "2", "3", "4"]} d={at(0.04)} />
      <Gap h={50} />
      <Ok d={at(0.4)} ok={false} size={44}>main が終わると、途中でも止まる</Ok>
      <Gap h={30} />
      <Title d={at(0.7)} size={40} color={C.dim}>順番は OS しだい（毎回変わりうる）</Title>
    </Center>
  );
};

/* ---------- 3. join で終わるのを待つ ---------- */

const Ch3 = () => <ChapterCard no="3" title="join で終わるのを待つ" sub="JoinHandle<T>" />;

const Handle = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>thread::spawn</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={44} style={mono0}>JoinHandle&lt;T&gt;</Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={44} style={mono0}>.join()</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={44}>終わるまで待つ</Box>
      </Row>
    </Center>
  );
};

const L1602 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1602} steps={[{ lines: [5], at: at(0.02) }, { lines: [17], at: at(0.5) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const JoinRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-2）" lines={only(L("join"), /^\$|^hi/)} at={at(0.04)} perLine={at(0.025)} fontSize={24} width={1400} hot={/number [5-9] from the spawned/} />
    </Center>
  );
};

const Early = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.EARLY} steps={[{ lines: [12], at: at(0.02) }, { lines: [14, 15, 16, 17], at: at(0.55) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const EarlyRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（join を for の前に）" lines={only(L("early"), /^\$|^hi/)} at={at(0.04)} perLine={at(0.025)} fontSize={24} width={1400} hot={/main thread/} />
    </Center>
  );
};

const Where = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40} style={mono0}>for のあとで join</Box>
        <Arrow d={at(0.06)} />
        <Ok d={at(0.1)} ok size={40}>同時に動く</Ok>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.2)} size={40} style={mono0}>for の前で join</Box>
        <Arrow d={at(0.24)} />
        <Ok d={at(0.28)} ok={false} size={40}>1 つずつ順に</Ok>
      </Row>
      <Gap h={60} />
      <Title d={at(0.55)} size={52}>
        <span style={{ color: C.gold }}>join を置く場所</span>で変わる
      </Title>
    </Center>
  );
};

/* ---------- 4. move で値を渡す ---------- */

const Ch4 = () => <ChapterCard no="4" title="move で値を渡す" sub="move closure" />;

const L1603 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1603} steps={[{ lines: [4], at: at(0.02) }, { lines: [6, 7, 8], at: at(0.4) }]} fontSize={36} width={1400} />
    </Center>
  );
};

const E0373 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-3・一部）" lines={wrap(pick("borrow", [0, 2, 3, 4, 5, 6, 7, 8]), 84)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} bad={/^error|may outlive/} />
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40} style={mono0}>println!</Box>
        <Title d={at(0.05)} size={40}>は参照で足りる</Title>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} hot size={40}>v を借りる</Box>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40}>新しいスレッド</Box>
        <Title d={at(0.54)} size={40}>
          が <span style={{ color: C.fire }}>いつまで動くか分からない</span>
        </Title>
      </Row>
    </Center>
  );
};

const L1604 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1604} steps={[{ lines: [10], at: at(0.02) }, { lines: [7], at: at(0.45) }]} fontSize={32} width={1400} maxLines={11} />
    </Center>
  );
};

const L1605 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center pb={250}>
      {f < at(0.3) ? (
        <Terminal title="手元の出力（Listing 16-3・help）" lines={wrap(pick("borrow", [18, 19, 20, 21]), 84)} at={at(0.02)} perLine={at(0.02)} fontSize={30} width={1700} hot={/^/} />
      ) : (
        <>
          <CodePanel snippet={K.L1605} steps={[{ lines: [6], at: at(0.32) }]} fontSize={28} width={1400} maxLines={8} />
          <Gap h={24} />
          <Terminal title="手元の出力（Listing 16-5・一部）" lines={only(L("move"), /^\$|^Here/)} at={at(0.7)} perLine={at(0.03)} fontSize={26} width={1400} hot={/^Here/} />
        </>
      )}
    </Center>
  );
};

const MoveDrop = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-4 に move を付けた・一部）" lines={wrap(pick("movedrop", [0, 2, 3, 4, 8, 9, 10, 11, 12, 13, 14]), 84)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} bad={/^error|after move/} />
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={46}>借りる</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={46}>持つ</Box>
        <Title d={at(0.14)} size={44}>に変えるだけ</Title>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.5)} ok={false} size={44}>所有権のルールは、破れない</Ok>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["thread::spawn", "スレッドを作る", 0.02],
    ["join", "終わるのを待つ", 0.3],
    ["move", "値の所有権を渡す", 0.62],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={52}>
        <Code>thread::spawn</Code> で作り、<Code>join</Code> で待つ
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={44}>使う値</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44}><Code>move</Code> で渡す</Box>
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
        The Rust Programming Language 第 16 章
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
        次回：メッセージでスレッドの間にデータを送る
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  process: Process,
  risk: Risk,
  model: Model,
  ch2: Ch2,
  l1601: L1601,
  sleep: Sleep,
  spawnrun: SpawnRun,
  shutdown: Shutdown,
  ch3: Ch3,
  handle: Handle,
  l1602: L1602,
  joinrun: JoinRun,
  early: Early,
  earlyrun: EarlyRun,
  where: Where,
  ch4: Ch4,
  l1603: L1603,
  e0373: E0373,
  why: Why,
  l1604: L1604,
  l1605: L1605,
  movedrop: MoveDrop,
  rule: Rule,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
