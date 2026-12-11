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

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={mono0}>{children}</span>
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
const Ok: React.FC<{ children: React.ReactNode; d: number; ok: boolean; size?: number }> = ({ children, d, ok, size = 38 }) => (
  <Box d={d} size={size} style={{ borderColor: ok ? "#4ade80" : C.red }}>
    <span style={{ color: ok ? "#4ade80" : C.red, marginRight: 16 }}>{ok ? "○" : "✕"}</span>
    {children}
  </Box>
);
/** 1 行ずつ並べるリスト */
const List: React.FC<{ items: [string, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.06, size = 40 }) => (
  <Col gap={18}>
    {items.map(([t, hot], i) => (
      <Box key={t} d={d + i * step} hot={hot} size={size} style={{ padding: "14px 30px" }}>
        <span style={{ color: hot ? "#111" : C.fire, marginRight: 20, ...mono0 }}>{i + 1}</span>
        {t}
      </Box>
    ))}
  </Col>
);
/** 小さな札（スレッドの番号など） */
const Chip: React.FC<{ v: string; d: number; hot?: boolean; bad?: boolean }> = ({ v, d, hot, bad }) => (
  <Box d={d} hot={hot} size={32} style={{ ...mono0, padding: "10px 18px", minWidth: 40, textAlign: "center", ...(bad ? { borderColor: C.red, color: C.red } : {}) }}>
    {v}
  </Box>
);
/** コマンドの行を除いた、結果の行だけ */
const res = (k: keyof typeof LOGS, i = 0) => B(k, i).slice(1);
const pickB = (k: keyof typeof LOGS, i: number, idx: number[]) => idx.map((j) => LOGS[k][i][j]);
/** curl を 3 回送った記録を、コマンドと結果で並べる（3 回目は結果の 1 行目だけ） */
const curls = (k: "hang" | "l2125" | "l2123run") => [...B(k, 1), ...B(k, 2), B(k, 3)[0], B(k, 3)[1]];

