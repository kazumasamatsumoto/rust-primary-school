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

/** メモリの箱を縦に並べた絵（Future の中身）。dim なら灰色（もう使えない場所） */
const Mem: React.FC<{ name: string; cells: string[]; d: number; dim?: boolean; hotIdx?: number }> = ({ name, cells, d, dim, hotIdx }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: pop(f, d) * (dim ? 0.45 : 1) }}>
      <div style={{ ...mono0, fontSize: 36, color: dim ? C.dim : C.fn }}>{name}</div>
      {cells.map((c, i) => (
        <div
          key={i}
          style={{
            ...mono0,
            fontSize: 36,
            minWidth: 300,
            textAlign: "center",
            padding: "14px 20px",
            borderRadius: 14,
            border: `3px solid ${i === hotIdx ? C.gold : C.line}`,
            background: C.panel,
            color: i === hotIdx ? C.gold : dim ? C.dim : C.text,
          }}
        >
          {c}
        </div>
      ))}
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={42} style={mono0}>Vec&lt;Box&lt;dyn Future&lt;Output = ()&gt;&gt;&gt;</Box>
      <Gap h={30} />
      <Arrow d={at(0.25)} down />
      <Gap h={20} />
      <Box d={at(0.3)} hot size={42} style={mono0}>trpl::join_all(futures).await</Box>
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={42}>cannot be unpinned</Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={76}>
        <span style={{ ...mono0, color: C.gold }}>Future</span> を <span style={{ ...mono0, color: C.gold }}>Vec</span> に入れて
        <br />
        <span style={mono0}>join_all</span> に渡すには、
        <br />
        <span style={{ color: C.fire }}>どうすればいい？</span>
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
        第 17 章 A Closer Look at the Traits for Async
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

/* ---------- 1. Future トレイト ---------- */

const Ch1 = () => <ChapterCard no="1" title="Future トレイト" sub="poll / Poll" />;

const FutureDef = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.FUTURE} steps={[{ lines: [29], at: at(0.02) }, { lines: [30], at: at(0.3) }, { lines: [32], at: at(0.6) }]} fontSize={34} width={1700} />
    </Center>
  );
};

const PollDef = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.POLL} steps={[{ lines: [47], at: at(0.02) }, { lines: [48], at: at(0.3) }, { lines: [49], at: at(0.65) }]} fontSize={44} width={1000} />
    </Center>
  );
};

const OptionLike = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["Option", "None", "値が無い", 0.02],
    ["Poll", "Pending", "あとで、また聞いて", 0.45],
  ];
  return (
    <Center>
      <Col gap={40}>
        {rows.map(([k, c, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} size={40} style={{ ...mono0, minWidth: 220, textAlign: "center", padding: "12px 24px" }}>{k}</Box>
            <Box d={at(d + 0.04)} hot={k === "Poll"} size={40} style={{ ...mono0, minWidth: 280, textAlign: "center", padding: "12px 24px" }}>{c}</Box>
            <Title d={at(d + 0.08)} size={44}>{v}</Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const AwaitPoll = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48} style={mono0}>.await</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={44} style={mono0}>poll()</Box>
      </Row>
      <Gap h={50} />
      <Row gap={40}>
        <Box d={at(0.4)} size={40}><Code>Ready</Code> → 先へ</Box>
        <Box d={at(0.5)} size={40}><Code>Pending</Code> → また聞く ↺</Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.75)} size={44}>ループが要る</Sticker>
    </Center>
  );
};

const Runtime = () => {
  const at = useAt();
  const futs = ["Future A", "Future B", "Future C"];
  return (
    <Center>
      <Box d={at(0.02)} hot size={46}>ランタイム</Box>
      <Gap h={30} />
      <Arrow d={at(0.3)} down />
      <Gap h={20} />
      <Row gap={30}>
        {futs.map((v, i) => (
          <Box key={v} d={at(0.35 + i * 0.1)} size={40} style={mono0}>{v}</Box>
        ))}
      </Row>
      <Gap h={40} />
      <Label d={at(0.7)}>切り替えながら、順に poll する</Label>
    </Center>
  );
};


