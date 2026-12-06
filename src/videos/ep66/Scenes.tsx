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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.05)} size={88}>オブジェクト指向</Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={56} style={mono0}>Rust</Box>
        <Arrow d={at(0.5)} />
        <Title d={at(0.6)} size={72} color={C.fire}>当てはまる？</Title>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={88}>
        <span style={{ ...mono0, color: C.gold }}>Rust</span> は、
        <br />
        <span style={{ color: C.fire }}>オブジェクト指向の言語？</span>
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
        第 18 章 Characteristics of Object-Oriented Languages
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

const Three = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>決まった定義は無い</Title>
      <Gap h={50} />
      <Label d={at(0.35)}>よく挙がる特徴</Label>
      <Gap h={24} />
      <Row gap={40}>
        <Box d={at(0.55)} hot size={52}>オブジェクト</Box>
        <Box d={at(0.65)} hot size={52}>カプセル化</Box>
        <Box d={at(0.75)} hot size={52}>継承</Box>
      </Row>
    </Center>
  );
};

/* ---------- 1. オブジェクト ---------- */

const Ch1 = () => <ChapterCard no="1" title="オブジェクト" sub="データ + メソッド" />;

const Gof = () => {
  const at = useAt();
  return (
    <Center>
      <Sticker delay={at(0.02)} size={36}>Design Patterns（Gang of Four）</Sticker>
      <Gap h={50} />
      <Frame d={at(0.25)} title="オブジェクト">
        <Row gap={30}>
          <Box d={at(0.35)} size={44}>データ</Box>
          <Title d={at(0.4)} size={56} color={C.fire}>+</Title>
          <Box d={at(0.5)} size={44}>それを操作する手続き</Box>
        </Row>
      </Frame>
      <Gap h={30} />
      <Label d={at(0.75)}>手続きは、メソッドやオペレーションと呼ばれる</Label>
    </Center>
  );
};

const RustObj = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={20} center>
          <Box d={at(0.05)} size={44} style={mono0}>struct / enum</Box>
          <Label d={at(0.1)}>データを持つ</Label>
        </Col>
        <Title d={at(0.2)} size={56} color={C.fire}>+</Title>
        <Col gap={20} center>
          <Box d={at(0.3)} size={44} style={mono0}>impl</Box>
          <Label d={at(0.35)}>メソッドを与える</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Box d={at(0.7)} hot size={44}>「オブジェクト」とは呼ばないが、働きは同じ</Box>
    </Center>
  );
};

/* ---------- 2. カプセル化 ---------- */

const Ch2 = () => <ChapterCard no="2" title="カプセル化" sub="pub / 非公開" />;

const Encap = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.05)} size={44}>使う側</Box>
        <Arrow d={at(0.15)} />
        <Frame d={at(0.2)} title="オブジェクト">
          <Col gap={16} center>
            <Box d={at(0.3)} hot size={38}>公開された窓口（API）</Box>
            <Box d={at(0.4)} size={38} style={{ opacity: 0.5 }}>中の細かいところ（隠す）</Box>
          </Col>
        </Frame>
      </Row>
      <Gap h={50} />
      <Label d={at(0.7)}>使う側を変えずに、中身を作り直せる</Label>
    </Center>
  );
};

const L1801 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1801} steps={[{ lines: [1], at: at(0.1) }, { lines: [2, 3], at: at(0.55) }]} fontSize={44} width={1300} />
      <Gap h={30} />
      <Label d={at(0.3)}>i32 のリストと、その平均（計算しておいて、とっておく）</Label>
    </Center>
  );
};

const L1802A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1802A} steps={[{ lines: [8, 10], at: at(0.02) }, { lines: [13, 17], at: at(0.45) }]} fontSize={28} width={1300} maxLines={16} />
    </Center>
  );
};

const L1802B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1802B} steps={[{ lines: [24, 25], at: at(0.02) }, { lines: [28], at: at(0.6) }]} fontSize={36} width={1300} />
    </Center>
  );
};

const Sync = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Ok d={at(0.05)} ok={false} size={40}>外から list を直接さわる</Ok>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} size={40}>average とずれる</Box>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        {["add", "remove", "average"].map((m, i) => (
          <Box key={m} d={at(0.6 + i * 0.06)} hot size={44} style={mono0}>
            pub fn {m}
          </Box>
        ))}
      </Row>
      <Gap h={30} />
      <Label d={at(0.8)}>公開するのは、メソッドだけ</Label>
    </Center>
  );
};

const HashSetScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.05)} size={48} style={mono0}>Vec&lt;i32&gt;</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={48} style={mono0}>HashSet&lt;i32&gt;</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.4)}>add・remove・average の形が同じなら</Label>
      <Gap h={30} />
      <Ok d={at(0.6)} ok size={44}>使う側は、変えなくていい</Ok>
    </Center>
  );
};

/* ---------- 3. 手元で試した ---------- */

const Ch3 = () => <ChapterCard no="3" title="手元で試した" sub="E0451 / E0616" />;

const Outside = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.OUTSIDE} highlight={[5, 6]} at={at(0.2)} fontSize={36} width={1300} />
    </Center>
  );
};

const E0451 = () => (
  <T k="outside" title="手元の出力（本文にはない）" size={28} hot={/private/} />
);