/* ---------- 導入 ---------- */
const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={44} color={C.dim}>ctrl-C で止める</Title>
          <Terminal title="手元の出力（curl）" lines={wrap(res("ctrlc", 1), 40)} at={at(0.06)} perLine={at(0.06)} fontSize={30} width={720} bad={/Empty reply|000/} />
        </Col>
        <Col gap={20} center>
          <Title d={at(0.4)} size={44} color={C.gold}>Drop で止める</Title>
          <Terminal title="手元の出力（サーバー・一部）" lines={pickB("l2125", 0, [4, 5, 6, 7, 9, 10, 11, 12, 13])} at={at(0.42)} perLine={at(0.04)} fontSize={28} width={820} hot={/disconnected/} />
        </Col>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.2)} size={48} style={{ color: C.red }}>途中で切れる</Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={48}>仕事を終えてから止まる</Box>
      </Row>
    </Center>
  );
};
const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={100}>
        サーバーを止めるとき、
        <br />
        途中の仕事を終わらせるには？
      </Title>
    </Center>
  );
};
const AnswerBody: React.FC<{ d: number }> = ({ d }) => {
  const at = useAt();
  return (
    <>
      <Row gap={24}>
        <Box d={at(d)} size={46}><Code>Drop</Code> で送り口を捨てる</Box>
        <Arrow d={at(d + 0.12)} />
        <Box d={at(d + 0.15)} size={46}>チャネルが閉じる</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(d + 0.4)} hot size={56}>各 Worker のスレッドを <Code>join</Code> で待つ</Box>
    </>
  );
};
const Answer1st = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.fire}>
        先に答え
      </Title>
      <Gap h={40} />
      <AnswerBody d={0.1} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>
        この動画で分かること
      </Title>
      <Gap h={40} />
      <List items={[["Drop で join する"], ["止まらない理由"], ["チャネルを閉じる"]]} d={at(0.15)} step={0.12} size={48} />
    </Center>
  );
};
/* ---------- 1 ---------- */
const Ch1 = () => <ChapterCard no="1" title="Drop で join する" sub="impl Drop for ThreadPool" />;
const CtrlC = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（サーバー・一部）" lines={pickB("ctrlc", 0, [0, 20, 21, 22, 23])} at={at(0.04)} perLine={at(0.05)} fontSize={26} width={860} bad={/\^C/} />
        <Terminal title="手元の出力（curl）" lines={wrap(B("ctrlc", 1), 40)} at={at(0.25)} perLine={at(0.06)} fontSize={26} width={680} bad={/Empty reply|000/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.3)} ok={false} size={38}>返事が来ない（Empty reply）</Ok>
        <Ok d={at(0.65)} ok={false} size={38}>ほかのスレッドも途中で止まる</Ok>
      </Row>
    </Center>
  );
};
const L2122 = () => {
  const at = useAt();
  return (
    <Center pb={300}>
      <CodePanel snippet={K.L2122} steps={[{ lines: [48, 49], at: at(0.04) }, { lines: [50], at: at(0.35) }, { lines: [53], at: at(0.6) }]} fontSize={34} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} size={38}>プールが捨てられる</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} size={38} style={mono0}>drop</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.6)} hot size={38}><Code>join</Code> … 終わるまで待つ</Box>
      </Row>
    </Center>
  );
};
const E0507 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Terminal title="手元の出力（一部）" lines={wrap(pickB("l2122", 0, [0, 2, 5, 6, 10]), 74)} at={at(0.04)} perLine={at(0.05)} fontSize={26} width={1500} bad={/^error|\^/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38}><Code>join(self)</Code> … 所有権を取る</Box>
        <Box d={at(0.6)} size={38} style={{ borderColor: C.red }}><Code>&mut self.workers</Code> … 借りているだけ</Box>
      </Row>
    </Center>
  );
};
const OptionScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={40} style={mono0}>Option&lt;JoinHandle&lt;()&gt;&gt;</Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.16)} size={40} style={mono0}>take()</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} size={40} style={mono0}>Some → None</Box>
      </Row>
      <Gap h={50} />
      <Col gap={20} center>
        <Ok d={at(0.35)} ok={false} size={38}>いつもあるものを Option で包む</Ok>
        <Ok d={at(0.6)} ok={false} size={38}>使うところが全部 Option の相手になる</Ok>
      </Col>
    </Center>
  );
};
const Drain = () => {
  const at = useAt();
  return (
    <Center pb={330}>
      <CodePanel snippet={K.NL04} steps={[{ lines: [50], at: at(0.04) }, { lines: [53], at: at(0.4) }]} fontSize={30} width={1300} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.2)} size={36}><Code>drain(..)</Code> … 全部取り出す（持ち主ごと）</Box>
        <Terminal title="手元の出力" lines={pickB("nl04", 0, [0, 2])} at={at(0.65)} perLine={at(0.05)} fontSize={24} width={760} hot={/Finished/} />
      </Row>
    </Center>
  );
};
const Panic2 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={40}>panic</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={40} style={mono0}>drop</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} size={40} style={mono0}>unwrap で panic</Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={40} style={{ borderColor: C.red, color: C.red }}>二重パニック ＝ すぐ落ちる</Box>
      </Row>
      <Gap h={60} />
      <Box d={at(0.7)} hot size={40}>例ならよい。本番のコードには勧めない</Box>
    </Center>
  );
};
/* ---------- 2 ---------- */
const Ch2 = () => <ChapterCard no="2" title="止まらない理由" sub="loop は終わらない" />;
const L2125 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <Row gap={30}>
        <CodePanel snippet={K.L2125} steps={[{ lines: [15], at: at(0.04) }, { lines: [23, 24], at: at(0.6) }]} fontSize={24} width={1150} maxLines={14} />
        <Col gap={24} center>
          <Box d={at(0.3)} size={32}><Code>take(2)</Code> …<br />最初の 2 つだけ</Box>
          <Box d={at(0.65)} hot size={32}>ループを抜ける<br />→ <Code>pool</Code> が捨てられる</Box>
        </Col>
      </Row>
    </Center>
  );
};
const LoopScene = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.NL04W} steps={[{ lines: [67], at: at(0.04) }, { lines: [68], at: at(0.3) }]} fontSize={24} width={1200} maxLines={15} />
        <Col gap={20} center>
          <Box d={at(0.2)} size={30} style={mono0}>loop … ずっと</Box>
          <Box d={at(0.35)} size={30} style={mono0}>recv … 次の仕事を待つ</Box>
          <Box d={at(0.6)} size={30} style={{ borderColor: C.red, color: C.red }}>join … 終わらない</Box>
        </Col>
      </Row>
    </Center>
  );
};
const Hang = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（サーバー・一部）" lines={pickB("hang", 0, [0, 3, 4, 5, 6])} at={at(0.04)} perLine={at(0.05)} fontSize={28} width={720} bad={/Shutting down worker 0/} />
        <Terminal title="手元の出力（curl）" lines={wrap(curls("hang"), 44)} at={at(0.35)} perLine={at(0.04)} fontSize={24} width={800} bad={/timed out|^000/} />
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={44}>
        <span style={{ color: C.red }}>worker 0 の join</span> で、ずっと待ったまま
      </Title>
    </Center>
  );
};
/* ---------- 3 ---------- */
const Ch3 = () => <ChapterCard no="3" title="チャネルを閉じる" sub="drop(self.sender.take())" />;
const L2123 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.L2123S} steps={[{ lines: [9], at: at(0.04) }]} fontSize={26} width={700} />
        <CodePanel snippet={K.L2123D} steps={[{ lines: [62], at: at(0.3) }]} fontSize={26} width={800} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={38}>送り口を捨てる</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={38}>チャネルが閉じる</Box>
      </Row>
    </Center>
  );
};
const L2123Run = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2123W} steps={[{ lines: [82], at: at(0.04) }]} fontSize={32} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（サーバー・一部）" lines={pickB("l2123run", 0, [7, 8, 16, 17])} at={at(0.3)} perLine={at(0.06)} fontSize={28} width={1300} bad={/panicked|Err/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.15)} size={36}>閉じる → <Code>recv</Code> が <Code>Err</Code></Box>
        <Ok d={at(0.45)} ok={false} size={36}><Code>unwrap</Code> で panic</Ok>
      </Row>
    </Center>
  );
};
const L2124 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2124} steps={[{ lines: [72], at: at(0.04) }, { lines: [80, 81, 82], at: at(0.2) }]} fontSize={22} width={1100} maxLines={17} />
        <Col gap={20} center>
          <Box d={at(0.25)} size={32} style={mono0}>Err → break</Box>
          <Arrow d={at(0.45)} down />
          <Box d={at(0.5)} size={32}>スレッドが終わる</Box>
          <Arrow d={at(0.6)} down />
          <Box d={at(0.65)} hot size={32}><Code>join</Code> が返る</Box>
        </Col>
      </Row>
    </Center>
  );
};
const Run2125 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（curl）" lines={wrap(curls("l2125"), 40)} at={at(0.04)} perLine={at(0.03)} fontSize={22} width={640} bad={/Failed|^000/} hot={/^200/} />
        <Terminal title="手元の出力（サーバー）" lines={B("l2125", 0)} at={at(0.35)} perLine={at(0.03)} fontSize={24} width={880} hot={/disconnected|Shutting down worker/} />
      </Row>
    </Center>
  );
};
const Order = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（サーバー・一部）" lines={pickB("l2125", 0, [4, 5, 6, 7, 8, 9, 10, 11])} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1100} hot={/Worker 0|worker 0/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34}>worker 0 の <Code>join</Code> で待つ</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={34}>Worker 0 が残りの仕事</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={34}>止まってから、次の <Code>join</Code></Box>
      </Row>
    </Center>
  );
};
/* ---------- まとめ ---------- */
const More = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>
        この先は、自分で
      </Title>
      <Gap h={40} />
      <List items={[["ドキュメントとテストを足す"], ["unwrap をちゃんとしたエラー処理に"], ["crates.io のスレッドプールと比べる"]]} d={at(0.15)} step={0.25} size={44} />
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["閉じる", "drop(self.sender.take())", C.fn, 0.04],
    ["抜ける", "Err(_) => break", C.gold, 0.3],
    ["待つ", "drain(..) して join", C.fire, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={30}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 220 }}>
              <Title d={at(d)} size={48} color={color}>{h}</Title>
            </div>
            <Box d={at(d + 0.04)} size={38} style={mono0}>{code}</Box>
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
      <Gap h={40} />
      <AnswerBody d={0.1} />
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
        The Rust Programming Language 第 21 章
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
      <Sticker delay={at(0.4)} size={44} color={C.fire}>
        本はこれで最後まで。見てくれてありがとう
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  answer1st: Answer1st,
  map: MapScene,
  ch1: Ch1,
  ctrlc: CtrlC,
  l2122: L2122,
  e0507: E0507,
  option: OptionScene,
  drain: Drain,
  panic2: Panic2,
  ch2: Ch2,
  l2125: L2125,
  loop: LoopScene,
  hang: Hang,
  ch3: Ch3,
  l2123: L2123,
  l2123run: L2123Run,
  l2124: L2124,
  run2125: Run2125,
  order: Order,
  more: More,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
