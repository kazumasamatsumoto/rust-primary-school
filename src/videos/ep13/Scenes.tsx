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
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);
/** cargo run の行と、最後の Finished・Running だけ */
const ends = (log: readonly string[]) => [log[0], log[1], log[log.length - 2], log[log.length - 1]];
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

/* ---------- 図の部品 ---------- */

/** 長方形の絵。pw・ph は絵の大きさ（px）。幅と高さの比を本物に合わせる */
const Rect: React.FC<{ d: number; pw: number; ph: number; w?: string; h?: string; color?: string }> = ({ d, pw, ph, w = "幅 30", h = "高さ 50", color = C.fn }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: pw + 130, height: ph + 70, transform: `scale(${pop(f, d)})` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: ph, border: `6px solid ${color}`, borderRadius: 10, background: `${color}22` }} />
      <div style={{ position: "absolute", left: 0, top: ph + 12, width: pw, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text, whiteSpace: "nowrap" }}>{w}</div>
      <div style={{ position: "absolute", left: pw + 18, top: ph / 2 - 28, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text, whiteSpace: "nowrap" }}>{h}</div>
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row>
      <Rect d={at(0.04)} pw={240} ph={400} />
      <Col>
        <Box d={at(0.2)} size={48}>
          面積 ＝ 幅 × 高さ
        </Box>
        <Box d={at(0.5)} hot size={48}>
          単位はピクセル
        </Box>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        <span style={{ color: C.fire }}>関係のある値</span>を
        <br />
        分かりやすく扱うには？
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={44}>
          幅
        </Box>
        <Title d={at(0.45)} size={56} color={C.fire}>
          ＋
        </Title>
        <Box d={at(0.5)} size={44}>
          高さ
        </Box>
      </Row>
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
      <Sticker delay={at(0.2)} size={44}>
        第 5 章 An Example Program Using Structs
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

/* ---------- 1. 変数 2 つで書く ---------- */

const Ch1 = () => <ChapterCard no="1" title="変数 2 つで書く" sub="area(width1, height1)" />;

const Separate = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.SEP}
        steps={[
          { lines: [3, 4], at: at(0.05) },
          { lines: [8], at: at(0.5) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col>
        <Box d={at(0.08)} size={40}>
          別々の変数
        </Box>
        <Box d={at(0.52)} hot size={40}>
          2 つとも渡す
        </Box>
      </Col>
    </Center>
  );
};

const SeparateRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("separate_run")} at={at(0.04)} perLine={at(0.05)} fontSize={34} width={1400} hot={/square pixels/} />
      <Gap h={60} />
      <Box d={at(0.5)} hot size={56}>
        30 × 50 ＝ 1500
      </Box>
    </Center>
  );
};

const Signature = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SIG} highlight={[13]} at={at(0.05)} fontSize={48} width={1300} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.15)} size={40}>
          シグネチャ ＝ 関数の形
        </Box>
        <Box d={at(0.5)} size={40} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>2 つの関係が書いていない</span>
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. タプルでまとめる ---------- */

const Ch2 = () => <ChapterCard no="2" title="タプルでまとめる" sub="(30, 50)" />;

const Tuple = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.TUPLE}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [6, 10], at: at(0.5) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col>
        <Box d={at(0.08)} size={40}>
          <Code>(30, 50)</Code> にまとめる
        </Box>
        <Box d={at(0.52)} hot size={40}>
          引数は 1 つ
        </Box>
      </Col>
    </Center>
  );
};

const TupleIndex = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.TUPLE} highlight={[11]} at={at(0.05)} fontSize={40} width={1200} maxLines={4} />
      <Gap h={50} />
      <Row gap={40}>
        <Col gap={12} center>
          <Box d={at(0.4)} size={48} style={mono0}>
            .0
          </Box>
          <Title d={at(0.45)} size={36} color={C.red}>
            ＝ 幅？
          </Title>
        </Col>
        <Col gap={12} center>
          <Box d={at(0.5)} size={48} style={mono0}>
            .1
          </Box>
          <Title d={at(0.55)} size={36} color={C.red}>
            ＝ 高さ？
          </Title>
        </Col>
        <Sticker delay={at(0.65)} rotate={-2} size={40} color={C.fire}>
          順番で覚えるしかない
        </Sticker>
      </Row>
    </Center>
  );
};

const TupleRisk = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Label d={at(0.02)}>面積</Label>
          <Box d={at(0.04)} size={48}>
            30 × 50 ＝ 50 × 30
          </Box>
          <Title d={at(0.1)} size={40} color={C.gold}>
            入れ替えても同じ
          </Title>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.3)}>画面に描く</Label>
          <Row gap={30}>
            <Rect d={at(0.32)} pw={120} ph={200} w="30" h="50" />
            <Rect d={at(0.38)} pw={200} ph={120} w="50" h="30" color={C.red} />
          </Row>
          <Title d={at(0.42)} size={40} color={C.red}>
            取り違えると別の形
          </Title>
        </Col>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.7)} size={42} color={C.fire}>
        ほかの人には、なおさら分かりにくい
      </Sticker>
    </Center>
  );
};

