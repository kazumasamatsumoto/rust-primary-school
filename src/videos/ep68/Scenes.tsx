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

/** 状態の札が矢印で並ぶ絵 */
const States: React.FC<{ d: number; hot?: number; names?: string[]; size?: number }> = ({ d, hot, names = ["Draft", "PendingReview", "Published"], size = 40 }) => (
  <Row gap={20}>
    {names.map((n, i) => (
      <Row key={n} gap={20}>
        {i > 0 && <Arrow d={d + i * 0.1 - 0.04} />}
        <Box d={d + i * 0.1} hot={hot === i} size={size} style={mono0}>{n}</Box>
      </Row>
    ))}
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.05)} size={48}>下書き</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} size={48}>レビュー待ち</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} hot size={48}>公開</Box>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.6)} ok={false} size={44}>公開前の中身を、外に出したくない</Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        公開前の記事の中身を、
        <br />
        <span style={{ color: C.fire }}>うっかり表示しない</span>
        <br />
        仕組みは作れる？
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
        第 18 章 Implementing an Object-Oriented Design Pattern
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

const Flow = () => {
  const at = useAt();
  const rules: [string, string][] = [
    ["1", "空の下書きで始まる"],
    ["2", "書けたら、レビューを頼む"],
    ["3", "承認されたら、公開"],
    ["4", "中身を返すのは、公開した記事だけ"],
  ];
  return (
    <Center>
      <Col gap={26}>
        {rules.map(([n, t], i) => (
          <Row key={n} gap={26}>
            <Chip v={n} d={at(0.03 + i * 0.12)} hot={i === 3} />
            <Title d={at(0.05 + i * 0.12)} size={50} color={i === 3 ? C.gold : C.text}>{t}</Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.8)}>ほかの操作は、何も起こさない（例：レビュー前の承認）</Label>
    </Center>
  );
};

const Pattern = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60} color={C.gold}>ステートパターン（state pattern）</Title>
      <Gap h={50} />
      <Row gap={40}>
        <Frame d={at(0.15)} title="Post" color={C.fn}>
          <Box d={at(0.2)} size={36} style={mono0}>state</Box>
        </Frame>
        <Arrow d={at(0.3)} />
        <Col gap={18}>
          <Box d={at(0.35)} size={36}>状態オブジェクト</Box>
          <Box d={at(0.6)} hot size={34}>ふるまい</Box>
          <Box d={at(0.7)} hot size={34}>次の状態への移り方</Box>
        </Col>
      </Row>
      <Gap h={30} />
      <Label d={at(0.8)}>値（Post）は、状態ごとの違いを知らない</Label>
    </Center>
  );
};

