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

const Center: React.FC<{ children: React.ReactNode; row?: boolean }> = ({
  children,
  row,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: row ? "row" : "column",
        gap: row ? 40 : 0,
        padding: "60px 80px 200px",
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



/** n 番目の「$ コマンド」と、Running から下（警告は飛ばす） */
const runB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return i < 0 ? l : [l[0], ...l.slice(i)];
};
/** パニックの行と、そのすぐ下のメッセージ */
const PANIC = /panicked at|^Problem opening|^called `Result|^hello\.txt should|^Unable to get|^Error: /;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.03)} size={44} style={mono0}>
          File::open("hello.txt")
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.16)} size={44} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>✕ ない</span>
        </Box>
      </Row>
      <Gap h={70} />
      <Row gap={40}>
        <Ok d={at(0.35)} ok={false} size={40}>
          止める？
        </Ok>
        <Ok d={at(0.7)} ok size={40}>
          ないなら、作る
        </Ok>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        ファイルが開けないとき、
        <br />
        <span style={{ color: C.fire }}>止めずに</span>どう扱う？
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
        第 9 章 Recoverable Errors with Result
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

/* ---------- 1. Result を受け取る ---------- */

const Ch1 = () => <ChapterCard no="1" title="Result を受け取る" sub="File::open と match" />;

const ResultDef = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.RESULT} steps={[{ lines: [15], at: at(0.1) }, { lines: [16], at: at(0.35) }]} fontSize={48} width={760} />
      <Col gap={30}>
        <Row gap={20}>
          <Box d={at(0.12)} hot size={38} style={mono0}>
            Ok(T)
          </Box>
          <Label d={at(0.15)}>成功。T は値の型</Label>
        </Row>
        <Row gap={20}>
          <Box d={at(0.37)} size={38} style={{ ...mono0, borderColor: C.red }}>
            Err(E)
          </Box>
          <Label d={at(0.4)}>失敗。E はエラーの型</Label>
        </Row>
        <Label d={at(0.7)}>T と E は、あとで決める型の引数（第 10 章）</Label>
      </Col>
    </Center>
  );
};

const L903 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L903} highlight={[4]} at={at(0.08)} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.2)} size={34} style={mono0}>
          Result&lt;File, io::Error&gt;
        </Box>
        <Arrow d={at(0.3)} />
        <Ok d={at(0.35)} ok size={32}>
          ファイルハンドル
        </Ok>
        <Ok d={at(0.6)} ok={false} size={32}>
          io::Error
        </Ok>
      </Row>
    </Center>
  );
};

const L904 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L904} steps={[{ lines: [6], at: at(0.08) }, { lines: [7], at: at(0.3) }, { lines: [8], at: at(0.6) }]} fontSize={30} width={1120} />
      <Col gap={30}>
        <Row gap={16}>
          <Box d={at(0.3)} hot size={32} style={mono0}>
            Ok(file)
          </Box>
          <Label d={at(0.33)}>中身を取り出す</Label>
        </Row>
        <Row gap={16}>
          <Box d={at(0.6)} size={32} style={{ ...mono0, borderColor: C.red }}>
            Err(error)
          </Box>
          <Label d={at(0.63)}>panic! で止める</Label>
        </Row>
      </Col>
    </Center>
  );
};

const L904Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap(runB("l904", 0), 84)} at={at(0.03)} perLine={at(0.03)} fontSize={28} width={1600} bad={PANIC} title="Terminal（hello.txt なし）" />
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.55)}>種類は</Label>
        <Box d={at(0.58)} hot size={40} style={mono0}>
          NotFound
        </Box>
        <Label d={at(0.62)}>見つからない</Label>
      </Row>
    </Center>
  );
};

/* ---------- 2. エラーの種類で分ける ---------- */

const Ch2 = () => <ChapterCard no="2" title="エラーの種類で分ける" sub="error.kind() と ErrorKind::NotFound" />;

const L905 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L905} steps={[{ lines: [9], at: at(0.08) }, { lines: [10], at: at(0.35) }, { lines: [14, 15, 16], at: at(0.7) }]} fontSize={30} width={1160} maxLines={12} />
      <Col gap={26}>
        <Box d={at(0.08)} size={32} style={mono0}>
          error.kind()
        </Box>
        <Row gap={14}>
          <Box d={at(0.35)} hot size={30} style={mono0}>
            NotFound
          </Box>
          <Label d={at(0.38)}>作る</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.7)} size={30} style={{ ...mono0, borderColor: C.red }}>
            _（ほか）
          </Box>
          <Label d={at(0.73)}>panic!</Label>
        </Row>
      </Col>
    </Center>
  );
};

const Create = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L905} highlight={[10, 11, 12]} at={at(0.15)} fontSize={30} width={1160} maxLines={12} />
      <Col gap={26}>
        <Box d={at(0.05)} size={32} style={mono0}>
          File::create
        </Box>
        <Label d={at(0.1)}>これも失敗しうる</Label>
        <Box d={at(0.6)} hot size={34}>
          match の中に match
        </Box>
      </Col>
    </Center>
  );
};

const L905Run = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={[...B("l905", 0), ...runB("l905", 1), ...B("l905", 2)]} at={at(0.03)} perLine={at(0.035)} fontSize={26} width={1000} hot={/^hello\.txt$/} title="Terminal（hello.txt なしから）" />
      <Col gap={30}>
        <Ok d={at(0.55)} ok size={34}>
          止まらなかった
        </Ok>
        <Ok d={at(0.75)} ok size={34}>
          hello.txt ができた
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 3. unwrap と expect ---------- */

const Ch3 = () => <ChapterCard no="3" title="unwrap と expect" sub="Err なら panic! する近道" />;

const Unwrap = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.UNWRAP} highlight={[4]} at={at(0.05)} fontSize={24} width={1300} />
      <Gap h={12} />
      <Terminal lines={wrap(runB("unwrap", 0), 84)} at={at(0.35)} perLine={at(0.03)} fontSize={20} width={1600} bad={PANIC} />
    </Center>
  );
};

const Expect = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.EXPECT} highlight={[5]} at={at(0.05)} fontSize={24} width={1300} />
      <Gap h={12} />
      <Terminal lines={wrap(runB("expect", 0), 84)} at={at(0.3)} perLine={at(0.03)} fontSize={20} width={1600} bad={PANIC} />
    </Center>
  );
};

/* ---------- 4. 呼び出し元に返す ---------- */

const Ch4 = () => <ChapterCard no="4" title="エラーを呼び出し元に返す" sub="エラーの伝播と ? 演算子" />;

const Propagate = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.05)} size={38}>
            呼んだ側
          </Box>
          <Label d={at(0.6)}>どうすべきか、よく知っている</Label>
        </Col>
        <Col gap={10} center>
          <Title d={at(0.3)} size={60} color={C.fire}>
            ←
          </Title>
          <Box d={at(0.32)} size={30} style={{ ...mono0, borderColor: C.red }}>
            Err(e)
          </Box>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.1)} size={38} style={mono0}>
            read_username_from_file
          </Box>
          <Label d={at(0.15)}>中では決めない</Label>
        </Col>
      </Row>
      <Gap h={60} />
      <Box d={at(0.42)} hot size={40}>
        エラーの伝播（propagating）
      </Box>
    </Center>
  );
};

const L906 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L906} steps={[{ lines: [5], at: at(0.05) }, { lines: [10], at: at(0.35) }, { lines: [15, 16, 17], at: at(0.65) }]} fontSize={22} width={1300} maxLines={14} />
    </Center>
  );
};

const L907 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L907} highlight={[6, 8]} at={at(0.12)} fontSize={32} width={1100} />
      <Col gap={26}>
        <Box d={at(0.05)} hot size={60} style={mono0}>
          ?
        </Box>
        <Row gap={14}>
          <Ok d={at(0.3)} ok size={30}>
            Ok
          </Ok>
          <Label d={at(0.33)}>中身で先へ</Label>
        </Row>
        <Row gap={14}>
          <Ok d={at(0.6)} ok={false} size={30}>
            Err
          </Ok>
          <Label d={at(0.63)}>関数から返す</Label>
        </Row>
      </Col>
    </Center>
  );
};

const From = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>match との違い</Label>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.2)} size={36} style={{ ...mono0, borderColor: C.red }}>
          エラー
        </Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.33)} hot size={36} style={mono0}>
          from（From トレイト）
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.58)} size={36}>
          戻り値のエラーの型
        </Box>
      </Row>
    </Center>
  );
};

const Shorter = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L908} highlight={[8]} at={at(0.08)} fontSize={30} width={1300} />
      <Gap h={30} />
      <CodePanel snippet={K.L909} highlight={[6]} at={at(0.45)} fontSize={30} width={1300} />
    </Center>
  );
};

const L907Run = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L907MAIN} highlight={[14]} at={at(0.05)} fontSize={30} width={1500} />
      <Gap h={30} />
      <Terminal lines={wrap(runB("l907", 0), 84)} at={at(0.25)} perLine={at(0.03)} fontSize={26} width={1600} bad={PANIC} title="Terminal（hello.txt なし）" />
    </Center>
  );
};

/* ---------- 5. ? を使える場所 ---------- */

const Ch5 = () => <ChapterCard no="5" title="? を使える場所" sub="Result・Option を返す関数と main" />;

const L910 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap([...B("l910", 0).slice(0, 10), B("l910", 0).at(-1)!], 100)} at={at(0.03)} perLine={at(0.03)} fontSize={24} width={1700} bad={/^error/} />
    </Center>
  );
};

const L911 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L911} highlight={[3]} at={at(0.05)} fontSize={36} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={34} style={mono0}>
          next()?
        </Box>
        <Label d={at(0.33)}>None なら None を返す</Label>
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Ok d={at(0.65)} ok={false} size={30}>
          Result と Option は混ぜられない
        </Ok>
        <Label d={at(0.7)}>変えるなら ok・ok_or</Label>
      </Row>
    </Center>
  );
};

const L912 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L912} steps={[{ lines: [4], at: at(0.05) }, { lines: [7], at: at(0.7) }]} fontSize={30} width={1050} />
      <Col gap={26}>
        <Box d={at(0.3)} hot size={32} style={mono0}>
          Box&lt;dyn Error&gt;
        </Box>
        <Label d={at(0.34)}>ひとまず「どんなエラーでも」</Label>
        <Label d={at(0.4)}>（第 18 章で）</Label>
      </Col>
    </Center>
  );
};

const L912Run = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Label d={at(0.02)}>hello.txt なし</Label>
          <Terminal lines={wrap([...runB("l912", 0), ...B("l912", 1)], 50)} at={at(0.04)} perLine={at(0.03)} fontSize={24} width={830} bad={/^Error/} hot={/^\d+$/} />
        </Col>
        <Col gap={16} center>
          <Label d={at(0.5)}>hello.txt あり</Label>
          <Terminal lines={[...B("l912", 2), ...runB("l912", 3), ...B("l912", 4)]} at={at(0.52)} perLine={at(0.03)} fontSize={24} width={830} hot={/^\d+$/} />
        </Col>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Label d={at(0.3)}>Err なら</Label>
        <Box d={at(0.32)} size={34} style={{ ...mono0, borderColor: C.red }}>
          1
        </Box>
        <Label d={at(0.75)}>Ok なら</Label>
        <Box d={at(0.77)} hot size={34} style={mono0}>
          0
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Result", "Ok か Err。match で分ける", 0.02],
    ["unwrap / expect", "Err なら panic!", 0.3],
    ["?", "Err を呼び出し元へ返す", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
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
  const rows: [string, string, number][] = [
    ["① match", "File::open の Result を分ける", 0.1],
    ["② NotFound", "ないなら、作る", 0.35],
    ["③ ?", "決められないなら、呼び出し元へ", 0.6],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 360, textAlign: "left", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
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
        The Rust Programming Language 第 9 章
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
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：panic! するか、しないか
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  result: ResultDef,
  l903: L903,
  l904: L904,
  l904run: L904Run,
  ch2: Ch2,
  l905: L905,
  create: Create,
  l905run: L905Run,
  ch3: Ch3,
  unwrap: Unwrap,
  expect: Expect,
  ch4: Ch4,
  propagate: Propagate,
  l906: L906,
  l907: L907,
  from: From,
  shorter: Shorter,
  l907run: L907Run,
  ch5: Ch5,
  l910: L910,
  l911: L911,
  l912: L912,
  l912run: L912Run,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
