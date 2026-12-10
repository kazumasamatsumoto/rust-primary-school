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
const Pair: React.FC<{ snippet: typeof K.L2037; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2037} highlight={[4]} at={at(0.04)} fontSize={34} width={820} />
        <Terminal title="手元の出力（一部）" lines={tail("pancakes", 1)} at={at(0.45)} perLine={at(0.05)} fontSize={32} width={820} hot={/My name/} />
      </Row>
      <Gap h={40} />
      <Title d={at(0.65)} size={60} color={C.fire}>impl を 1 つも書いていないのに？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        マクロは、
        <br />
        関数と何が違う？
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
      <Gap h={30} />
      <Box d={at(0.08)} hot size={64}>マクロ ＝ コードを書くコード</Box>
      <Gap h={50} />
      <Row gap={24}>
        <Ok d={at(0.45)} ok size={42}>引数の数が自由</Ok>
        <Ok d={at(0.6)} ok size={42}>トレイトの実装も作れる</Ok>
      </Row>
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
      <List items={[["マクロと関数の違い"], ["macro_rules! で vec! を作る"], ["derive マクロを作る"]]} d={at(0.15)} step={0.12} size={48} />
    </Center>
  );
};

/* ---------- 1 ---------- */

const Ch1 = () => <ChapterCard no="1" title="マクロと関数の違い" sub="println!  vec!" />;

const Kinds = () => {
  const at = useAt();
  const rows: [string, string, number, boolean?][] = [
    ["宣言的マクロ", "macro_rules!", 0.3, true],
    ["derive マクロ", "#[derive(HelloMacro)]", 0.5],
    ["属性風マクロ", "#[route(GET, \"/\")]", 0.6],
    ["関数風マクロ", "sql!(...)", 0.7],
  ];
  return (
    <Center pb={280}>
      <Title d={at(0.02)} size={56}>マクロ ＝ コードを書くコード</Title>
      <Gap h={50} />
      <Col gap={22}>
        {rows.map(([h, code, d, hot]) => (
          <Row key={h} gap={30}>
            <div style={{ width: 380 }}>
              <Title d={at(d)} size={42} color={hot ? C.gold : C.fn}>{h}</Title>
            </div>
            <Box d={at(d + 0.03)} hot={hot} size={38} style={mono0}>{code}</Box>
          </Row>
        ))}
      </Col>
      <Gap h={24} />
      <Title d={at(0.5)} size={32} color={C.dim}>下の 3 つが、手続き的マクロ</Title>
    </Center>
  );
};

const Args = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={44} color={C.dim}>関数</Title>
          <Box d={at(0.08)} size={38} style={mono0}>fn f(a: i32, b: i32)</Box>
          <Title d={at(0.12)} size={34}>引数の数と型を決めておく</Title>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.35)} size={44} color={C.dim}>マクロ</Title>
          <Box d={at(0.4)} hot size={38} style={mono0}>println!("hello")</Box>
          <Box d={at(0.6)} hot size={38} style={mono0}>{'println!("hello {}", name)'}</Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={40}>引数 1 つでも、2 つでも呼べる</Title>
    </Center>
  );
};

const Expand = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} hot size={40}>マクロを展開</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={40}>コンパイラが意味を調べる</Box>
        <Arrow d={at(0.18)} />
        <Box d={at(0.22)} size={40}>実行</Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Ok d={at(0.4)} ok size={38}>マクロ：トレイトの実装も作れる</Ok>
      </Row>
      <Gap h={24} />
      <Row gap={30}>
        <Ok d={at(0.7)} ok={false} size={38}>関数：実行中に呼ばれるので、できない</Ok>
      </Row>
    </Center>
  );
};

const Order = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.ORDER} steps={[{ lines: [2], at: at(0.04) }, { lines: [5], at: at(0.2) }]} fontSize={26} width={700} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("order", [2, 5, 6, 8, 11]), 66)} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={1060} hot={/cannot find|appears later|consider moving/} />
      </Row>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={38}>マクロは、呼ぶ前に定義するか、スコープに入れる</Box>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="macro_rules! で vec! を作る" sub="$( $x:expr ),*" />;

const L2035 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.VECUSE} highlight={[73]} at={at(0.02)} fontSize={30} width={1200} />
      <Gap h={20} />
      <CodePanel snippet={K.L2035} steps={[{ lines: [2], at: at(0.15) }, { lines: [3], at: at(0.45) }, { lines: [4, 5, 6, 7, 8, 9, 10], at: at(0.65) }]} fontSize={23} width={1200} maxLines={12} />
    </Center>
  );
};