/* ---------- 3. 構造体で意味を付ける ---------- */

const Ch3 = () => <ChapterCard no="3" title="構造体で意味を付ける" sub="struct Rectangle" />;

const StructDef = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.STRUCT}
        steps={[
          { lines: [1, 2, 3, 4], at: at(0.05) },
          { lines: [7, 8, 9, 10], at: at(0.5) },
        ]}
        fontSize={40}
        width={1000}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          全体 ＝ <Code>Rectangle</Code>
        </Box>
        <Box d={at(0.2)} size={40}>
          部分 ＝ <Code>width</Code>・<Code>height</Code>
        </Box>
        <Box d={at(0.52)} size={40}>
          <Code>rect1</Code> は 30 と 50
        </Box>
      </Col>
    </Center>
  );
};

const Borrow = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.AREA}
        steps={[
          { lines: [18], at: at(0.05) },
          { lines: [14], at: at(0.45) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          <Code>&amp;Rectangle</Code> ＝ 不変の借用
        </Box>
        <Box d={at(0.48)} size={40}>
          所有権は <Code>main</Code> のまま
        </Box>
        <Box d={at(0.62)} size={40}>
          <Code>rect1</Code> を使い続けられる
        </Box>
      </Col>
    </Center>
  );
};

const FieldAccess = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.AREA} highlight={[19]} at={at(0.05)} fontSize={44} width={1300} maxLines={3} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} hot size={40}>
          名前でフィールドを読む
        </Box>
        <Box d={at(0.5)} size={40}>
          借りたまま読んでも、ムーブしない
        </Box>
      </Row>
    </Center>
  );
};

const StructRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("struct_run")} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1400} hot={/square pixels/} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={44}>
          答えは同じ 1500
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={44}>
          何と何を掛けるかが、名前で分かる
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 構造体を表示する ---------- */

const Ch4 = () => <ChapterCard no="4" title="構造体を表示する" sub="#[derive(Debug)]" />;

const Display = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.DISPLAY} highlight={[12]} at={at(0.3)} fontSize={29} width={1100} maxLines={13} />
      <Col>
        <Box d={at(0.08)} size={40}>
          <Code>rect1</Code> の中身を見たい
        </Box>
        <Box d={at(0.35)} hot size={40}>
          <Code>{"{rect1}"}</Code> でそのまま
        </Box>
      </Col>
    </Center>
  );
};

const DisplayError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(L("display_error"), [0, 1, 2, 3, 4, 5, 6, 15])}
        at={at(0.04)}
        perLine={at(0.03)}
        fontSize={28}
        width={1750}
        hot={/default formatter/}
        bad={/E0277|could not compile/}
      />
      <Gap h={50} />
      <Box d={at(0.45)} size={44}>
        <Code>Rectangle</Code> は <Code>Display</Code> を実装していない
      </Box>
    </Center>
  );
};

const DisplayWhy = () => {
  const at = useAt();
  const qs: [string, number][] = [
    ["カンマは？", 0.4],
    ["波かっこは？", 0.47],
    ["全部のフィールド？", 0.54],
  ];
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} hot size={44}>
          <Code>{"{}"}</Code> ＝ Display
        </Box>
        <Title d={at(0.1)} size={40}>
          使う人に見せる形
        </Title>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.25)} size={40}>
          <Code>1</Code> → 見せ方は 1 通り
        </Box>
        <Box d={at(0.32)} size={40}>
          構造体 → 何通りも
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        {qs.map(([q, d], i) => (
          <Sticker key={q} delay={at(d)} rotate={i % 2 ? 2 : -2} size={34}>
            {q}
          </Sticker>
        ))}
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={48} color={C.fire}>
        だから Rust は推測しない
      </Title>
    </Center>
  );
};

const DebugTry = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={pick(L("display_error"), [13])} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1750} hot={/note/} title="Terminal（さっきのエラーの続き）" />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.45)} hot size={44}>
          <Code>{"{:?}"}</Code> ＝ Debug
        </Box>
        <Title d={at(0.52)} size={40}>
          開発者向けの形
        </Title>
      </Row>
    </Center>
  );
};

