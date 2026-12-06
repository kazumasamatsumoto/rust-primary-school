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


/** 川の絵: 送り手 → チャネル → 受け手 */
const Pipe: React.FC<{ from: string; to: string; d: number; msg?: string }> = ({ from, to, d, msg = "🦆" }) => (
  <Row gap={24}>
    <Box d={d} hot size={44} style={mono0}>{from}</Box>
    <Title d={d + 0.04} size={44} color={C.fn}>〜〜 {msg} 〜〜→</Title>
    <Box d={d + 0.08} size={44} style={mono0}>{to}</Box>
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={44}>スレッド A</Box>
        <Box d={at(0.06)} size={44}>スレッド B</Box>
      </Row>
      <Title d={at(0.1)} size={40} color={C.dim}>（同時に進む）</Title>
      <Gap h={70} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={44}>スレッド A</Box>
        <Title d={at(0.64)} size={44} color={C.fire}>── 結果 ──→</Title>
        <Box d={at(0.68)} hot size={44}>スレッド B</Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={88}>
        Rust で、スレッドの間で
        <br />
        データを<span style={{ color: C.fire }}>受け渡す</span>には？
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
        第 16 章 Transfer Data Between Threads with Message Passing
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

/* ---------- 1. チャネルとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="チャネルとは" sub="channel" />;

const Slogan = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>スレッド</Box>
        <Title d={at(0.05)} size={40} color={C.fn}>⇄ メッセージ ⇄</Title>
        <Box d={at(0.08)} size={40}>スレッド</Box>
      </Row>
      <Gap h={60} />
      <Label d={at(0.3)}>Go のドキュメントの言葉</Label>
      <Gap h={16} />
      <Title d={at(0.36)} size={48}>
        「メモリを共有して通信するな。
        <br />
        <span style={{ color: C.gold }}>通信してメモリを共有せよ</span>」
      </Title>
    </Center>
  );
};

const River = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Title d={at(0.02)} size={40} color={C.dim}>上流</Title>
        <Title d={at(0.05)} size={52} color={C.fn}>〜〜〜 🦆 〜〜〜〜〜→</Title>
        <Title d={at(0.08)} size={40} color={C.dim}>下流</Title>
      </Row>
      <Gap h={70} />
      <Row gap={60}>
        <Col center gap={14}>
          <Box d={at(0.6)} hot size={48} style={mono0}>tx</Box>
          <Label d={at(0.62)}>送る側（transmitter）</Label>
        </Col>
        <Col center gap={14}>
          <Box d={at(0.7)} hot size={48} style={mono0}>rx</Box>
          <Label d={at(0.72)}>受け取る側（receiver）</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Closed = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>tx</Box>
        <Title d={at(0.04)} size={40} color={C.dim}>か</Title>
        <Box d={at(0.06)} size={44} style={mono0}>rx</Box>
        <Title d={at(0.08)} size={40}>が drop</Title>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} hot size={44}>チャネルが閉じる</Box>
      </Row>
    </Center>
  );
};

const Mpsc = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>
        <span style={{ ...mono0, color: C.gold }}>mpsc</span>
      </Title>
      <Gap h={16} />
      <Title d={at(0.06)} size={40} color={C.dim}>
        multiple producer, single consumer
      </Title>
      <Gap h={50} />
      <Row gap={40}>
        <Col gap={20}>
          <Box d={at(0.4)} size={40}>送り手 1</Box>
          <Box d={at(0.44)} size={40}>送り手 2</Box>
          <Box d={at(0.48)} size={40}>送り手 3</Box>
        </Col>
        <Diag d={at(0.55)} ch="⇉" />
        <Box d={at(0.6)} hot size={44}>受け手は 1 つ</Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. send で送り、recv で受け取る ---------- */

const Ch2 = () => <ChapterCard no="2" title="send で送り、recv で受け取る" sub="mpsc::channel" />;

const L1606 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1606} steps={[{ lines: [4], at: at(0.02) }]} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40} style={mono0}>(tx, rx)</Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} hot size={40}>送り手と受け手の組</Box>
      </Row>
    </Center>
  );
};

const E0282 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-6・一部）" lines={wrap(pick("channel", [0, 2, 3, 4, 5, 6]), 84)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} bad={/^error|cannot infer/} />
    </Center>
  );
};

const L1607 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1607} steps={[{ lines: [7], at: at(0.02) }, { lines: [9], at: at(0.35) }]} fontSize={30} width={1400} />
    </Center>
  );
};

const SendRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-7・一部）" lines={wrap(pick("send", [0, 2, 3, 4, 5, 6, 10, 11]), 84)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} hot={/^warning/} />
    </Center>
  );
};

