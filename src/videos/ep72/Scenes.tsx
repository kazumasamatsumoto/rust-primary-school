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
const Pair: React.FC<{ snippet: typeof K.L2001; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Kw v={'println!("r1 is: {}", *r1);'} d={at(0.04)} size={56} />
      <Gap h={40} />
      <Terminal title="手元の出力（一部）" lines={pick("derefout", [2])} at={at(0.25)} perLine={at(0.03)} fontSize={30} width={1500} />
      <Gap h={50} />
      <Title d={at(0.6)} size={60} color={C.fire}>読むだけなのに？</Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        <span style={{ ...mono0, color: C.fire }}>unsafe</span> と書くと、
        <br />
        何ができるようになる？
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
        第 20 章 Unsafe Rust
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

/* ---------- 1 ---------- */

const Ch1 = () => <ChapterCard no="1" title="unsafe とは" sub="5 つの超能力" />;

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={20} center>
          <Title d={at(0.04)} size={40} color={C.dim}>コンパイラ</Title>
          <Ok d={at(0.1)} ok size={36}>確かめられた</Ok>
          <Ok d={at(0.2)} ok={false} size={36}>確かめられない（正しいかも）</Ok>
        </Col>
        <Arrow d={at(0.5)} />
        <Col gap={20} center>
          <Box d={at(0.55)} hot size={52} style={mono0}>unsafe {"{ ... }"}</Box>
          <Title d={at(0.62)} size={44}>「任せて」</Title>
        </Col>
      </Row>
    </Center>
  );
};

const Five = () => {
  const at = useAt();
  return (
    <Center>
      <List
        d={at(0.2)}
        step={0.08}
        size={38}
        items={[["生ポインタの参照外し（中身を読む・書く）"], ["unsafe な関数・メソッドを呼ぶ"], ["static mut を読む・書き換える"], ["unsafe trait を実装する"], ["union のフィールドを読む"]]}
      />
    </Center>
  );
};

const NotOff = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.04)} ok size={44}>借用チェックは、unsafe の中でも動く</Ok>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.35)} size={40}>unsafe ブロックは小さく</Box>
        <Box d={at(0.5)} hot size={40}>安全な関数で包む</Box>
      </Row>
    </Center>
  );
};

/* ---------- 2 ---------- */

const Ch2 = () => <ChapterCard no="2" title="生ポインタ" sub="*const T / *mut T" />;

const L2001 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2001} steps={[{ lines: [5], at: at(0.04) }, { lines: [6], at: at(0.25) }]} fontSize={40} width={1100} />
      <Gap h={40} />
      <Row gap={30}>
        <Points from="&raw const num" to="*const i32" d={at(0.5)} />
        <Points from="&raw mut num" to="*mut i32" d={at(0.6)} />
      </Row>
    </Center>
  );
};

const L2002 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={20}>
        <Ok d={at(0.04)} ok={false} size={32}>借用の決まりを守らない</Ok>
        <Ok d={at(0.1)} ok={false} size={32}>正しい所を指すとは限らない</Ok>
        <Ok d={at(0.16)} ok={false} size={32}>null もありうる</Ok>
      </Row>
      <Gap h={50} />
      <CodePanel snippet={K.L2002} highlight={[4]} at={at(0.4)} fontSize={42} width={1100} />
    </Center>
  );
};

const DerefOut = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.DEREFOUT} steps={[{ lines: [4], at: at(0.04) }, { lines: [6], at: at(0.3) }]} fontSize={30} width={760} />
        <Terminal title="手元の出力（一部）" lines={wrap(pick("derefout", range(2, 7)), 52)} at={at(0.35)} perLine={at(0.04)} fontSize={24} width={960} hot={/E0133|dereference of raw pointer$/} />
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.1)} ok size={36}>作る</Ok>
        <Ok d={at(0.35)} ok={false} size={36}>unsafe の外で読む</Ok>
      </Row>
    </Center>
  );
};

const L2003 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L2003} steps={[{ lines: [8, 9, 10], at: at(0.04) }, { lines: [5, 6], at: at(0.45) }]} fontSize={27} width={860} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2003[0][0], ...LOGS.l2003[0].slice(-2)]} at={at(0.25)} perLine={at(0.04)} fontSize={32} width={600} hot={/^r\d is/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} size={36} style={mono0}>*const</Box>
        <Box d={at(0.53)} size={36} style={mono0}>*mut</Box>
        <Arrow d={at(0.56)} />
        <Box d={at(0.6)} hot size={36} style={mono0}>num</Box>
        <Ok d={at(0.7)} ok={false} size={32}>参照ならコンパイルできない</Ok>
      </Row>
    </Center>
  );
};