const DebugError = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.DEBUG} highlight={[12]} at={at(0.04)} fontSize={40} width={1100} />
      <Gap h={30} />
      <Terminal
        lines={pick(L("debug_error"), [2, 10, 11, 12, 13, 14])}
        at={at(0.15)}
        perLine={at(0.04)}
        fontSize={28}
        width={1500}
        hot={/derive\(Debug\)/}
        bad={/E0277/}
      />
    </Center>
  );
};

const Derive = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DERIVE}
        steps={[
          { lines: [1], at: at(0.05) },
          { lines: [13], at: at(0.6) },
        ]}
        fontSize={27}
        width={1050}
        maxLines={14}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          <Code>#[derive(Debug)]</Code>
        </Box>
        <Box d={at(0.3)} size={38}>
          定義の前に書く属性
        </Box>
        <Box d={at(0.62)} size={38}>
          <Code>{"{rect1:?}"}</Code> で出す
        </Box>
      </Col>
    </Center>
  );
};

const DeriveRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(L("derive_run"), [0, 1, 2, 12, 15, 16, 17])}
        at={at(0.04)}
        perLine={at(0.04)}
        fontSize={28}
        width={1780}
        hot={/^rect1 is/}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={40}>
          フィールドの値が全部出た
        </Box>
        <Box d={at(0.6)} size={36}>
          警告：Debug の表示は「読んだ」に数えない
        </Box>
      </Row>
    </Center>
  );
};

const Pretty = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30}>
        <CodePanel snippet={K.PRETTY} highlight={[13]} at={at(0.04)} fontSize={40} width={900} />
        <Box d={at(0.15)} hot size={44}>
          <Code>{"{:#?}"}</Code> ＝ 見やすい Debug
        </Box>
      </Col>
      <Terminal lines={pick(L("pretty_run"), [0, 16, 17, 18, 19, 20])} at={at(0.3)} perLine={at(0.04)} fontSize={34} width={760} hot={/^(rect1 is|    (width|height)|\})/} />
    </Center>
  );
};

/* ---------- 5. dbg! マクロ ---------- */

const Ch5 = () => <ChapterCard no="5" title="dbg! マクロ" sub="dbg!(&rect1);" />;

const DbgCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DBG}
        steps={[
          { lines: [10], at: at(0.05) },
          { lines: [14], at: at(0.55) },
        ]}
        fontSize={26}
        width={1050}
        maxLines={15}
      />
      <Col>
        <Box d={at(0.08)} hot size={36}>
          値を受け取って、そのまま返す
        </Box>
        <Box d={at(0.2)} size={36}>
          <Code>width</Code> は 60 になる
        </Box>
        <Box d={at(0.58)} size={36}>
          <Code>&amp;rect1</Code> ＝ 参照を渡す
        </Box>
      </Col>
    </Center>
  );
};

const DbgRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={pick(L("dbg_run"), [0, 16, 17, 18, 19, 20, 21])} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1300} hot={/^\[src/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.4)} size={38}>
          ファイル名:行:列 ・ 式 ・ 値
        </Box>
        <Box d={at(0.6)} hot size={38}>
          出る先は標準エラー（stderr）
        </Box>
      </Row>
    </Center>
  );
};

const DeriveMore = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52} style={mono0}>
        #[derive(...)]
      </Box>
      <Gap h={40} />
      <Title d={at(0.12)} size={44}>
        付けられるのは Debug だけではない
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40}>
          一覧は付録 C
        </Box>
        <Box d={at(0.6)} size={40}>
          自分で作る方法は第 10 章
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["(w, h)", "変数 2 つ → タプル：名前がない", 0.04],
    ["Rectangle", "構造体：全体と部分に名前", 0.2],
    ["{:?}", "#[derive(Debug)] で中身を見る", 0.55],
    ["dbg!", "ファイル・行・値を標準エラーへ", 0.75],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 320, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={46}>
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
      <Box d={at(0.04)} hot size={60}>
        構造体で、全体と部分に名前を付ける
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          <Code>rectangle.width</Code>
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44}>
          関係がコードに書ける
        </Box>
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
        The Rust Programming Language 第 5 章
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
        次回：メソッド
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  separate: Separate,
  separateRun: SeparateRun,
  signature: Signature,
  ch2: Ch2,
  tuple: Tuple,
  tupleIndex: TupleIndex,
  tupleRisk: TupleRisk,
  ch3: Ch3,
  structDef: StructDef,
  borrow: Borrow,
  fieldAccess: FieldAccess,
  structRun: StructRun,
  ch4: Ch4,
  display: Display,
  displayError: DisplayError,
  displayWhy: DisplayWhy,
  debugTry: DebugTry,
  debugError: DebugError,
  derive: Derive,
  deriveRun: DeriveRun,
  pretty: Pretty,
  ch5: Ch5,
  dbgCode: DbgCode,
  dbgRun: DbgRun,
  deriveMore: DeriveMore,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
