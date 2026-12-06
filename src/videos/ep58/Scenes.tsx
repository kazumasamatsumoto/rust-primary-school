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
      <Row gap={14}>
        {Array.from({ length: 10 }, (_, i) => (
          <Chip key={i} v={`${i + 1}`} d={at(0.02 + i * 0.02)} />
        ))}
      </Row>
      <Gap h={20} />
      <Label d={at(0.25)}>スレッド × 10</Label>
      <Gap h={20} />
      <Arrow d={at(0.4)} down />
      <Gap h={20} />
      <Box d={at(0.5)} hot size={52} style={mono0}>counter += 1</Box>
      <Gap h={30} />
      <Title d={at(0.7)} size={44} color={C.fire}>同時に</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        Rust で、いくつものスレッドが
        <br />
        同じデータを<span style={{ color: C.fire }}>安全に共有</span>するには？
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
        第 16 章 Shared-State Concurrency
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

/* ---------- 1. メモリを共有する・Mutex ---------- */

const Ch1 = () => <ChapterCard no="1" title="メモリを共有する・Mutex" sub="shared state" />;

const Owners = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={50}>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={{ minWidth: 340, textAlign: "center" }}>チャネル</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={40}>所有権は 1 つ（送ったら、もう使わない）</Box>
      </Row>
      <Row gap={24}>
        <Box d={at(0.6)} hot size={42} style={{ minWidth: 340, textAlign: "center" }}>共有メモリ</Box>
        <Arrow d={at(0.64)} />
        <Box d={at(0.68)} size={40}>持ち主が何人もいる</Box>
      </Row>
      </Col>
    </Center>
  );
};

const MutexScene = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={72}>
        <span style={{ ...mono0, color: C.gold }}>Mutex</span>
      </Title>
      <Gap h={12} />
      <Title d={at(0.06)} size={40} color={C.dim}>
        mutual exclusion（お互いに締め出す）
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.45)} hot size={40}>スレッド A 🔒</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={40}>データ</Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.65)} size={40}>スレッド B</Box>
        <Title d={at(0.7)} size={40} color={C.dim}>… 順番を待つ</Title>
      </Row>
    </Center>
  );
};

const Rules = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>ルールは 2 つ</Title>
      <Gap h={50} />
      <Col gap={30}>
        <Row gap={24}>
          <Box d={at(0.2)} hot size={44}>1</Box>
          <Title d={at(0.23)} size={48}>使う前に、ロックを取る</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.55)} hot size={44}>2</Box>
          <Title d={at(0.58)} size={48}>使い終わったら、ロックを外す</Title>
        </Row>
      </Col>
    </Center>
  );
};

const Mic = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={44}>🎤 話す人</Box>
        <Box d={at(0.05)} size={44}>待つ人</Box>
        <Box d={at(0.08)} size={44}>待つ人</Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={40}>話し終わる</Box>
        <Arrow d={at(0.44)} />
        <Box d={at(0.48)} size={40}>🎤 を次の人へ</Box>
      </Row>
      <Gap h={40} />
      <Ok d={at(0.75)} ok={false} size={38}>渡し忘れると、誰も話せない</Ok>
    </Center>
  );
};

/* ---------- 2. Mutex<T> の使い方 ---------- */

const Ch2 = () => <ChapterCard no="2" title="Mutex<T> の使い方" sub="lock" />;

const L1612 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1612} steps={[{ lines: [4], at: at(0.02) }, { lines: [7], at: at(0.35) }, { lines: [8], at: at(0.7) }]} fontSize={30} width={1300} maxLines={12} />
    </Center>
  );
};

const Typed = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44} style={mono0}>m: Mutex&lt;i32&gt;</Box>
        <Title d={at(0.06)} size={40} color={C.dim}>（i32 ではない）</Title>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={44} style={mono0}>m</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={44} style={mono0}>.lock()</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44} style={mono0}>中の i32</Box>
      </Row>
      <Gap h={40} />
      <Ok d={at(0.8)} ok size={38}>ロックを取り忘れることが、できない</Ok>
    </Center>
  );
};

