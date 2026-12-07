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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Kw v="let Some(x) = value;" d={at(0.04)} size={60} />
        <Ok d={at(0.2)} ok={false} size={40}>通らない</Ok>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Kw v="if let Some(x) = value" d={at(0.55)} size={60} />
        <Ok d={at(0.65)} ok size={40}>通る</Ok>
      </Row>
      <Gap h={40} />
      <Title d={at(0.8)} size={60} color={C.fire}>なぜ？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={92}>
        <span style={{ color: C.fire }}>合わないことがある</span>
        <br />
        パターンは、どこに書ける？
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
        第 19 章 Refutability: Whether a Pattern Might Fail to Match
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

const Two = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>パターンには 2 種類</Title>
      <Gap h={60} />
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.25)} hot size={48} style={mono0}>irrefutable</Box>
          <Ok d={at(0.3)} ok size={38}>必ず合う</Ok>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.5)} size={48} style={{ ...mono0, borderColor: C.fire }}>refutable</Box>
          <Ok d={at(0.55)} ok={false} size={38}>合わないことがある</Ok>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 1 ---------- */

const Ch1 = () => <ChapterCard no="1" title="必ず合う・合わないことがある" sub="irrefutable / refutable" />;

const Irref = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Kw v="let" d={at(0.04)} size={80} />
        <Box d={at(0.08)} hot size={80} style={{ ...mono0, padding: "6px 30px" }}>x</Box>
        <Kw v="= 5;" d={at(0.08)} size={80} />
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Seq items={["5", "-1", "100"]} d={at(0.3)} />
        <Arrow d={at(0.45)} />
        <Ok d={at(0.5)} ok size={40}>どれでも x に合う</Ok>
      </Row>
      <Gap h={40} />
      <Tag v="irrefutable" d={at(0.7)} color={C.gold} />
    </Center>
  );
};

const Ref = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Kw v="if let" d={at(0.04)} size={60} />
        <Box d={at(0.08)} hot size={60} style={{ ...mono0, padding: "6px 24px" }}>Some(x)</Box>
        <Kw v="= a_value" d={at(0.08)} size={60} />
      </Row>
      <Gap h={60} />
      <Col gap={24}>
        <Row gap={24}>
          <Box d={at(0.3)} size={40} style={mono0}>Some(5)</Box>
          <Arrow d={at(0.33)} />
          <Ok d={at(0.36)} ok size={38}>合う（x は 5）</Ok>
        </Row>
        <Row gap={24}>
          <Box d={at(0.45)} size={40} style={mono0}>None</Box>
          <Arrow d={at(0.48)} />
          <Ok d={at(0.51)} ok={false} size={38}>合わない</Ok>
        </Row>
      </Col>
      <Gap h={40} />
      <Tag v="refutable" d={at(0.7)} color={C.fire} />
    </Center>
  );
};

const Places = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>必ず合うパターンだけを受け取る</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.15)} hot size={44}>関数の引数</Box>
        <Box d={at(0.2)} hot size={44} style={mono0}>let</Box>
        <Box d={at(0.25)} hot size={44} style={mono0}>for</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.6)}>合わなかったとき、することがないから</Label>
    </Center>
  );
};

const Cond = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>どちらも受け取る</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.12)} size={44} style={mono0}>if let</Box>
        <Box d={at(0.17)} size={44} style={mono0}>while let</Box>
        <Box d={at(0.22)} size={44} style={mono0}>let...else</Box>
      </Row>
      <Gap h={50} />
      <Col gap={20}>
        <Ok d={at(0.35)} ok size={38}>refutable（合わないことがある）</Ok>
        <Ok d={at(0.5)} ok size={38}>irrefutable（必ず合う）… ただし警告</Ok>
      </Col>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={20} center>
          <Box d={at(0.04)} size={40}>合った</Box>
          <Arrow d={at(0.08)} down />
          <Box d={at(0.12)} hot size={40}>こちらの処理</Box>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.16)} size={40}>合わない</Box>
          <Arrow d={at(0.2)} down />
          <Box d={at(0.24)} size={40}>あちらの処理</Box>
        </Col>
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={44} color={C.gold}>必ず合うなら、分ける意味がない</Title>
    </Center>
  );
};

