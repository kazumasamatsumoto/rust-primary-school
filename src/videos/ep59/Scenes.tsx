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
          <Box d={at(0.02)} size={46} style={mono0}>Rc&lt;Mutex&lt;i32&gt;&gt;</Box>
          <Arrow d={at(0.06)} />
          <Box d={at(0.1)} size={42}>スレッド</Box>
          <Ok d={at(0.14)} ok={false} size={40}>渡せない</Ok>
        </Row>
        <Row gap={24}>
          <Box d={at(0.55)} hot size={46} style={mono0}>Arc&lt;Mutex&lt;i32&gt;&gt;</Box>
          <Arrow d={at(0.59)} />
          <Box d={at(0.63)} size={42}>スレッド</Box>
          <Ok d={at(0.67)} ok size={40}>渡せる</Ok>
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
        Rust は、スレッドに渡すと<span style={{ color: C.fire }}>危ない型</span>を
        <br />
        どうやって見分けている？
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
        第 16 章 Extensible Concurrency with Send and Sync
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

/* ---------- 1. 言語に組み込まれた 2 つ ---------- */

const Ch1 = () => <ChapterCard no="1" title="言語に組み込まれた 2 つ" sub="std::marker" />;

const Library = () => {
  const at = useAt();
  return (
    <Center>
      <Seq items={["thread::spawn", "mpsc::channel", "Mutex<T>", "Arc<T>"]} d={at(0.02)} step={0.06} size={40} />
      <Gap h={30} />
      <Title d={at(0.3)} size={48}>ほとんどは<span style={{ color: C.gold }}>標準ライブラリ</span>の道具</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} size={40}>自分で作る</Box>
        <Title d={at(0.63)} size={40} color={C.dim}>／</Title>
        <Box d={at(0.66)} size={40}>人の作ったものを使う</Box>
      </Row>
    </Center>
  );
};

const Marker = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>言語に組み込まれている</Title>
      <Gap h={30} />
      <Box d={at(0.08)} size={44} style={mono0}>std::marker</Box>
      <Gap h={30} />
      <Row gap={40}>
        <Box d={at(0.3)} hot size={64} style={mono0}>Send</Box>
        <Box d={at(0.35)} hot size={64} style={mono0}>Sync</Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.65)} size={44}>メソッドの無い、<span style={{ color: C.fire }}>印だけ</span>のトレイト</Title>
    </Center>
  );
};

/* ---------- 2. Send ---------- */

const Ch2 = () => <ChapterCard no="2" title="Send・所有権を渡せる" sub="Send" />;

const SendScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>スレッド A の値</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.14)} size={42}>スレッド B へ</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.2)} size={40} color={C.dim}>所有権ごと移す</Title>
      <Gap h={40} />
      <Box d={at(0.35)} hot size={60} style={mono0}>Send</Box>
      <Gap h={40} />
      <Title d={at(0.7)} size={46}>Rust の型は、ほとんどが <Code>Send</Code></Title>
    </Center>
  );
};

const RcNot = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48}>例外: <span style={{ ...mono0, color: C.gold }}>Rc&lt;T&gt;</span></Title>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40}>スレッド A: 数 +1</Box>
        <Box d={at(0.34)} size={40}>スレッド B: 数 −1</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.4)} size={40} color={C.dim}>（同時に書き換えうる）</Title>
      <Gap h={30} />
      <Ok d={at(0.7)} ok={false} size={40}><Code>Rc&lt;T&gt;</Code> は <Code>Send</Code> でない</Ok>
    </Center>
  );
};

const RcFast = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30}>
        <Row gap={24}>
          <Box d={at(0.02)} hot size={42} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>Rc</Box>
          <Title d={at(0.05)} size={42}>1 つのスレッド用。速い</Title>
        </Row>
        <Row gap={24}>
          <Box d={at(0.4)} size={42} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>Arc</Box>
          <Title d={at(0.43)} size={42}>スレッドの間でも安全。その分の代償</Title>
        </Row>
      </Col>
    </Center>
  );
};

const L1614 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1614} steps={[{ lines: [6], at: at(0.02) }, { lines: [10], at: at(0.3) }, { lines: [11], at: at(0.55) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const RcErr = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-14・一部）" lines={wrap(pick("rc", [0, 2, 17]), 84)} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1600} bad={/^error|is not implemented|^  implemented for|Send/} />
    </Center>
  );
};

const Bound = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-14・続き）" lines={pick("rc", [23, 26, 27, 28, 29])} at={at(0.02)} perLine={at(0.04)} fontSize={32} width={1500} hot={/F: Send/} />
      <Gap h={40} />
      <Sticker delay={at(0.55)} size={38}>渡すクロージャは Send でなければならない</Sticker>
    </Center>
  );
};

const ArcOk = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>Rc</Box>
        <Arrow d={at(0.05)} />
        <Box d={at(0.08)} hot size={42} style={mono0}>Arc（Send）</Box>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（Listing 16-15）" lines={L("arc")} at={at(0.35)} perLine={at(0.05)} fontSize={30} width={1400} hot={/^Result/} />
    </Center>
  );
};

const Auto = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={40} style={mono0}>Send</Box>
        <Title d={at(0.04)} size={44}>＋</Title>
        <Box d={at(0.06)} size={40} style={mono0}>Send</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} hot size={40}>組み立てた型も <Code>Send</Code></Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.2)} size={40} color={C.dim}>（自動で付く）</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Ok d={at(0.55)} ok size={38}>基本の型</Ok>
        <Ok d={at(0.62)} ok={false} size={38}>生ポインタ（第 20 章）</Ok>
      </Row>
    </Center>
  );
};

