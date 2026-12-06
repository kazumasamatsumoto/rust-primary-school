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
        <Box d={at(0.04)} size={56} style={mono0}>match</Box>
        <Title d={at(0.1)} size={56}>だけ？</Title>
      </Row>
      <Gap h={70} />
      <Row gap={0}>
        <Kw v="let " d={at(0.45)} size={80} />
        <Box d={at(0.5)} hot size={80} style={{ ...mono0, padding: "6px 30px" }}>x</Box>
        <Kw v=" = 5;" d={at(0.5)} size={80} />
      </Row>
      <Gap h={30} />
      <Label d={at(0.65)}>この x も、パターン</Label>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={96}>
        パターンは、
        <br />
        Rust の<span style={{ color: C.fire }}>どこで</span>使える？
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
        第 19 章 All the Places Patterns Can Be Used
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

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44} style={mono0}>(1, 2, 3)</Box>
        <Title d={at(0.12)} size={44} color={C.dim}>値</Title>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} hot size={44} style={mono0}>(x, y, z)</Box>
        <Title d={at(0.3)} size={44} color={C.dim}>パターン</Title>
      </Row>
      <Gap h={60} />
      <Col gap={24}>
        <Ok d={at(0.4)} ok size={40}>形を比べる（要素は 3 つ？）</Ok>
        <Ok d={at(0.65)} ok size={40}>合えば、中の値に名前を付ける</Ok>
      </Col>
    </Center>
  );
};

/* ---------- 1. match と let ---------- */

const Ch1 = () => <ChapterCard no="1" title="match と let" sub="let x = 5;" />;

const Arms = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title={<>match <i>VALUE</i></>} color={C.fn}>
        <Col gap={18}>
          {[0, 1].map((i) => (
            <Row key={i} gap={20}>
              <Slot v="PATTERN" d={at(0.08 + i * 0.06)} hot />
              <Kw v="=>" d={at(0.1 + i * 0.06)} color={C.fire} size={40} />
              <Slot v="EXPRESSION" d={at(0.12 + i * 0.06)} />
            </Row>
          ))}
        </Col>
      </Frame>
      <Gap h={50} />
      <Col gap={18}>
        <Row gap={20}>
          <Box d={at(0.45)} hot size={40} style={mono0}>None</Box>
          <Kw v="=> None," d={at(0.47)} size={40} />
        </Row>
        <Row gap={20}>
          <Box d={at(0.55)} hot size={40} style={mono0}>Some(i)</Box>
          <Kw v="=> Some(i + 1)," d={at(0.57)} size={40} />
        </Row>
      </Col>
      <Gap h={24} />
      <Label d={at(0.7)}>Listing 6-5 の match（x は Option&lt;i32&gt;）</Label>
    </Center>
  );
};

const Exhaust = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>match は、すべての場合を扱う</Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={80} style={{ ...mono0, padding: "10px 44px" }}>_</Box>
        <Col gap={20}>
          <Ok d={at(0.4)} ok size={38}>何にでも合う → 最後の腕に置ける</Ok>
          <Ok d={at(0.65)} ok={false} size={38}>名前は付けない（値を使わない）</Ok>
        </Col>
      </Row>
    </Center>
  );
};

const NoMatch = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.NOMATCH} steps={[{ lines: [4], at: at(0.05) }, { lines: [5], at: at(0.45) }]} fontSize={40} width={1300} />
    </Center>
  );
};

const E0004 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない・一部）" lines={pick("nomatch", [0, 2, 3, 5, 6, 18, 19, 20, 22])} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={/E0004|not covered|None =>/} />
    </Center>
  );
};

const Let = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Kw v="let" d={at(0.04)} size={56} />
        <Slot v="PATTERN" d={at(0.08)} hot />
        <Kw v="=" d={at(0.1)} size={56} />
        <Slot v="EXPRESSION" d={at(0.12)} />
        <Kw v=";" d={at(0.12)} size={56} />
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.45)} hot size={56} style={{ ...mono0, padding: "10px 36px" }}>x</Box>
        <Arrow d={at(0.5)} />
        <Title d={at(0.55)} size={48}>何でも x に結び付ける</Title>
      </Row>
    </Center>
  );
};