const Errors = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>エラーに出てきたら</Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={44}>パターンを変える</Box>
        <Title d={at(0.4)} size={44} color={C.dim}>か</Title>
        <Box d={at(0.45)} hot size={44}>書く場所（構文）を変える</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.65)}>どちらにするかは、どう動かしたいかで決める</Label>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="let・for・引数に Some(x)" sub="let Some(x) = some_option_value;" />;

const L1908 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1908} highlight={[4]} at={at(0.05)} fontSize={48} width={1300} />
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.4)} size={40} style={mono0}>some_option_value</Box>
        <Title d={at(0.45)} size={40}>は</Title>
        <Box d={at(0.5)} size={40} style={{ ...mono0, borderColor: C.red }}>None</Box>
      </Row>
    </Center>
  );
};

const E0005 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-8）" lines={wrap(L("letsome"), 96)} at={at(0.04)} perLine={at(0.03)} fontSize={24} width={1500} hot={/E0005|not covered/} />
    </Center>
  );
};

const Help = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-8・一部）" lines={wrap(pick("letsome", [8, 11, 12, 13, 14]), 86)} at={at(0.04)} perLine={at(0.05)} fontSize={26} width={1500} hot={/irrefutable|let\.\.\.else|else \{/} />
    </Center>
  );
};

const L1909 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1909} steps={[{ lines: [4], at: at(0.05) }, { lines: [5], at: at(0.45) }]} fontSize={48} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38}>合わなければ</Box>
        <Arrow d={at(0.33)} />
        <Box d={at(0.36)} hot size={38}>波かっこの中（return で抜ける）</Box>
      </Row>
    </Center>
  );
};

const LetElse = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.LETELSE} steps={[{ lines: [2], at: at(0.05) }, { lines: [10, 11], at: at(0.5) }]} fontSize={30} width={1300} />
    </Center>
  );
};

const LetElseRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない）" lines={L("letelse")} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={1300} hot={/x = 3|no value/} />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.35)} ok size={36}><Code>Some(3)</Code> → x = 3</Ok>
        <Ok d={at(0.55)} ok={false} size={36}><Code>None</Code> → else</Ok>
      </Row>
    </Center>
  );
};

const ForSome = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.FORSOME} steps={[{ lines: [2], at: at(0.05) }, { lines: [4], at: at(0.35) }]} fontSize={38} width={1300} />
    </Center>
  );
};

const ForErr = () => (
  <T k="forsome" title="手元の出力（本文にはない）" size={30} hot={/E0005|not covered/} />
);

const Param = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.PARAM} highlight={[1]} at={at(0.04)} fontSize={34} width={1400} />
      <Gap h={30} />
      <Terminal title="手元の出力（本文にはない・一部）" lines={pick("param", [2, 3, 4, 5, 6])} at={at(0.3)} perLine={at(0.04)} fontSize={28} width={1400} hot={/E0005|not covered/} />
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="条件の構文に、必ず合うパターン" sub="let x = 5 else { ... }" />;

const L1910 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1910} highlight={[3]} at={at(0.05)} fontSize={48} width={1200} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} hot size={44} style={mono0}>x</Box>
        <Title d={at(0.45)} size={44}>は、必ず合う</Title>
      </Row>
    </Center>
  );
};

const LetX = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-10・一部）" lines={pick("letx", [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1500} hot={/unreachable|always/} />
    </Center>
  );
};

const IfLet = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={30}>
        <CodePanel snippet={K.IFLET} highlight={[2]} at={at(0.04)} fontSize={30} width={680} />
        <Terminal title="手元の出力（本文にはない・一部）" lines={pick("iflet", [2, 3, 4, 5, 6, 7, 8, 9])} at={at(0.3)} perLine={at(0.04)} fontSize={21} width={1040} hot={/irrefutable|useless|replacing/} />
      </Row>
    </Center>
  );
};