/* ---------- 3. Sync ---------- */

const Ch3 = () => <ChapterCard no="3" title="Sync・いくつものスレッドから参照" sub="Sync" />;

const SyncScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={38}>スレッド A</Box>
        <Box d={at(0.04)} size={38}>スレッド B</Box>
        <Box d={at(0.06)} size={38}>スレッド C</Box>
      </Row>
      <Gap h={16} />
      <Arrow d={at(0.1)} down />
      <Gap h={16} />
      <Box d={at(0.14)} hot size={44}>同じ値を参照（<Code>Sync</Code>）</Box>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} size={46} style={mono0}>&amp;T が Send</Box>
        <Arrow d={at(0.64)} />
        <Box d={at(0.68)} hot size={46} style={mono0}>T は Sync</Box>
      </Row>
    </Center>
  );
};

const Auto2 = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok size={42}>基本の型は、みな <Code>Sync</Code></Ok>
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.35)} size={40} style={mono0}>Sync</Box>
        <Title d={at(0.37)} size={44}>＋</Title>
        <Box d={at(0.39)} size={40} style={mono0}>Sync</Box>
        <Arrow d={at(0.43)} />
        <Box d={at(0.47)} hot size={40}>組み立てた型も <Code>Sync</Code></Box>
      </Row>
    </Center>
  );
};

const NotSync = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44}><Code>Sync</Code> でない</Title>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.06)} ok={false} size={42}><Code>Rc&lt;T&gt;</Code></Ok>
        <Ok d={at(0.3)} ok={false} size={42}><Code>RefCell&lt;T&gt;</Code></Ok>
        <Ok d={at(0.34)} ok={false} size={42}><Code>Cell&lt;T&gt;</Code> の仲間</Ok>
      </Row>
      <Gap h={50} />
      <Box d={at(0.65)} size={40}>実行時の借用チェックが、スレッドに安全でない</Box>
    </Center>
  );
};

const RefCellCode = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.REFCELL} steps={[{ lines: [1], at: at(0.02) }, { lines: [6], at: at(0.35) }, { lines: [12], at: at(0.65) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const RefCellErr = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（RefCell に変えた版・一部）" lines={wrap(pick("refcell", [0, 2, 15, 17]), 84)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1600} bad={/^error|Sync|Arc<RefCell/} />
    </Center>
  );
};

const MutexSync = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Ok d={at(0.02)} ok size={48}><Code>Mutex&lt;T&gt;</Code> は <Code>Sync</Code></Ok>
      </Row>
      <Gap h={50} />
      <Row gap={20}>
        <Box d={at(0.4)} size={38}>スレッド</Box>
        <Box d={at(0.43)} size={38}>スレッド</Box>
        <Box d={at(0.46)} size={38}>スレッド</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={42}>共有できる</Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 手で実装するのは unsafe ---------- */

const Ch4 = () => <ChapterCard no="4" title="手で実装するのは unsafe" sub="unsafe" />;

const Manual = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.02)} hot size={56} style={mono0}>Send</Box>
        <Box d={at(0.05)} hot size={56} style={mono0}>Sync</Box>
      </Row>
      <Gap h={50} />
      <Col gap={26}>
        <Ok d={at(0.3)} ok size={40}>自動で付く。手で実装しなくていい</Ok>
        <Ok d={at(0.6)} ok size={40}>実装するメソッドも無い</Ok>
      </Col>
    </Center>
  );
};

const Unsafe = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>手で実装する</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={46} style={mono0}>unsafe</Box>
        <Title d={at(0.13)} size={36} color={C.dim}>（第 20 章）</Title>
      </Row>
      <Gap h={50} />
      <Box d={at(0.4)} size={40}>Send・Sync でない部品から型を作るなら、よく考える</Box>
      <Gap h={40} />
      <Sticker delay={at(0.75)} size={36}>詳しくは The Rustonomicon</Sticker>
    </Center>
  );
};

const Crates = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48}>並行処理の道具の多くは<span style={{ color: C.gold }}>クレート</span></Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={40}>標準ライブラリより速く進む</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.65)} hot size={40}>今のものを探す</Box>
      </Row>
    </Center>
  );
};

const Fearless = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>型システム</Box>
        <Title d={at(0.04)} size={44}>＋</Title>
        <Box d={at(0.06)} size={40}>借用チェッカー</Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.3)} ok={false} size={38}>データ競合</Ok>
        <Ok d={at(0.34)} ok={false} size={38}>無効な参照</Ok>
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={56} color={C.fire}>恐れずに、並行処理を</Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Send", "所有権を別のスレッドへ移せる", 0.02],
    ["Sync", "いくつものスレッドから参照できる", 0.3],
    ["unsafe", "自動で付く。手で付けるなら unsafe", 0.62],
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
        型に付く <Code>Send</Code> と <Code>Sync</Code> の印を
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={44}><Code>spawn</Code> などのトレイト境界が</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.6)} size={44}>コンパイルのときに確かめる</Box>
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
        次回：Future と async 構文
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  library: Library,
  marker: Marker,
  ch2: Ch2,
  send: SendScene,
  rcnot: RcNot,
  rcfast: RcFast,
  l1614: L1614,
  rcerr: RcErr,
  bound: Bound,
  arcok: ArcOk,
  auto: Auto,
  ch3: Ch3,
  sync: SyncScene,
  auto2: Auto2,
  notsync: NotSync,
  refcell: RefCellCode,
  refcellerr: RefCellErr,
  mutexsync: MutexSync,
  ch4: Ch4,
  manual: Manual,
  unsafe: Unsafe,
  crates: Crates,
  fearless: Fearless,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