const L1901 = () => {
  const at = useAt();
  const vs: [string, string][] = [["1", "x"], ["2", "y"], ["3", "z"]];
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1901} highlight={[3]} at={at(0.05)} fontSize={56} width={1100} />
      <Gap h={60} />
      <Row gap={50}>
        {vs.map(([v, n], i) => (
          <Row key={n} gap={16}>
            <Cell v={v} d={at(0.4 + i * 0.12)} />
            <Arrow d={at(0.43 + i * 0.12)} />
            <Cell v={n} d={at(0.46 + i * 0.12)} hot />
          </Row>
        ))}
      </Row>
    </Center>
  );
};

const L1902 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1902} highlight={[3]} at={at(0.05)} fontSize={56} width={1100} />
      <Gap h={60} />
      <Row gap={40}>
        <Box d={at(0.35)} size={44}>パターン 2 つ</Box>
        <Title d={at(0.4)} size={60} color={C.red}>≠</Title>
        <Box d={at(0.45)} size={44}>要素 3 つ</Box>
      </Row>
    </Center>
  );
};

const E0308 = () => <T k="tuple" title="手元の出力（Listing 19-2）" size={28} hot={/E0308|expected a tuple/} />;

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30}>
        <Ok d={at(0.04)} ok size={42}>数をそろえる → <Code>let (x, y, z) = (1, 2, 3);</Code></Ok>
        <Ok d={at(0.4)} ok size={42}>要らない値は <Code>_</Code> や <Code>..</Code> で無視する</Ok>
      </Col>
      <Gap h={40} />
      <Label d={at(0.7)}>_ と .. は、この章の後の節（Pattern Syntax）でくわしく</Label>
    </Center>
  );
};

/* ---------- 2. if let と while let ---------- */

const Ch2 = () => <ChapterCard no="2" title="if let と while let" sub="if let Ok(age) = age" />;

const L1903 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1903} steps={[{ lines: [6], at: at(0.05) }, { lines: [8], at: at(0.3) }, { lines: [10], at: at(0.5) }, { lines: [16], at: at(0.75) }]} fontSize={21} width={1300} maxLines={19} />
    </Center>
  );
};

const Color = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={20}>
        <Ok d={at(0.02)} ok={false} size={32}>favorite_color は None</Ok>
        <Ok d={at(0.1)} ok={false} size={32}>is_tuesday は false</Ok>
        <Ok d={at(0.2)} ok size={32}>"34" → 34 &gt; 30</Ok>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（Listing 19-3）" lines={L("color")} at={at(0.35)} perLine={at(0.04)} fontSize={32} width={1400} hot={/purple/} />
    </Center>
  );
};

const Shadow = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Row gap={40}>
        <Frame d={at(0.02)} title="外の age" color={C.dim}>
          <Box d={at(0.06)} size={38} style={mono0}>Result&lt;u8, _&gt;</Box>
        </Frame>
        <Arrow d={at(0.2)} />
        <Frame d={at(0.25)} title="新しい age" color={C.gold}>
          <Box d={at(0.3)} hot size={38} style={mono0}>u8（Ok の中身）</Box>
        </Frame>
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.L1903} highlight={[10]} at={at(0.35)} fontSize={30} width={1200} maxLines={5} />
    </Center>
  );
};

const NoExhaust = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={20} center>
          <Box d={at(0.04)} size={44} style={mono0}>match</Box>
          <Ok d={at(0.1)} ok size={36}>漏れを確かめる</Ok>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.2)} size={44} style={mono0}>if let</Box>
          <Ok d={at(0.26)} ok={false} size={36}>漏れを確かめない</Ok>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.55)}>最後の else を消しても、コンパイラは何も言わない</Label>
    </Center>
  );
};

const L1904 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1904} steps={[{ lines: [3, 4], at: at(0.05) }, { lines: [10], at: at(0.35) }]} fontSize={32} width={1300} maxLines={10} />
    </Center>
  );
};

const WhileRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 19-4）" lines={L("whilelet")} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={1300} hot={/^\d$/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={36} style={mono0}>Ok(value)</Box>
        <Title d={at(0.38)} size={36}>回る</Title>
        <Box d={at(0.55)} size={36} style={{ ...mono0, borderColor: C.red }}>Err</Box>
        <Title d={at(0.58)} size={36}>送る側が消えたら終わる</Title>
      </Row>
    </Center>
  );
};

/* ---------- 3. for と関数の引数 ---------- */

const Ch3 = () => <ChapterCard no="3" title="for と関数の引数" sub="(index, value)" />;

const L1905 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1905} highlight={[5]} at={at(0.05)} fontSize={40} width={1400} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={40} style={mono0}>enumerate()</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={40}>(番号, 値)</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40} style={mono0}>(index, value)</Box>
      </Row>
    </Center>
  );
};

const ForRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>最初のタプル</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={40}>番号 0 と 値 a</Box>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（Listing 19-5）" lines={L("forloop")} at={at(0.3)} perLine={at(0.04)} fontSize={32} width={1300} hot={/is at index/} />
    </Center>
  );
};

const L1906 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1906} highlight={[2]} at={at(0.05)} fontSize={52} width={1100} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} hot size={44} style={mono0}>x</Box>
        <Title d={at(0.45)} size={44}>も、パターン（let の x と同じ）</Title>
      </Row>
    </Center>
  );
};

const L1907 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1907} steps={[{ lines: [1], at: at(0.05) }, { lines: [7], at: at(0.6) }]} fontSize={38} width={1400} />
    </Center>
  );
};

const Coords = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={24}>
        <Box d={at(0.02)} size={40} style={mono0}>&amp;(3, 5)</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={40} style={mono0}>&amp;(x, y)</Box>
        <Title d={at(0.15)} size={40}>x = 3、y = 5</Title>
      </Row>
      <Gap h={40} />
      <Terminal title="手元の出力（Listing 19-7）" lines={L("coords")} at={at(0.2)} perLine={at(0.04)} fontSize={32} width={1300} hot={/Current/} />
      <Gap h={30} />
      <Label d={at(0.65)}>クロージャの引数でも、同じように使える</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const PLACES = ["match", "let", "if let", "while let", "for", "関数の引数", "クロージャの引数"];

const Recap = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={18}>
        {PLACES.slice(0, 4).map((p, i) => (
          <Box key={p} d={at(0.02 + i * 0.04)} size={40} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={18} />
      <Row gap={18}>
        {PLACES.slice(4).map((p, i) => (
          <Box key={p} d={at(0.18 + i * 0.04)} size={40} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={60} />
      <Title d={at(0.5)} size={46} color={C.gold}>ただし、どこでも同じには使えない</Title>
      <Gap h={20} />
      <Label d={at(0.7)}>必ず合うパターンが要る場所もある</Label>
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
        {PLACES.slice(0, 4).map((p, i) => (
          <Box key={p} d={at(0.1 + i * 0.08)} hot size={40} style={mono0}>{p}</Box>
        ))}
      </Row>
      <Gap h={18} />
      <Row gap={18}>
        {PLACES.slice(4).map((p, i) => (
          <Box key={p} d={at(0.45 + i * 0.08)} hot size={40} style={mono0}>{p}</Box>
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
        次回：第 19 章 合わないことがあるパターン
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  what: What,
  ch1: Ch1,
  arms: Arms,
  exhaust: Exhaust,
  nomatch: NoMatch,
  e0004: E0004,
  let: Let,
  l1901: L1901,
  l1902: L1902,
  e0308: E0308,
  fix: Fix,
  ch2: Ch2,
  l1903: L1903,
  color: Color,
  shadow: Shadow,
  noexhaust: NoExhaust,
  l1904: L1904,
  whilerun: WhileRun,
  ch3: Ch3,
  l1905: L1905,
  forrun: ForRun,
  l1906: L1906,
  l1907: L1907,
  coords: Coords,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