const Pattern = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PAT} highlight={[3]} at={at(0.02)} fontSize={44} width={1100} />
      <Gap h={60} />
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.1)} hot size={48} style={mono0}>$x:expr</Box>
          <Title d={at(0.14)} size={36}>どんな式にも合う</Title>
          <Title d={at(0.18)} size={32} color={C.dim}>名前は $x</Title>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.5)} hot size={48} style={mono0}>$( ... ),*</Box>
          <Title d={at(0.54)} size={36}>コンマ区切りのくり返し</Title>
          <Title d={at(0.58)} size={32} color={C.dim}>* は 0 回以上</Title>
        </Col>
      </Row>
    </Center>
  );
};

const Expanded = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} hot size={44} style={mono0}>vec![1, 2, 3]</Box>
        <Arrow d={at(0.12)} />
        <CodePanel snippet={K.EXPANDED} steps={[{ lines: [141], at: at(0.2) }, { lines: [142, 143, 144], at: at(0.4) }, { lines: [145], at: at(0.75) }]} fontSize={36} width={900} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Title d={at(0.4)} size={36} color={C.dim}>$x が</Title>
        <Seq items={["1", "2", "3"]} d={at(0.44)} size={40} />
        <Title d={at(0.55)} size={36} color={C.dim}>に合って、push が 3 行</Title>
      </Row>
    </Center>
  );
};

const VecRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.VECRUN} steps={[{ lines: [2], at: at(0.04) }, { lines: [3], at: at(0.25) }]} fontSize={26} width={1040} />
        <Terminal title="手元の出力（一部）" lines={tail("vecrun", 2)} at={at(0.45)} perLine={at(0.06)} fontSize={28} width={600} hot={/^\[/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} size={36}>数 3 つ</Box>
        <Box d={at(0.65)} size={36}>文字列 5 つ</Box>
        <Arrow d={at(0.7)} />
        <Box d={at(0.75)} hot size={36}>数も型も決めなくていい</Box>
      </Row>
    </Center>
  );
};

const Semi = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.SEMI} highlight={[2]} at={at(0.04)} fontSize={30} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（一部）" lines={pick("semi", [2, 5, 6, 8])} at={at(0.3)} perLine={at(0.04)} fontSize={26} width={1500} hot={/no rules|trying to match/} />
      <Gap h={30} />
      <Title d={at(0.65)} size={40}>パターンは「,」区切りだけ。「;」には合わない</Title>
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="derive マクロを作る" sub="TokenStream" />;

const L2036 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L2036} steps={[{ lines: [176], at: at(0.04) }, { lines: [177], at: at(0.25) }]} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40} style={mono0}>TokenStream</Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.38)} hot size={40}>マクロの関数</Box>
        <Arrow d={at(0.42)} />
        <Box d={at(0.45)} size={40} style={mono0}>TokenStream</Box>
      </Row>
      <Gap h={20} />
      <Title d={at(0.55)} size={32} color={C.dim}>TokenStream ＝ トークンの並び</Title>
    </Center>
  );
};

const L2039 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L2039} steps={[{ lines: [5], at: at(0.04) }, { lines: [7], at: at(0.2) }]} fontSize={22} width={880} maxLines={13} />
        <Col gap={24}>
          <CodePanel snippet={K.L2038} highlight={[2]} at={at(0.1)} fontSize={24} width={700} />
          <Terminal title="手元の出力（一部）" lines={tail("l2039", 1)} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={700} hot={/My name/} />
        </Col>
      </Row>
      <Gap h={30} />
      <Box d={at(0.5)} hot size={34}>型の名前は、実行中には調べられない → マクロで作る</Box>
    </Center>
  );
};

const Crates = () => {
  const at = useAt();
  return (
    <Center pb={300}>
      <Row gap={40}>
        <Frame d={at(0.02)} title="hello_macro" color={C.fn}>
          <Box d={at(0.06)} size={34} style={mono0}>trait HelloMacro</Box>
        </Frame>
        <Frame d={at(0.1)} title="hello_macro_derive" color={C.gold}>
          <CodePanel snippet={K.TOML} highlight={[7]} at={at(0.2)} fontSize={30} width={560} />
        </Frame>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={38} style={mono0}>syn</Box>
        <Title d={at(0.58)} size={34}>コードを読む</Title>
        <Gap h={0} />
        <Box d={at(0.75)} size={38} style={mono0}>quote</Box>
        <Title d={at(0.78)} size={34}>コードに書き戻す</Title>
      </Row>
    </Center>
  );
};