/* ---------- 2. Pin と Unpin ---------- */

const Ch2 = () => <ChapterCard no="2" title="Pin と Unpin" sub="pin! / Unpin" />;

const L1723 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1723} steps={[{ lines: [48, 49], at: at(0.02) }, { lines: [51], at: at(0.6) }]} fontSize={34} width={1600} />
    </Center>
  );
};


const E0277 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-23・一部）" lines={wrap(pick("e0277", [2, 3, 5, 6, 10, 11]), 84)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1700} hot={/pin!/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={40}><Code>dyn Future</Code> は <Code>Unpin</Code> を実装していない</Ok>
    </Center>
  );
};

const SelfRef = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Mem name="fut1" cells={["0", "1", "& ↑ 1 を指す"]} d={at(0.1)} hotIdx={2} />
        <Col gap={20}>
          <Box d={at(0.02)} size={40}>async ブロック</Box>
          <Arrow d={at(0.06)} down />
          <Box d={at(0.08)} size={40}>状態機械</Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Label d={at(0.6)}>自分自身を指す参照（本文の図 17-4 を簡単にした絵）</Label>
    </Center>
  );
};

const Move = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Mem name="fut1（古い場所）" cells={["?", "?", "?"]} d={at(0.02)} dim />
        <Arrow d={at(0.15)} />
        <Mem name="fut2（動かした先）" cells={["0", "1", "& ← fut1 を指す"]} d={at(0.2)} hotIdx={2} />
      </Row>
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={40}>参照が、もう使えない場所を指したまま</Ok>
    </Center>
  );
};

const PinScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44} style={mono0}>Pin</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={44} style={mono0}>Box</Box>
        <Arrow d={at(0.18)} />
        <Frame d={at(0.22)} title="固定（動かない）">
          <Box d={at(0.26)} size={40} style={mono0}>fut</Box>
        </Frame>
      </Row>
      <Gap h={50} />
      <Row gap={40}>
        <Ok d={at(0.65)} ok size={38}><Code>Box</Code> は動いてもいい</Ok>
        <Ok d={at(0.72)} ok={false} size={38}>中身は動かせない</Ok>
      </Row>
    </Center>
  );
};

const UnpinScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48} style={mono0}>Unpin</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={44}>動かしても安全、という印</Box>
      </Row>
      <Gap h={60} />
      <Frame d={at(0.5)} color={C.fn} title="マーカートレイト（中身が無い）">
        <Row gap={20}>
          <Chip v="Send" d={at(0.55)} />
          <Chip v="Sync" d={at(0.6)} />
          <Chip v="Unpin" d={at(0.65)} hot />
        </Row>
      </Frame>
    </Center>
  );
};

const Most = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        {["i32", "bool", "String", "Vec<String>"].map((v, i) => (
          <Ok key={v} d={at(0.02 + i * 0.08)} ok size={38}><Code>{v}</Code></Ok>
        ))}
      </Row>
      <Gap h={20} />
      <Label d={at(0.35)}>自動で Unpin</Label>
      <Gap h={50} />
      <Ok d={at(0.6)} ok={false} size={40}>自分を指す参照がある型（async ブロックなど）</Ok>
    </Center>
  );
};

const L1724 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1724PIN} highlight={[17]} at={at(0.04)} fontSize={36} width={1200} />
      <Gap h={30} />
      <CodePanel snippet={K.L1724VEC} highlight={[62]} at={at(0.55)} fontSize={36} width={1400} />
    </Center>
  );
};

const PinRun = () => <T k="pin" title="手元の出力（Listing 17-24）" size={30} hot={/received/} per={0.03} />;