const L1608 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center pb={240}>
      {f < at(0.62) ? (
        <CodePanel snippet={K.L1608} steps={[{ lines: [12], at: at(0.02) }, { lines: [13], at: at(0.45) }]} fontSize={26} width={1400} maxLines={14} />
      ) : (
        <Terminal title="手元の出力（Listing 16-8）" lines={L("recv")} at={at(0.64)} perLine={at(0.03)} fontSize={30} width={1400} hot={/^Got/} />
      )}
    </Center>
  );
};

const TryRecv = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44} style={{ ...mono0, minWidth: 300, textAlign: "center" }}>recv</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={40}>届くまで止まって待つ</Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={44} style={{ ...mono0, minWidth: 300, textAlign: "center" }}>try_recv</Box>
        <Arrow d={at(0.34)} />
        <Box d={at(0.38)} size={40}>待たずに、すぐ返る</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={40} color={C.dim}>
        try_recv なら、ほかの仕事をしながら、ときどき見に行ける
      </Title>
    </Center>
  );
};

/* ---------- 3. 送った値は、もう使えない ---------- */

const Ch3 = () => <ChapterCard no="3" title="送った値は、もう使えない" sub="ownership" />;

const L1609 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1609} steps={[{ lines: [9], at: at(0.02) }, { lines: [10], at: at(0.4) }]} fontSize={30} width={1400} maxLines={11} />
    </Center>
  );
};

const UseAfter = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-9・一部）" lines={wrap(pick("useafter", [0, 2, 3, 4, 5, 6, 7, 8, 9, 10]), 84)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} bad={/^error|moved here|after move/} />
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>送った先のスレッド</Box>
        <Title d={at(0.05)} size={40}>が、変える・捨てる <span style={{ color: C.fire }}>かもしれない</span></Title>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} hot size={42} style={mono0}>send(val)</Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} size={42}>所有権ごと、受け手へ</Box>
      </Row>
      <Gap h={40} />
      <Ok d={at(0.75)} ok size={40}>送ったあとに使うミスを、コンパイルで止める</Ok>
    </Center>
  );
};

/* ---------- 4. たくさん送る・送り手を増やす ---------- */

const Ch4 = () => <ChapterCard no="4" title="たくさん送る・送り手を増やす" sub="for received in rx" />;

const L1610 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1610} steps={[{ lines: [16, 17, 18, 19], at: at(0.02) }, { lines: [18], at: at(0.3) }, { lines: [22, 23, 24], at: at(0.65) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const MultiRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 16-10）" lines={only(L("multi"), /^\$|^Got/)} at={at(0.04)} perLine={at(0.08)} fontSize={30} width={1300} hot={/^Got/} />
      <Gap h={30} />
      <Sticker delay={at(0.5)} size={36}>手元で測ると、約 1 秒おきに 1 行</Sticker>
    </Center>
  );
};

const Iter = () => {
  const at = useAt();
  return (
    <Center>
      <Pipe from="tx" to="rx" d={at(0.02)} msg="String" />
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.35)} size={40}><Code>tx</Code> が drop</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={40}>チャネルが閉じる</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}><Code>for</Code> も終わる</Box>
      </Row>
    </Center>
  );
};

const L1611 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1611} steps={[{ lines: [11, 12], at: at(0.02) }, { lines: [21], at: at(0.3) }, { lines: [26, 35], at: at(0.55) }, { lines: [40, 41, 42], at: at(0.8) }]} fontSize={30} width={1400} maxLines={12} />
    </Center>
  );
};

const ProducersRun = () => {
  const at = useAt();
  const mine = ["hi", "from", "the", "thread"];
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Terminal title="手元の出力（Listing 16-11）" lines={only(L("producers"), /^\$|^Got/)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={800} hot={new RegExp(`^Got: (${mine.join("|")})$`)} />
        <Col gap={24}>
          <Box d={at(0.45)} hot size={36}><Code>tx1</Code> … hi from the thread</Box>
          <Box d={at(0.5)} size={36}><Code>tx</Code> … more messages for you</Box>
          <Gap h={10} />
          <Title d={at(0.7)} size={36} color={C.dim}>順番は、本文の例とも違った</Title>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["mpsc::channel", "tx と rx を作る", 0.02],
    ["send / recv", "送って、受け取る", 0.3],
    ["所有権", "送った値は、受け手へ移る", 0.62],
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
        チャネルを作る
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={44}><Code>tx.send</Code> で送る</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.6)} size={44}><Code>rx.recv</Code> で受け取る</Box>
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
        次回：状態を共有する並行処理
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  slogan: Slogan,
  river: River,
  closed: Closed,
  mpsc: Mpsc,
  ch2: Ch2,
  l1606: L1606,
  e0282: E0282,
  l1607: L1607,
  sendrun: SendRun,
  l1608: L1608,
  tryrecv: TryRecv,
  ch3: Ch3,
  l1609: L1609,
  useafter: UseAfter,
  why: Why,
  ch4: Ch4,
  l1610: L1610,
  multirun: MultiRun,
  iter: Iter,
  l1611: L1611,
  producersrun: ProducersRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