/* ---------- 1. 状態オブジェクトで作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="状態オブジェクトで作る" sub="Box<dyn State>" />;

const L1811 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1811} steps={[{ lines: [7], at: at(0.05) }, { lines: [10], at: at(0.3) }, { lines: [13], at: at(0.6) }]} fontSize={26} width={1300} maxLines={14} />
    </Center>
  );
};

const L1812 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1812} steps={[{ lines: [2], at: at(0.05) }, { lines: [9], at: at(0.55) }]} fontSize={26} width={1200} maxLines={13} />
    </Center>
  );
};

const L1815 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L1815A} highlight={[28]} at={at(0.05)} fontSize={24} width={760} maxLines={5} />
        <CodePanel snippet={K.L1815B} steps={[{ lines: [34], at: at(0.1) }, { lines: [41], at: at(0.5) }, { lines: [49], at: at(0.72) }]} fontSize={24} width={900} maxLines={13} />
      </Row>
    </Center>
  );
};

const Take = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Frame d={at(0.02)} title="state" color={C.fn}>
          <Box d={at(0.06)} size={38} style={mono0}>Some(Draft)</Box>
        </Frame>
        <Arrow d={at(0.2)} />
        <Title d={at(0.22)} size={50} color={C.fire}><span style={mono0}>take()</span></Title>
        <Arrow d={at(0.26)} />
        <Col gap={20}>
          <Box d={at(0.3)} hot size={36} style={mono0}>Draft（取り出した）</Box>
          <Box d={at(0.36)} size={36} style={mono0}>state = None</Box>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.65)}>構造体のフィールドは、空にできない → None を残す</Label>
    </Center>
  );
};

const L1816 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1816} steps={[{ lines: [58], at: at(0.15) }, { lines: [70], at: at(0.55) }]} fontSize={26} width={1200} maxLines={12} />
    </Center>
  );
};

const L1817 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1817} highlight={[23]} at={at(0.05)} fontSize={44} width={1500} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={36} style={mono0}>as_ref()</Box>
        <Title d={at(0.38)} size={36}>中を借りる</Title>
        <Box d={at(0.6)} size={36} style={mono0}>unwrap()</Box>
        <Title d={at(0.63)} size={36}>いつも Some</Title>
      </Row>
    </Center>
  );
};

const NoAsRef = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.NOASREF} highlight={[19]} at={at(0.05)} fontSize={34} width={1500} />
      <Gap h={30} />
      <Terminal title="手元の出力（本文にはない・一部）" lines={pick("noasref", [2, 3, 5, 6, 15])} at={at(0.25)} perLine={at(0.05)} fontSize={26} width={1500} hot={/E0507|as_ref/} />
    </Center>
  );
};

const L1818 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L1818A} highlight={[44]} at={at(0.05)} fontSize={36} width={1300} />
      <Gap h={30} />
      <CodePanel snippet={K.L1818B} highlight={[91]} at={at(0.55)} fontSize={36} width={1300} />
    </Center>
  );
};

const PrintCode = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.PRINT} steps={[{ lines: [7], at: at(0.05) }, { lines: [9, 10], at: at(0.6) }]} fontSize={24} width={1300} maxLines={17} />
    </Center>
  );
};

const PrintRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない・一部）" lines={pick("print", [0, 11, 12, 13, 14, 15])} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1400} hot={/^published/} />
      <Gap h={30} />
      <Label d={at(0.55)}>レビュー前の approve は効かない</Label>
    </Center>
  );
};

/* ---------- 2. 良いところと弱いところ ---------- */

const Ch2 = () => <ChapterCard no="2" title="良いところと弱いところ" sub="trade-offs" />;

const Merits = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30}>
        <Ok d={at(0.02)} ok size={44}><Code>Post</Code> のメソッドに <Code>match</Code> は要らない</Ok>
        <Ok d={at(0.35)} ok size={44}>公開後のふるまいは <Code>Published</Code> を見れば分かる</Ok>
        <Ok d={at(0.7)} ok size={44}>新しい状態は、構造体を 1 つ足すだけ</Ok>
      </Col>
    </Center>
  );
};

const Enum = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>なぜ enum ではないのか</Title>
      <Gap h={40} />
      <Row gap={24}>
        {["content", "approve", "request_review"].map((m, i) => (
          <Col key={m} gap={14} center>
            <Box d={at(0.25 + i * 0.08)} size={34} style={mono0}>{m}</Box>
            <Box d={at(0.3 + i * 0.08)} size={30} style={{ ...mono0, borderColor: C.red }}>match …</Box>
          </Col>
        ))}
      </Row>
      <Gap h={40} />
      <Label d={at(0.7)}>値を調べる所すべてに match → 繰り返しが増えやすい</Label>
    </Center>
  );
};

const Coupled = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48} color={C.red}>弱いところ 1：状態どうしがつながる</Title>
      <Gap h={50} />
      <States d={at(0.15)} names={["PendingReview", "Scheduled", "Published"]} hot={1} />
      <Gap h={40} />
      <Label d={at(0.6)}>Scheduled を足すと、PendingReview の approve も直す</Label>
    </Center>
  );
};

