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


/** パターンの形を表す札（斜体の PATTERN など、本文の書式を絵で出す） */
const Slot: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={36} style={{ ...mono0, padding: "12px 22px", fontStyle: "italic" }}>
    {v}
  </Box>
);
const Kw: React.FC<{ v: string; d: number; color?: string; size?: number }> = ({ v, d, color = C.text, size = 44 }) => (
  <Title d={d} size={size} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);

/** 最初の行（$ cargo run）と最後の行（プログラムの出力）だけ */
const ends = (k: keyof typeof LOGS) => [LOGS[k][0][0], LOGS[k][0][LOGS[k][0].length - 1]];
/** コードと出力を横に並べる */
const Pair: React.FC<{ snippet: typeof K.L2110; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
  <Row gap={30}>
    <CodePanel snippet={snippet} steps={marks} fontSize={cs} width={cw} maxLines={maxLines} />
    <Terminal title={title} lines={lines} at={tAt} perLine={per} fontSize={ts} width={tw} hot={hot} />
  </Row>
);

/** 1 行ずつ並べるリスト（5 つの力など） */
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

/** 最後の行（プログラムの出力）から n 行 */
const tail = (k: keyof typeof LOGS, n: number) => [LOGS[k][0][0], ...LOGS[k][0].slice(-n)];

/** 1 つのブロック（n 番目のコマンド）から、正規表現に合う行だけ */
const blk = (k: keyof typeof LOGS, i: number, re?: RegExp) => (re ? B(k, i).filter((l) => re.test(l)) : B(k, i));

/** コマンドの行を除いた、結果の行だけ */
const res = (k: keyof typeof LOGS, i = 0) => B(k, i).slice(1);
const pickB = (k: keyof typeof LOGS, i: number, idx: number[]) => idx.map((j) => LOGS[k][i][j]);
const WORKERS = ["Worker 0", "Worker 1", "Worker 2", "Worker 3"];