const Unwrap = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>ロックを持ったスレッドが panic</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={40} style={{ borderColor: C.red }}><Code>lock</Code> は失敗</Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={44} style={mono0}>.unwrap()</Box>
        <Arrow d={at(0.64)} />
        <Box d={at(0.68)} size={40}>このスレッドも panic する</Box>
      </Row>
    </Center>
  );
};

const Guard = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>lock()</Box>
        <Arrow d={at(0.05)} />
        <Box d={at(0.08)} hot size={46} style={mono0}>MutexGuard</Box>
      </Row>
      <Gap h={50} />
      <Col gap={30}>
        <Row gap={24}>
          <Box d={at(0.35)} size={40} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>Deref</Box>
          <Arrow d={at(0.38)} />
          <Title d={at(0.41)} size={42}>中のデータを指す</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.65)} size={40} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>Drop</Box>
          <Arrow d={at(0.68)} />
          <Title d={at(0.71)} size={42}>スコープを出ると、ロックを外す</Title>
        </Row>
      </Col>
    </Center>
  );
};

const LockRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Ok d={at(0.02)} ok size={40}>ロックを外し忘れることがない</Ok>
      <Gap h={50} />
      <Terminal title="手元の出力（Listing 16-12）" lines={L("lock")} at={at(0.4)} perLine={at(0.04)} fontSize={30} width={1400} hot={/^m = /} />
    </Center>
  );
};

/* ---------- 3. 10 個のスレッドで数える ---------- */

const Ch3 = () => <ChapterCard no="3" title="10 個のスレッドで数える" sub="counter" />;

const L1613 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1613} steps={[{ lines: [5], at: at(0.02) }, { lines: [8, 9], at: at(0.3) }, { lines: [10, 12], at: at(0.6) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const Moved = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-13・一部）" lines={wrap(pick("moved", [0, 2, 3, 4, 8, 9, 10, 11, 12, 13, 14]), 84)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} bad={/^error|previous iteration|after move/} />
    </Center>
  );
};

const L1614 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1614} steps={[{ lines: [1], at: at(0.02) }, { lines: [6], at: at(0.3) }, { lines: [10], at: at(0.6) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const RcErr = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-14・一部）" lines={wrap(pick("rc", [0, 2, 3, 4, 5, 16, 17]), 84)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} bad={/^error|cannot be sent|is not implemented|^  implemented for/} />
    </Center>
  );
};

const RcWhy = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>スレッド A: 数 +1</Box>
        <Box d={at(0.06)} size={40}>スレッド B: 数 −1</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.12)} size={40} color={C.dim}>（同時に、割り込まれるかもしれない）</Title>
      <Gap h={30} />
      <Arrow d={at(0.4)} down />
      <Gap h={20} />
      <Box d={at(0.45)} hot size={44}><Code>Rc</Code> の数が狂う</Box>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.7)} ok={false} size={36}>メモリが漏れる</Ok>
        <Ok d={at(0.75)} ok={false} size={36}>使っている途中で捨てられる</Ok>
      </Row>
    </Center>
  );
};

/* ---------- 4. Arc<T> で持ち合う ---------- */

const Ch4 = () => <ChapterCard no="4" title="Arc<T> で持ち合う" sub="atomic reference counting" />;

const ArcScene = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={72}>
        <span style={{ ...mono0, color: C.gold }}>Arc&lt;T&gt;</span>
      </Title>
      <Gap h={12} />
      <Title d={at(0.06)} size={40} color={C.dim}>
        <span style={{ color: C.fire }}>A</span>tomically <span style={{ color: C.fire }}>R</span>eference <span style={{ color: C.fire }}>C</span>ounted
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={42} style={mono0}>Rc&lt;T&gt;</Box>
        <Title d={at(0.53)} size={44}>＋</Title>
        <Box d={at(0.56)} hot size={42}>数の増減が、スレッドの間でも安全</Box>
      </Row>
    </Center>
  );
};