const Rare = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>Pin と Unpin が本当に要るのは</Title>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.15)} hot size={44}>ライブラリを作るとき</Box>
        <Box d={at(0.25)} hot size={44}>ランタイムを作るとき</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.65)}>ふだんは、エラーに出たら思い出せばいい</Label>
    </Center>
  );
};

/* ---------- 3. Stream トレイト ---------- */

const Ch3 = () => <ChapterCard no="3" title="Stream トレイト" sub="poll_next" />;

const StreamDef = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.STREAM} steps={[{ lines: [462, 463], at: at(0.02) }, { lines: [465], at: at(0.6) }]} fontSize={38} width={1300} />
    </Center>
  );
};

const Nested = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="Poll（外）　もうできたか">
        <Frame d={at(0.4)} color={C.fn} title="Option（内）　まだ続くか">
          <Box d={at(0.5)} hot size={40} style={mono0}>Self::Item</Box>
        </Frame>
      </Frame>
    </Center>
  );
};

const StreamExtScene = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.STREAMEXT} steps={[{ lines: [13], at: at(0.02) }, { lines: [14], at: at(0.3) }]} fontSize={32} width={1300} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.6)} size={38} style={mono0}>impl Stream</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={38}><Code>StreamExt</Code> の道具が使える</Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 手元で試した ---------- */

const Ch4 = () => <ChapterCard no="4" title="手元で試した" sub="Unpin / Box::pin" />;

const UnpinCode = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.UNPIN} steps={[{ lines: [1], at: at(0.02) }, { lines: [4, 5], at: at(0.4) }, { lines: [7, 8, 9, 10], at: at(0.65) }]} fontSize={30} width={1300} />
    </Center>
  );
};

const UnpinRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない・一部）" lines={wrap(pick("unpin", [0, 2, 3, 5, 6, 18]), 84)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1700} />
      <Gap h={36} />
      <Row gap={30}>
        <Ok d={at(0.55)} ok size={38}><Code>String</Code> は Unpin</Ok>
        <Ok d={at(0.65)} ok={false} size={38}>async ブロックは Unpin でない</Ok>
      </Row>
    </Center>
  );
};

const BoxPin = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.BOXPIN} highlight={[43, 44]} at={at(0.3)} fontSize={34} width={1650} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} size={38} style={mono0}>Box::new</Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={38} style={mono0}>Box::pin</Box>
      </Row>
    </Center>
  );
};

const BoxPinRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない）" lines={L("boxpin")} at={at(0.04)} perLine={at(0.03)} fontSize={25} width={1300} hot={/received/} />
      <Gap h={30} />
      <Box d={at(0.6)} hot size={40}><Code>pin!</Code> のときと同じ出力</Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Future", "poll で進む（Ready / Pending）", 0.02],
    ["Pin", "中の値を動かさない", 0.3],
    ["Stream", "Poll の中に Option", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 260, textAlign: "center", padding: "12px 24px" }}>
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
        <Box d={at(0.06)} size={44}><Code>pin!</Code> で固定</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={44}><Code>Pin</Code> に包んで <Code>Vec</Code> へ</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={40} style={mono0}>Vec&lt;Pin&lt;&amp;mut dyn Future&lt;Output = ()&gt;&gt;&gt;</Box>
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
        次回：Future・タスク・スレッド ― どう使い分ける？
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  future: FutureDef,
  poll: PollDef,
  option: OptionLike,
  await: AwaitPoll,
  runtime: Runtime,
  ch2: Ch2,
  l1723: L1723,
  e0277: E0277,
  selfref: SelfRef,
  move: Move,
  pin: PinScene,
  unpin: UnpinScene,
  most: Most,
  l1724: L1724,
  pinrun: PinRun,
  rare: Rare,
  ch3: Ch3,
  stream: StreamDef,
  nested: Nested,
  streamext: StreamExtScene,
  ch4: Ch4,
  unpincode: UnpinCode,
  unpinrun: UnpinRun,
  boxpin: BoxPin,
  boxpinrun: BoxPinRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