/* ---------- 3 ---------- */

const Ch3 = () => <ChapterCard no="3" title="unsafe な関数" sub="split_at_mut / extern" />;

const Missing = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <Col gap={20}>
          <CodePanel snippet={K.MISSING} highlight={[5]} at={at(0.04)} fontSize={30} width={760} />
          <CodePanel snippet={K.UNSAFEFN} highlight={[5, 6, 7]} at={at(0.6)} fontSize={30} width={760} />
        </Col>
        <Terminal title="手元の出力（一部）" lines={wrap(pick("missing", range(2, 7)), 52)} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={960} hot={/E0133|call to unsafe function$/} />
      </Row>
    </Center>
  );
};

const L2004 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2004} highlight={[7]} at={at(0.04)} fontSize={36} width={1200} />
      <Gap h={40} />
      <Row gap={20}>
        <Seq items={["1", "2", "3", "4", "5", "6"]} d={at(0.3)} size={40} />
        <div style={{ width: 20 }} />
        <Arrow d={at(0.5)} />
        <Row gap={60}>
          <Seq items={["1", "2", "3"]} d={at(0.55)} size={40} />
          <Seq items={["4", "5", "6"]} d={at(0.6)} size={40} />
        </Row>
      </Row>
    </Center>
  );
};

const L2005 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2005} highlight={[7]} at={at(0.04)} fontSize={24} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（Listing 20-5・一部）" lines={pick("l2005", [2, 8, 9, 10, 11, 12])} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={1500} hot={/E0499|mutable borrow occurs/} />
    </Center>
  );
};

const L2006 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2006} steps={[{ lines: [6], at: at(0.04) }, { lines: [12], at: at(0.25) }, { lines: [13], at: at(0.6) }]} fontSize={25} width={1400} maxLines={15} />
    </Center>
  );
};

const SafeAbs = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={40}>
        <CodePanel snippet={K.L2006} steps={[{ lines: [8], at: at(0.04) }, { lines: [4], at: at(0.4) }]} fontSize={20} width={1080} maxLines={15} />
        <Col gap={24} center>
          <Box d={at(0.4)} size={34} style={mono0}>fn split_at_mut</Box>
          <Title d={at(0.45)} size={34}>外から見ると安全</Title>
          <Arrow d={at(0.5)} down />
          <Box d={at(0.55)} hot size={40}>安全な抽象</Box>
        </Col>
      </Row>
    </Center>
  );
};

const L2007 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2007} steps={[{ lines: [5], at: at(0.04) }, { lines: [8], at: at(0.2) }]} fontSize={26} width={1300} />
      <Gap h={20} />
      <Terminal title="手元の出力（Listing 20-7・一部）" lines={[LOGS.l2007[0][0], ...LOGS.l2007[0].slice(-2)]} at={at(0.55)} perLine={at(0.04)} fontSize={22} width={1300} />
      <Gap h={20} />
      <Ok d={at(0.7)} ok={false} size={32}>何も出なくても、未定義動作</Ok>
    </Center>
  );
};

const L2008 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L2008} steps={[{ lines: [1, 2], at: at(0.04) }, { lines: [6, 7], at: at(0.45) }]} fontSize={26} width={1100} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2008[0][0], ...LOGS.l2008[0].slice(-1)]} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={620} hot={/^Absolute/} />
      </Row>
    </Center>
  );
};

const L2009 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Row gap={30}>
        <CodePanel snippet={K.L2009} steps={[{ lines: [2], at: at(0.04) }, { lines: [6], at: at(0.3) }]} fontSize={26} width={1100} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2009[0][0], ...LOGS.l2009[0].slice(-1)]} at={at(0.35)} perLine={at(0.04)} fontSize={22} width={620} hot={/^Absolute/} />
      </Row>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={38}>safe ＝ 自分がする約束</Box>
    </Center>
  );
};

const NoMangle = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.NOMANGLE} steps={[{ lines: [380], at: at(0.04) }, { lines: [379], at: at(0.35) }]} fontSize={36} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} size={40}>C</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={40} style={mono0}>call_from_c</Box>
        <Title d={at(0.4)} size={36}>名前をそのまま残す</Title>
      </Row>
    </Center>
  );
};

/* ---------- 4 ---------- */

const Ch4 = () => <ChapterCard no="4" title="static・trait・union" sub="static mut / unsafe impl" />;