const Arms = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="match value" color={C.fn}>
        <Col gap={18}>
          <Row gap={20}>
            <Box d={at(0.1)} size={40} style={{ ...mono0, borderColor: C.fire }}>Some(1)</Box>
            <Kw v="=> ...," d={at(0.12)} size={40} />
            <Title d={at(0.14)} size={34} color={C.fire}>refutable</Title>
          </Row>
          <Row gap={20}>
            <Box d={at(0.2)} size={40} style={{ ...mono0, borderColor: C.fire }}>Some(2)</Box>
            <Kw v="=> ...," d={at(0.22)} size={40} />
            <Title d={at(0.24)} size={34} color={C.fire}>refutable</Title>
          </Row>
          <Row gap={20}>
            <Box d={at(0.55)} hot size={40} style={mono0}>_</Box>
            <Kw v="=> ...," d={at(0.57)} size={40} />
            <Title d={at(0.6)} size={34} color={C.gold}>irrefutable（最後の腕）</Title>
          </Row>
        </Col>
      </Frame>
    </Center>
  );
};

const LastArm = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={30}>
        <CodePanel snippet={K.LASTARM} steps={[{ lines: [5], at: at(0.04) }, { lines: [6], at: at(0.3) }]} fontSize={26} width={820} />
        <Terminal title="手元の出力（本文にはない・一部）" lines={pick("lastarm", [2, 3, 4, 5, 6, 7, 8, 14])} at={at(0.4)} perLine={at(0.04)} fontSize={22} width={900} hot={/unreachable|matches any|no value/} />
      </Row>
    </Center>
  );
};

const OneArm = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={40}>
        <CodePanel snippet={K.ONEARM} highlight={[5]} at={at(0.04)} fontSize={32} width={820} />
        <Terminal title="手元の出力（本文にはない）" lines={L("onearm")} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={820} hot={/^5$/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.55)} ok size={36}>警告なしで動く</Ok>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={36} style={mono0}>let x = value;</Box>
        <Title d={at(0.68)} size={36}>で足りる</Title>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string[], string, number][] = [
    ["必ず合うものだけ", ["関数の引数", "let", "for"], C.gold, 0.04],
    ["どちらも（必ず合うと警告）", ["if let", "while let", "let...else"], C.fn, 0.3],
    ["match の腕", ["refutable", "最後だけ irrefutable"], C.fire, 0.6],
  ];
  return (
    <Center>
      <Col gap={36}>
        {rows.map(([h, items, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 560 }}>
              <Title d={at(d)} size={38} color={color}>{h}</Title>
            </div>
            {items.map((t, i) => (
              <Box key={t} d={at(d + 0.04 + i * 0.04)} size={36} style={mono0}>{t}</Box>
            ))}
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
      <Row gap={18}>
        {["if let", "while let", "let...else", "match の腕"].map((p, i) => (
          <Box key={p} d={at(0.1 + i * 0.08)} hot size={42} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={40} />
      <Row gap={18}>
        {["let", "for", "関数の引数"].map((p, i) => (
          <Ok key={p} d={at(0.6 + i * 0.06)} ok={false} size={36}>{p}</Ok>
        ))}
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
        The Rust Programming Language 第 19 章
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
        次回：第 19 章 パターンの書き方
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  two: Two,
  ch1: Ch1,
  irref: Irref,
  ref: Ref,
  places: Places,
  cond: Cond,
  why: Why,
  errors: Errors,
  ch2: Ch2,
  l1908: L1908,
  e0005: E0005,
  help: Help,
  l1909: L1909,
  letelse: LetElse,
  letelserun: LetElseRun,
  forsome: ForSome,
  forerr: ForErr,
  param: Param,
  ch3: Ch3,
  l1910: L1910,
  letx: LetX,
  iflet: IfLet,
  arms: Arms,
  lastarm: LastArm,
  onearm: OneArm,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