/* ---------- 導入 ---------- */
const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={40}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={44} color={C.dim}>1 スレッド</Title>
          <Terminal title="手元の出力（curl・一部）" lines={res("l2110c")} at={at(0.06)} perLine={at(0.06)} fontSize={36} width={760} bad={/^\/ +200/} />
        </Col>
        <Col gap={20} center>
          <Title d={at(0.4)} size={44} color={C.gold}>スレッドプール</Title>
          <Terminal title="手元の出力（curl・一部）" lines={res("l2120c", 1)} at={at(0.42)} perLine={at(0.06)} fontSize={36} width={760} hot={/^\/ +200/} />
        </Col>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={52} style={{ ...mono0, color: C.red }}>4.13 秒</Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={52} style={mono0}>1 ミリ秒未満</Box>
      </Row>
    </Center>
  );
};
const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={100}>
        遅いリクエストがあっても、
        <br />
        ほかをすぐ返すには？
      </Title>
    </Center>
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
      <Row gap={24}>
        <Box d={at(0.1)} size={48}>決まった数のスレッド</Box>
        <Title d={at(0.25)} size={48}>＋</Title>
        <Box d={at(0.3)} size={48}>チャネルで仕事を配る</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.55)} hot size={60}>スレッドプール</Box>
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
      <List items={[["遅いリクエスト"], ["ThreadPool の形"], ["チャネルで仕事を配る"]]} d={at(0.15)} step={0.12} size={48} />
    </Center>
  );
};
/* ---------- 1 ---------- */
const Ch1 = () => <ChapterCard no="1" title="遅いリクエスト" sub="/sleep" />;
const L2110 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2110} steps={[{ lines: [33, 34, 35], at: at(0.04) }, { lines: [31], at: at(0.3) }]} fontSize={34} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={38} style={mono0}>if</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={38} style={mono0}>match（3 通り）</Box>
        <Box d={at(0.6)} hot size={38} style={mono0}>&request_line[..]</Box>
      </Row>
    </Center>
  );
};
const Run2110 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={24}>
        <Box d={at(0.04)} size={40} style={mono0}>/sleep</Box>
        <Title d={at(0.1)} size={36} color={C.dim}>の 1 秒あとに</Title>
        <Box d={at(0.15)} size={40} style={mono0}>/</Box>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（curl・一部）" lines={res("l2110c")} at={at(0.25)} perLine={at(0.08)} fontSize={44} width={1100} bad={/^\/ +200/} />
      <Gap h={40} />
      <Title d={at(0.55)} size={48}>
        / も、<span style={{ color: C.red }}>/sleep が終わるまで</span>待った
      </Title>
    </Center>
  );
};
const Pool = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Title d={at(0.04)} size={36} color={C.dim}>来た仕事</Title>
          <Seq items={["仕事", "仕事", "仕事"]} d={at(0.06)} size={34} />
        </Col>
        <Arrow d={at(0.2)} />
        <Frame d={at(0.25)} title="スレッドプール（4 つ）">
          <Row gap={16}>
            {["0", "1", "2", "3"].map((v, i) => (
              <Chip key={v} v={`スレッド ${v}`} d={at(0.3 + i * 0.04)} hot={i === 0} />
            ))}
          </Row>
        </Frame>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={38}>空いている 1 つが受け持つ</Box>
        <Box d={at(0.7)} hot size={38}>数を決めておく ＝ 尽きない</Box>
      </Row>
    </Center>
  );
};
const L2111 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2111} steps={[{ lines: [16, 17, 18], at: at(0.04) }]} fontSize={28} width={900} />
        <Terminal title="手元の出力（curl・一部）" lines={res("l2111c")} at={at(0.25)} perLine={at(0.06)} fontSize={34} width={620} hot={/^\/ +200/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.35)} ok size={38}>/ はすぐ返る</Ok>
        <Ok d={at(0.6)} ok={false} size={38}>スレッドが際限なく増える</Ok>
      </Row>
    </Center>
  );
};
/* ---------- 2 ---------- */
const Ch2 = () => <ChapterCard no="2" title="ThreadPool の形" sub="コンパイラ駆動開発" />;
const L2112 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.L2112} steps={[{ lines: [12], at: at(0.04) }, { lines: [17, 18, 19], at: at(0.25) }]} fontSize={26} width={820} />
        <Terminal title="手元の出力（一部）" lines={wrap(pickB("l2112", 0, [0, 2, 5, 6]), 44)} at={at(0.5)} perLine={at(0.04)} fontSize={26} width={800} bad={/error|\^/} />
      </Row>
      <Gap h={30} />
      <Box d={at(0.15)} hot size={38}>先に、使う側を書く</Box>
    </Center>
  );
};
const Cdd = () => {
  const at = useAt();
  const lines = [LOGS.l2112[0][2], LOGS.nl01[0][2], LOGS.nl02[0][10], LOGS.nl03[0][15]];
  return (
    <Center pb={240}>
      <Row gap={20}>
        <Box d={at(0.04)} size={36} style={mono0}>struct ThreadPool;</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={36} style={mono0}>fn new</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} size={36} style={mono0}>fn execute</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} hot size={36}>通る</Box>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（cargo check を 4 回・一部）" lines={wrap(lines, 66)} at={at(0.1)} perLine={at(0.06)} fontSize={28} width={1400} bad={/^error/} hot={/Finished/} />
    </Center>
  );
};
const Execute = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.SPAWN} steps={[{ lines: [262, 263], at: at(0.04) }]} fontSize={26} width={800} />
        <CodePanel snippet={K.NL03} steps={[{ lines: [14], at: at(0.25) }]} fontSize={26} width={800} />
      </Row>
      <Gap h={40} />
      <Col gap={16}>
        <Box d={at(0.35)} size={32}><Code>FnOnce</Code> … 1 回だけ呼ぶ</Box>
        <Box d={at(0.6)} size={32}><Code>Send</Code> … スレッドをまたいで渡す</Box>
        <Box d={at(0.7)} size={32}><Code>'static</Code> … いつまでかかるか分からない</Box>
      </Col>
    </Center>
  );
};
const Nl03Run = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（一部）" lines={pickB("nl03", 0, [0, 15])} at={at(0.04)} perLine={at(0.06)} fontSize={28} width={860} hot={/Finished/} />
        <Terminal title="手元の出力（curl）" lines={B("nl03c", 0)} at={at(0.25)} perLine={at(0.08)} fontSize={28} width={700} bad={/reset/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.15)} ok size={38}>コンパイルは通る</Ok>
        <Ok d={at(0.45)} ok={false} size={38}>でも、何もしない</Ok>
      </Row>
    </Center>
  );
};
const L2113 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2113} steps={[{ lines: [13], at: at(0.04) }]} fontSize={34} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（new(0) にして cargo run・一部）" lines={[...B("zero", 0), ...pickB("zero", 1, [0, 22, 23])]} at={at(0.4)} perLine={at(0.05)} fontSize={28} width={1300} bad={/panicked|assertion/} />
    </Center>
  );
};
const L2115 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2115} steps={[{ lines: [24, 25], at: at(0.04) }, { lines: [41, 42, 43], at: at(0.4) }, { lines: [48], at: at(0.7) }]} fontSize={26} width={1000} maxLines={12} />
        <Frame d={at(0.2)} title="ThreadPool">
          <Col gap={14}>
            {WORKERS.map((w, i) => (
              <Box key={w} d={at(0.25 + i * 0.04)} size={30} style={{ ...mono0, padding: "10px 22px" }}>
                {w}<span style={{ color: C.dim }}> ＝ id ＋ スレッド</span>
              </Box>
            ))}
          </Col>
        </Frame>
      </Row>
    </Center>
  );
};
/* ---------- 3 ---------- */
const Ch3 = () => <ChapterCard no="3" title="チャネルで仕事を配る" sub="Arc<Mutex<Receiver>>" />;
const Channel = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={38} style={mono0}>execute</Box>
        <Arrow d={at(0.1)} />
        <Col gap={10} center>
          <Box d={at(0.14)} hot size={38} style={mono0}>sender</Box>
          <Title d={at(0.16)} size={28} color={C.dim}>プールが持つ</Title>
        </Col>
        <Title d={at(0.25)} size={34} color={C.fn}>━ チャネル ━▶</Title>
        <Col gap={10} center>
          <Box d={at(0.3)} hot size={38} style={mono0}>receiver</Box>
          <Title d={at(0.32)} size={28} color={C.dim}>Worker が持つ</Title>
        </Col>
        <Arrow d={at(0.4)} />
        <Col gap={10}>
          {WORKERS.map((w, i) => (
            <Chip key={w} v={w} d={at(0.45 + i * 0.04)} />
          ))}
        </Col>
      </Row>
    </Center>
  );
};
const L2117 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L2117} steps={[{ lines: [25], at: at(0.04) }, { lines: [30], at: at(0.2) }]} fontSize={21} width={1300} />
      <Gap h={20} />
      <Terminal title="手元の出力（一部）" lines={pickB("l2117", 0, [2, 8, 9, 10, 11])} at={at(0.3)} perLine={at(0.05)} fontSize={20} width={1500} bad={/error|value moved/} />
      <Gap h={20} />
      <Box d={at(0.7)} hot size={32}>受け口は 1 つだけ（複数の送り手・1 つの受け手）</Box>
    </Center>
  );
};
const L2118 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2118} steps={[{ lines: [33], at: at(0.04) }, { lines: [38], at: at(0.6) }]} fontSize={30} width={1300} />
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.15)} size={38}><Code>Arc</Code> … 持ち主を増やす</Box>
        <Box d={at(0.35)} size={38}><Code>Mutex</Code> … 一度に 1 つだけ</Box>
        <Box d={at(0.6)} hot size={38} style={mono0}>Arc::clone</Box>
      </Row>
    </Center>
  );
};
const L2119 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.JOB} highlight={[14]} at={at(0.04)} fontSize={36} width={1300} />
      <Gap h={24} />
      <CodePanel snippet={K.L2119} steps={[{ lines: [47], at: at(0.4) }, { lines: [49], at: at(0.6) }]} fontSize={32} width={1300} />
    </Center>
  );
};
const L2120 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2120} steps={[{ lines: [58], at: at(0.04) }, { lines: [59], at: at(0.25) }, { lines: [63], at: at(0.7) }]} fontSize={25} width={1300} maxLines={10} />
      <Gap h={30} />
      <Row gap={20}>
        <Box d={at(0.3)} size={34} style={mono0}>lock</Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={34} style={mono0}>recv（待つ）</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={34} style={mono0}>job()</Box>
      </Row>
    </Center>
  );
};
const Run2120 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（サーバー・一部）" lines={only(B("l2120", 0), /^\$|^Worker/)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={760} hot={/Worker [0-3]/} />
        <Col gap={24}>
          <Terminal title="手元の出力（curl・一部）" lines={res("l2120c", 1)} at={at(0.5)} perLine={at(0.06)} fontSize={32} width={760} hot={/^\/ +200/} />
          <Box d={at(0.6)} hot size={36}>/sleep のあいだも、/ はすぐ</Box>
        </Col>
      </Row>
    </Center>
  );
};
const L2121 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2121} steps={[{ lines: [57], at: at(0.04) }, { lines: [60], at: at(0.4) }]} fontSize={24} width={1000} />
        <Col gap={24}>
          <Terminal title="手元の出力（curl・一部）" lines={res("l2121c")} at={at(0.15)} perLine={at(0.06)} fontSize={30} width={640} bad={/^\/ +200/} />
          <Box d={at(0.45)} size={28}><Code>while let</Code> … 本体の終わりまで<br />ロックを持つ</Box>
          <Box d={at(0.7)} hot size={28}><Code>let job = …;</Code> … 文の終わりで<br />手放す</Box>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */
const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["形", "ThreadPool::new(4) と execute", C.fn, 0.04],
    ["人", "Worker ＝ id ＋ スレッド", C.gold, 0.3],
    ["配る", "Arc<Mutex<Receiver>> で recv", C.fire, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={30}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 200 }}>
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
      <Row gap={24}>
        <Box d={at(0.1)} size={48}>決まった数のスレッド</Box>
        <Title d={at(0.25)} size={48}>＋</Title>
        <Box d={at(0.3)} size={48}>チャネルで仕事を配る</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.5)} hot size={60}>スレッドプール</Box>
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
      <Sticker delay={at(0.5)} size={44} color={C.fire}>
        次回：サーバーをきれいに止める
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
  l2110: L2110,
  run2110: Run2110,
  pool: Pool,
  l2111: L2111,
  ch2: Ch2,
  l2112: L2112,
  cdd: Cdd,
  execute: Execute,
  nl03run: Nl03Run,
  l2113: L2113,
  l2115: L2115,
  ch3: Ch3,
  channel: Channel,
  l2117: L2117,
  l2118: L2118,
  l2119: L2119,
  l2120: L2120,
  run2120: Run2120,
  l2121: L2121,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