const NewFn = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.NEWFN} highlight={[7, 9, 10]} at={at(0.15)} fontSize={38} width={1300} />
      <Gap h={30} />
      <Label d={at(0.3)}>new は、本文には無い（手元で足した）</Label>
    </Center>
  );
};

const Use = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.USE} steps={[{ lines: [5, 6, 7, 8], at: at(0.02) }, { lines: [10, 11, 12], at: at(0.5) }]} fontSize={32} width={1300} />
    </Center>
  );
};

const UseRun = () => <T k="use" title="手元の出力（本文にはない）" size={34} hot={/^(average|removed)/} per={0.06} />;

const E0616 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.REACH} highlight={[6]} at={at(0.05)} fontSize={26} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（本文にはない・一部）" lines={pick("reach", [2, 5, 6])} at={at(0.35)} perLine={at(0.05)} fontSize={28} width={1300} hot={/private/} />
    </Center>
  );
};

/* ---------- 4. 継承 ---------- */

const Ch4 = () => <ChapterCard no="4" title="継承" sub="Rust には無い" />;

const Inherit = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={44}>親：データとふるまい</Box>
      <Arrow d={at(0.1)} down />
      <Box d={at(0.15)} size={44}>子：定義し直さずに受け継ぐ</Box>
      <Gap h={50} />
      <Ok d={at(0.55)} ok={false} size={40}>Rust：マクロを使わずに、親の構造体のフィールドやメソッドを受け継ぐ方法は無い</Ok>
    </Center>
  );
};

const Reasons = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>継承を使う理由</Title>
      <Gap h={50} />
      <Row gap={50}>
        <Col gap={20} center>
          <Box d={at(0.25)} hot size={44}>1. コードの使い回し</Box>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.55)} hot size={44}>2. 親の代わりに子を使う</Box>
        </Col>
      </Row>
    </Center>
  );
};

const Default = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Col gap={20} center>
          <CodePanel snippet={K.L1014TRAIT} highlight={[3, 4]} at={at(0.05)} fontSize={28} width={760} />
          <CodePanel snippet={K.L1014NEWS} highlight={[16]} at={at(0.3)} fontSize={28} width={760} />
        </Col>
        <CodePanel snippet={K.L1014SOCIAL} highlight={[26, 27]} at={at(0.55)} fontSize={28} width={1020} />
      </Row>
    </Center>
  );
};

const SummaryRun = () => <T k="summary" title="手元の出力（本文にはない・Listing 10-14 を動かした）" size={30} hot={/^(\(Read|horse)/} per={0.06} />;

const Poly = () => {
  const at = useAt();
  return (
    <Center>
      <Sticker delay={at(0.02)} size={44}>ポリモーフィズム（polymorphism）</Sticker>
      <Gap h={30} />
      <Label d={at(0.15)}>いくつもの型のデータで動くコード</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} hot size={44}>ジェネリクス</Box>
        <Title d={at(0.55)} size={56} color={C.fire}>+</Title>
        <Box d={at(0.6)} hot size={44}>トレイト境界</Box>
      </Row>
      <Gap h={30} />
      <Label d={at(0.75)}>bounded parametric polymorphism</Label>
    </Center>
  );
};

const Tradeoff = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>継承の弱いところ</Title>
      <Gap h={40} />
      <Col gap={24}>
        <Ok d={at(0.1)} ok={false} size={40}>必要以上に、コードを共有しがち</Ok>
        <Ok d={at(0.35)} ok={false} size={40}>子に合わないメソッドまで受け継ぐ</Ok>
        <Ok d={at(0.65)} ok={false} size={40}>親を 1 つしか持てない言語もある（単一継承）</Ok>
      </Col>
    </Center>
  );
};

const TraitObj = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.05)} size={48} style={{ opacity: 0.6, textDecoration: "line-through" }}>継承</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.3)} hot size={52}>トレイトオブジェクト</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.6)}>実行時のポリモーフィズム</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["オブジェクト", "構造体・enum と impl", 0.02],
    ["カプセル化", "pub と非公開", 0.3],
    ["継承", "無い → トレイトで代わり", 0.6],
  ];
  return (
    <Center>
      <Col gap={30}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ minWidth: 320, textAlign: "center", padding: "12px 24px" }}>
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
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え：定義しだい
      </Title>
      <Gap h={40} />
      <Row gap={40}>
        <Ok d={at(0.15)} ok size={40}>オブジェクト</Ok>
        <Ok d={at(0.25)} ok size={40}>カプセル化</Ok>
        <Ok d={at(0.4)} ok={false} size={40}>継承</Ok>
      </Row>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={44}>継承の代わりは、トレイトでできる</Box>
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
        The Rust Programming Language 第 18 章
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
        次回：第 18 章 トレイトオブジェクト ― 違う型を、同じように扱う
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  three: Three,
  ch1: Ch1,
  gof: Gof,
  rustobj: RustObj,
  ch2: Ch2,
  encap: Encap,
  l1801: L1801,
  l1802a: L1802A,
  l1802b: L1802B,
  sync: Sync,
  hashset: HashSetScene,
  ch3: Ch3,
  outside: Outside,
  e0451: E0451,
  newfn: NewFn,
  use: Use,
  userun: UseRun,
  e0616: E0616,
  ch4: Ch4,
  inherit: Inherit,
  reasons: Reasons,
  default: Default,
  summaryrun: SummaryRun,
  poly: Poly,
  tradeoff: Tradeoff,
  traitobj: TraitObj,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