const Cost = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>なぜ、全部 Arc にしない？</Title>
      <Gap h={60} />
      <Col gap={30}>
        <Row gap={24}>
          <Box d={at(0.3)} hot size={42} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>Arc</Box>
          <Title d={at(0.33)} size={42}>スレッドの間でも安全。その分、遅い</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.6)} size={42} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>Rc</Box>
          <Title d={at(0.63)} size={42}>1 つのスレッドだけなら、速い</Title>
        </Row>
      </Col>
    </Center>
  );
};

const L1615 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1615} steps={[{ lines: [1], at: at(0.02) }, { lines: [5], at: at(0.5) }, { lines: [9], at: at(0.75) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const ArcRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-15）" lines={L("arc")} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1400} hot={/^Result/} />
      <Gap h={40} />
      <Sticker delay={at(0.45)} size={36}>手元で 5 回続けて動かしても、毎回 10</Sticker>
    </Center>
  );
};

const Atomic = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48}>数を足すだけなら</Title>
      <Gap h={40} />
      <Box d={at(0.3)} hot size={52} style={mono0}>std::sync::atomic</Box>
      <Gap h={40} />
      <Title d={at(0.55)} size={44} color={C.dim}>Mutex より簡単な型もある</Title>
    </Center>
  );
};

const Compare = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44}>
        <Code>counter</Code> は不変なのに、中身を変えられた
      </Title>
      <Gap h={60} />
      <Col gap={30}>
        <Row gap={24}>
          <Box d={at(0.35)} size={42} style={{ ...mono0, minWidth: 380, textAlign: "center" }}>Rc + RefCell</Box>
          <Title d={at(0.38)} size={42}>1 つのスレッドで</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.6)} hot size={42} style={{ ...mono0, minWidth: 380, textAlign: "center" }}>Arc + Mutex</Box>
          <Title d={at(0.63)} size={42}>スレッドの間で</Title>
        </Row>
      </Col>
    </Center>
  );
};

const Deadlock = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>デッドロック</Title>
      <Gap h={50} />
      <Row gap={30}>
        <Col center gap={16}>
          <Box d={at(0.25)} size={40}>スレッド A</Box>
          <Title d={at(0.28)} size={36}>🔒1 を持つ</Title>
          <Title d={at(0.4)} size={36} color={C.dim}>🔒2 を待つ</Title>
        </Col>
        <Diag d={at(0.5)} ch="⇄" />
        <Col center gap={16}>
          <Box d={at(0.32)} size={40}>スレッド B</Box>
          <Title d={at(0.35)} size={36}>🔒2 を持つ</Title>
          <Title d={at(0.44)} size={36} color={C.dim}>🔒1 を待つ</Title>
        </Col>
      </Row>
      <Gap h={40} />
      <Ok d={at(0.7)} ok={false} size={38}>お互いを、ずっと待ち続ける</Ok>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Mutex<T>", "ロックで 1 つずつ触らせる", 0.02],
    ["MutexGuard", "自動でロックを外す", 0.3],
    ["Arc<T>", "スレッドの間で持ち合える Rc", 0.62],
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
      <Box d={at(0.06)} hot size={52}>
        <Code>Mutex&lt;T&gt;</Code> でデータを守る
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={44}><Code>Arc&lt;T&gt;</Code> で持ち主を増やす</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.6)} size={44}>各スレッドに渡す</Box>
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
        次回：Send と Sync
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  owners: Owners,
  mutex: MutexScene,
  rules: Rules,
  mic: Mic,
  ch2: Ch2,
  l1612: L1612,
  typed: Typed,
  unwrap: Unwrap,
  guard: Guard,
  lockrun: LockRun,
  ch3: Ch3,
  l1613: L1613,
  moved: Moved,
  l1614: L1614,
  rcerr: RcErr,
  rcwhy: RcWhy,
  ch4: Ch4,
  arc: ArcScene,
  cost: Cost,
  l1615: L1615,
  arcrun: ArcRun,
  atomic: Atomic,
  compare: Compare,
  deadlock: Deadlock,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