const L2010 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2010} highlight={[1]} at={at(0.04)} fontSize={38} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（Listing 20-10・一部）" lines={[LOGS.l2010[0][0], ...LOGS.l2010[0].slice(-1)]} at={at(0.4)} perLine={at(0.04)} fontSize={30} width={1300} hot={/^value is/} />
    </Center>
  );
};

const L2011 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2011} steps={[{ lines: [1], at: at(0.04) }, { lines: [7, 8, 9], at: at(0.2) }, { lines: [3, 4, 5], at: at(0.45) }, { lines: [14], at: at(0.65) }]} fontSize={22} width={1200} maxLines={18} />
        <Terminal title="手元の出力（一部）" lines={[LOGS.l2011[0][0], ...LOGS.l2011[0].slice(-1)]} at={at(0.3)} perLine={at(0.04)} fontSize={28} width={420} hot={/^COUNTER/} />
      </Row>
    </Center>
  );
};

const StaticRef = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.STATICREF} highlight={[16]} at={at(0.04)} fontSize={26} width={1300} />
      <Gap h={20} />
      <Terminal title="手元の出力（一部）" lines={[...pick("staticref", [2, 3, 4, 5, 6]), LOGS.staticref[0][11]]} at={at(0.3)} perLine={at(0.04)} fontSize={22} width={1500} hot={/shared reference to mutable static|deny\(static_mut_refs\)/} />
    </Center>
  );
};

const L2012 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L2012} steps={[{ lines: [2], at: at(0.04) }, { lines: [6], at: at(0.25) }]} fontSize={36} width={1100} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={36} style={mono0}>Send・Sync</Box>
        <Title d={at(0.38)} size={34}>を自分で付けるときも</Title>
        <Box d={at(0.6)} hot size={36} style={mono0}>union</Box>
        <Title d={at(0.63)} size={34}>のフィールドを読む</Title>
      </Row>
    </Center>
  );
};

const Miri = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Title d={at(0.04)} size={36} color={C.dim}>借用チェック</Title>
          <Box d={at(0.06)} size={38}>コンパイルのとき</Box>
        </Col>
        <Col gap={16} center>
          <Title d={at(0.1)} size={36} color={C.dim}>Miri</Title>
          <Box d={at(0.12)} hot size={38}>動かしながら</Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Kw v="cargo +nightly miri run" d={at(0.3)} size={44} color={C.fn} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok size={34}>見つかった → バグがある</Ok>
        <Ok d={at(0.65)} ok={false} size={34}>見つからない → 安全とは限らない</Ok>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const rows: [string, string[], string, number][] = [
    ["生ポインタ", ["&raw const", "*r1"], C.gold, 0.04],
    ["関数", ["unsafe fn", "extern \"C\""], C.fn, 0.2],
    ["static", ["static mut"], C.fire, 0.35],
    ["trait・union", ["unsafe impl", "union"], C.gold, 0.45],
  ];
  return (
    <Center pb={260}>
      <Col gap={22}>
        {rows.map(([h, items, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 300 }}>
              <Title d={at(d)} size={40} color={color}>{h}</Title>
            </div>
            {items.map((t, i) => (
              <Box key={t} d={at(d + 0.04 + i * 0.04)} size={36} style={mono0}>{t}</Box>
            ))}
          </Row>
        ))}
      </Col>
      <Gap h={30} />
      <Box d={at(0.7)} hot size={34}>どれも unsafe と書いた所だけ</Box>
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
      <Box d={at(0.1)} hot size={48}>5 つの力が使える</Box>
      <Gap h={30} />
      <Ok d={at(0.35)} ok size={40}>借用チェックは止まらない</Ok>
      <Gap h={30} />
      <Box d={at(0.6)} size={44}>正しさは、自分で保証する</Box>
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
        次回：第 20 章 高度なトレイト
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  why: Why,
  five: Five,
  notoff: NotOff,
  ch2: Ch2,
  l2001: L2001,
  l2002: L2002,
  derefout: DerefOut,
  l2003: L2003,
  ch3: Ch3,
  missing: Missing,
  l2004: L2004,
  l2005: L2005,
  l2006: L2006,
  safeabs: SafeAbs,
  l2007: L2007,
  l2008: L2008,
  l2009: L2009,
  nomangle: NoMangle,
  ch4: Ch4,
  l2010: L2010,
  l2011: L2011,
  staticref: StaticRef,
  l2012: L2012,
  miri: Miri,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