const L2040 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L2040} steps={[{ lines: [4], at: at(0.04) }, { lines: [8], at: at(0.4) }]} fontSize={24} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.45)} size={38} style={mono0}>struct Pancakes;</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={38}><Code>DeriveInput</Code>（ident は Pancakes）</Box>
      </Row>
    </Center>
  );
};

const L2042 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L2042} steps={[{ lines: [16], at: at(0.04) }, { lines: [18, 20], at: at(0.4) }]} fontSize={30} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.45)} size={38} style={mono0}>#name</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={38} style={mono0}>Pancakes</Box>
      </Row>
    </Center>
  );
};

const Strfy = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.STRFY} steps={[{ lines: [2], at: at(0.04) }, { lines: [3], at: at(0.6) }]} fontSize={32} width={900} />
        <Terminal title="手元の出力（一部）" lines={tail("strfy", 2)} at={at(0.35)} perLine={at(0.1)} fontSize={32} width={560} hot={/^(1 \+ 2|3)$/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.45)} hot size={36}>stringify! ＝ 計算しない</Box>
        <Box d={at(0.7)} size={36}>format! ＝ 計算する</Box>
      </Row>
    </Center>
  );
};

const Pancakes = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.PANTOML} highlight={[7, 8]} at={at(0.04)} fontSize={24} width={1500} />
      <Gap h={16} />
      <Terminal title="手元の出力" lines={[...LOGS.pancakes[0]]} at={at(0.3)} perLine={at(0.035)} fontSize={21} width={1500} hot={/My name|Compiling (syn|quote)/} />
    </Center>
  );
};

const Waffles = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.WAFFLES} steps={[{ lines: [7, 8], at: at(0.04) }, { lines: [12], at: at(0.25) }]} fontSize={24} width={860} maxLines={13} />
        <Terminal title="手元の出力（一部）" lines={tail("waffles", 2)} at={at(0.4)} perLine={at(0.08)} fontSize={28} width={760} hot={/My name/} />
      </Row>
    </Center>
  );
};

const Others = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Col gap={26}>
        <Row gap={30}>
          <div style={{ width: 300 }}>
            <Title d={at(0.02)} size={44} color={C.gold}>属性風</Title>
          </div>
          <Col gap={10}>
            <CodePanel snippet={K.ROUTE} highlight={[462]} at={at(0.05)} fontSize={21} width={1200} />
            <CodePanel snippet={K.ROUTEDEF} highlight={[471]} at={at(0.2)} fontSize={21} width={1200} />
          </Col>
        </Row>
        <Row gap={30}>
          <div style={{ width: 300 }}>
            <Title d={at(0.5)} size={44} color={C.fn}>関数風</Title>
          </div>
          <Col gap={10}>
            <CodePanel snippet={K.SQL} highlight={[496]} at={at(0.53)} fontSize={21} width={1200} />
            <CodePanel snippet={K.SQLDEF} highlight={[505]} at={at(0.65)} fontSize={21} width={1200} />
          </Col>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["宣言的マクロ", "macro_rules! … パターンで置き換え", C.gold, 0.04],
    ["手続き的マクロ", "TokenStream → TokenStream", C.fn, 0.35],
    ["3 種類", "#[derive]・#[route]・sql!", C.fire, 0.7],
  ];
  return (
    <Center pb={260}>
      <Col gap={30}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 420 }}>
              <Title d={at(d)} size={44} color={color}>{h}</Title>
            </div>
            <Box d={at(d + 0.04)} size={36} style={mono0}>{code}</Box>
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
      <Box d={at(0.08)} hot size={60}>マクロ ＝ コードを書くコード</Box>
      <Gap h={30} />
      <Title d={at(0.3)} size={40} color={C.dim}>コンパイルの前に展開される</Title>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.55)} ok size={40}>引数の数が自由</Ok>
        <Ok d={at(0.7)} ok size={40}>トレイトの実装も作れる</Ok>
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
        The Rust Programming Language 第 20 章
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
        次回：第 21 章 Web サーバーを作る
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
  kinds: Kinds,
  args: Args,
  expand: Expand,
  order: Order,
  ch2: Ch2,
  l2035: L2035,
  pattern: Pattern,
  expanded: Expanded,
  vecrun: VecRun,
  semi: Semi,
  ch3: Ch3,
  l2036: L2036,
  l2039: L2039,
  crates: Crates,
  l2040: L2040,
  l2042: L2042,
  strfy: Strfy,
  pancakes: Pancakes,
  waffles: Waffles,
  others: Others,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