const Dup = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Title d={at(0.02)} size={44} color={C.red}>弱いところ 2：同じような処理が重なる</Title>
      <Gap h={24} />
      <CodePanel snippet={K.POSTDUP} steps={[{ lines: [23, 24], at: at(0.1) }, { lines: [29, 30], at: at(0.3) }]} fontSize={26} width={1200} maxLines={11} />
    </Center>
  );
};

/* ---------- 3. 状態を型にする ---------- */

const Ch3 = () => <ChapterCard no="3" title="状態を型にする" sub="DraftPost → Post" />;

const L1819 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1819} steps={[{ lines: [5], at: at(0.05) }, { lines: [10], at: at(0.25) }, { lines: [21, 22], at: at(0.6) }]} fontSize={26} width={1100} maxLines={13} />
    </Center>
  );
};

const L1820 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L1820} steps={[{ lines: [30], at: at(0.05) }, { lines: [42], at: at(0.55) }]} fontSize={24} width={1100} maxLines={10} />
      <Gap h={24} />
      <States d={at(0.7)} names={["DraftPost", "PendingReviewPost", "Post"]} hot={2} size={30} />
    </Center>
  );
};

const L1821 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L1821} steps={[{ lines: [8, 10], at: at(0.05) }]} fontSize={24} width={1000} maxLines={13} />
        <Terminal title="手元の出力（Listing 18-21・一部）" lines={pick("typed", [0, 3])} at={at(0.6)} perLine={at(0.04)} fontSize={28} width={700} hot={/Running/} />
      </Row>
    </Center>
  );
};

const TyErr = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.TYERR} highlight={[7]} at={at(0.2)} fontSize={28} width={1300} maxLines={14} />
    </Center>
  );
};

const E0599 = () => <T k="typeerr" title="手元の出力（本文にはない）" size={28} hot={/E0599|not a method/} />;

const Tradeoff = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.05)} size={40}>移り方が Post の外に出る</Box>
        <Title d={at(0.15)} size={60} color={C.fire}>⇄</Title>
        <Box d={at(0.3)} hot size={40}>ありえない状態を型で防ぐ</Box>
      </Row>
      <Gap h={60} />
      <Label d={at(0.7)}>公開前の中身を出すバグは、本番の前に見つかる</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Box<dyn State>", "ルールを状態の中にまとめる", 0.02],
    ["DraftPost", "状態を型に → コンパイルで止まる", 0.35],
    ["OOP", "オブジェクト指向の形が、いつも一番とは限らない", 0.65],
  ];
  return (
    <Center>
      <Col gap={40}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ ...mono0, minWidth: 400, textAlign: "center", padding: "12px 24px" }}>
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
        答え：作れる
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        <Row gap={24}>
          <Box d={at(0.2)} size={38}>状態オブジェクト</Box>
          <Arrow d={at(0.25)} />
          <Box d={at(0.3)} size={38}>空の文字列を返す</Box>
        </Row>
        <Row gap={24}>
          <Box d={at(0.55)} size={38}>状態を型にする</Box>
          <Arrow d={at(0.6)} />
          <Box d={at(0.65)} hot size={38}>コンパイルで止まる</Box>
        </Row>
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
        次回：第 19 章 パターンが使える場所
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  flow: Flow,
  pattern: Pattern,
  ch1: Ch1,
  l1811: L1811,
  l1812: L1812,
  l1815: L1815,
  take: Take,
  l1816: L1816,
  l1817: L1817,
  noasref: NoAsRef,
  l1818: L1818,
  printcode: PrintCode,
  printrun: PrintRun,
  ch2: Ch2,
  merits: Merits,
  enum: Enum,
  coupled: Coupled,
  dup: Dup,
  ch3: Ch3,
  l1819: L1819,
  l1820: L1820,
  l1821: L1821,
  tyerr: TyErr,
  e0599: E0599,
  tradeoff: Tradeoff,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
