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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok size={48}><Code>*参照</Code></Ok>
        <Ok d={at(0.2)} ok size={48}><Code>*Box</Code></Ok>
        <Ok d={at(0.5)} ok={false} size={48}><Code>*自分の型</Code></Ok>
      </Row>
      <Gap h={60} />
      <Title d={at(0.6)} size={60}>
        自分で作った型だと<span style={{ color: C.red }}>コンパイルエラー</span>
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        自分で作った型に
        <br />
        参照と同じ <span style={{ ...mono0, color: C.fire }}>*</span> を
        <br />
        使えるようにするには？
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
        第 15 章 Treating Smart Pointers Like Regular References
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

/* ---------- 1. 参照をたどる * ---------- */

const Ch1 = () => <ChapterCard no="1" title="参照をたどる *" sub="dereference operator" />;

const ArrowScene = () => {
  const at = useAt();
  return (
    <Center>
      <Points from="y" to="5" d={at(0.02)} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={64} style={mono0}>*y</Box>
        <Label d={at(0.4)}>＝ 矢印をたどって値を取り出す</Label>
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={52}>
        参照外し <span style={{ ...mono0, color: C.fn }}>dereference</span>
      </Title>
    </Center>
  );
};

const L1506 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1506} steps={[{ lines: [3], at: at(0.02) }, { lines: [5], at: at(0.3) }, { lines: [6], at: at(0.55) }]} fontSize={46} width={1100} />
    </Center>
  );
};

const RefRun = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-6）" lines={L("ref")} at={at(0.04)} perLine={at(0.06)} fontSize={42} width={1500} />
      <Gap h={40} />
      <Ok d={at(0.45)} ok size={40}>何も出ない ＝ assert_eq! が 2 つとも通った</Ok>
    </Center>
  );
};

const RefCmp = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.CMP} highlight={[6]} at={at(0.02)} fontSize={38} width={1000} />
      <Gap h={24} />
      <Terminal title="手元の出力（一部）" lines={L("refcmp").slice(0, 8)} at={at(0.15)} perLine={at(0.03)} fontSize={28} width={1500} bad={/^error|no implementation/} />
    </Center>
  );
};

/* ---------- 2. Box も参照のように ---------- */

const Ch2 = () => <ChapterCard no="2" title="Box も参照のように" sub="Box<T>" />;

const L1507 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L1507} steps={[{ lines: [3], at: at(0.02) }, { lines: [6], at: at(0.35) }]} fontSize={30} width={1000} />
      <Gap h={24} />
      <Row gap={30}>
        <Terminal title="手元の出力" lines={L("box")} at={at(0.6)} perLine={at(0.04)} fontSize={24} width={1150} />
        <Ok d={at(0.75)} ok size={36}>これも通る</Ok>
      </Row>
    </Center>
  );
};

const Copy = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={20} center>
          <Label d={at(0.02)}>参照</Label>
          <Points from="&x" to="x の 5" d={at(0.05)} />
        </Col>
        <Col gap={20} center>
          <Label d={at(0.2)}>Box</Label>
          <Points from="Box::new(x)" to="コピーした 5" d={at(0.25)} hot />
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.65)} size={52}>
        どちらも <span style={{ ...mono0, color: C.fire }}>*y</span> で値に届く
      </Title>
    </Center>
  );
};

/* ---------- 3. 自分で MyBox を作る ---------- */

const Ch3 = () => <ChapterCard no="3" title="自分で MyBox を作る" sub="MyBox<T>" />;

const L1508 = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.L1508} steps={[{ lines: [2], at: at(0.02) }, { lines: [4, 5, 6, 7, 8], at: at(0.35) }]} fontSize={40} width={1100} />
      <Gap h={30} />
      <Label d={at(0.7)}>本物の Box とちがい、ヒープには置かない</Label>
    </Center>
  );
};

const L1509 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1509} steps={[{ lines: [12], at: at(0.02) }, { lines: [15], at: at(0.45) }]} fontSize={50} width={1200} />
    </Center>
  );
};

const MyBoxErr = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={L("mybox")} at={at(0.04)} perLine={at(0.04)} fontSize={36} width={1600} bad={/^error|can't be dereferenced/} />
      <Gap h={30} />
      <Label d={at(0.6)}>参照外しの能力を、まだ実装していない</Label>
    </Center>
  );
};

/* ---------- 4. Deref トレイトを実装する ---------- */

const Ch4 = () => <ChapterCard no="4" title="Deref トレイトを実装する" sub="impl Deref" />;

const L1510 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1510} steps={[{ lines: [4], at: at(0.02) }, { lines: [7], at: at(0.3) }, { lines: [8], at: at(0.6) }]} fontSize={38} width={1200} />
    </Center>
  );
};

const Target = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L1510} highlight={[5]} at={at(0.02)} fontSize={28} width={1100} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.15)} hot size={40}>関連型</Box>
        <Label d={at(0.2)}>＝ 総称型の引数の、少しちがう書き方（第 20 章）</Label>
      </Row>
    </Center>
  );
};

const DerefRun = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-10）" lines={L("deref")} at={at(0.04)} perLine={at(0.06)} fontSize={42} width={1500} />
      <Gap h={40} />
      <Ok d={at(0.4)} ok size={40}>コンパイルが通り、assert_eq! も通った</Ok>
    </Center>
  );
};

const Behind = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={60} style={mono0}>*y</Box>
        <Arrow d={at(0.06)} />
        <CodePanel snippet={K.BEHIND} highlight={[176]} at={at(0.08)} fontSize={60} width={700} />
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38}>① deref で参照を得る</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={38}>② ふつうに参照外し</Box>
      </Row>
      <Gap h={30} />
      <Label d={at(0.75)}>置き換えは 1 回だけ（無限には続かない）</Label>
    </Center>
  );
};

const WhyRef = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok={false} size={40}>値そのものを返す</Ok>
        <Arrow d={at(0.08)} />
        <Label d={at(0.1)}>中身が self からムーブしてしまう</Label>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.5)} ok size={40}>参照 <Code>&amp;self.0</Code> を返す</Ok>
        <Arrow d={at(0.56)} />
        <Label d={at(0.6)}>所有権は MyBox に残る</Label>
      </Row>
    </Center>
  );
};

/* ---------- 5. deref 型強制 ---------- */

const Ch5 = () => <ChapterCard no="5" title="deref 型強制" sub="deref coercion" />;

const Coercion = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48}>deref 型強制</Box>
        <Label d={at(0.06)}>＝ 参照の型を、自動で変える</Label>
      </Row>
      <Gap h={60} />
      <Points from="&String" to="&str" d={at(0.6)} />
    </Center>
  );
};

const L1511 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1511} highlight={[2]} at={at(0.05)} fontSize={56} width={1200} />
    </Center>
  );
};

const L1512 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L1512} highlight={[26]} at={at(0.05)} fontSize={34} width={1300} />
      <Gap h={24} />
      <Terminal title="手元の出力" lines={L("hello")} at={at(0.45)} perLine={at(0.04)} fontSize={28} width={1300} hot={/^Hello/} />
    </Center>
  );
};

const Chain = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={42} style={mono0}>&amp;MyBox&lt;String&gt;</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} size={42} style={mono0}>&amp;String</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={42} style={mono0}>&amp;str</Box>
      </Row>
      <Gap h={30} />
      <Row gap={250}>
        <Label d={at(0.3)}>deref（MyBox）</Label>
        <Label d={at(0.6)}>deref（String）</Label>
      </Row>
      <Gap h={50} />
      <Title d={at(0.8)} size={52}>
        Rust が deref を <span style={{ color: C.fire }}>2 回</span> 呼ぶ
      </Title>
    </Center>
  );
};

const L1513 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1513} highlight={[26]} at={at(0.05)} fontSize={48} width={1300} />
      <Gap h={30} />
      <Row gap={20}>
        <Box d={at(0.3)} size={38} style={mono0}>(*m)</Box>
        <Label d={at(0.32)}>String に</Label>
        <Box d={at(0.5)} size={38} style={mono0}>&amp;…[..]</Box>
        <Label d={at(0.52)}>全体のスライス</Label>
      </Row>
      <Gap h={20} />
      <Label d={at(0.75)}>出力は同じ Hello, Rust!。でも読みにくい</Label>
    </Center>
  );
};

const Free = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>deref を何回入れるか</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} hot size={44}>コンパイル時に決まる</Box>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.55)} ok size={48}>実行時の負担はない</Ok>
    </Center>
  );
};

const Mut = () => {
  const at = useAt();
  const rows: [string, string, string, boolean, number][] = [
    ["&T", "&U", "T: Deref<Target=U>", true, 0.1],
    ["&mut T", "&mut U", "T: DerefMut<Target=U>", true, 0.3],
    ["&mut T", "&U", "T: Deref<Target=U>", true, 0.45],
    ["&T", "&mut U", "決して変わらない", false, 0.7],
  ];
  return (
    <Center>
      <Col gap={22}>
        {rows.map(([a, b, w, ok, d], i) => (
          <Row key={i} gap={24}>
            <Ok d={at(d)} ok={ok} size={38}>
              <span style={{ ...mono0, display: "inline-block", minWidth: 170 }}>{a}</span>→ <span style={{ ...mono0, display: "inline-block", minWidth: 170 }}>{b}</span>
            </Ok>
            <Title d={at(d + 0.03)} size={36} color={ok ? C.dim : C.red}>
              <span style={ok ? mono0 : undefined}>{w}</span>
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["*y", "参照をたどる", 0.02],
    ["impl Deref", "自分の型にも * が使える", 0.3],
    ["hello(&m)", "deref 型強制が効く", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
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
        答え
      </Title>
      <Gap h={30} />
      <Box d={at(0.06)} hot size={52}>
        <Code>Deref</Code> を実装し、<Code>deref</Code> で中身への参照を返す
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} size={48} style={mono0}>*y</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} size={48} style={mono0}>*(y.deref())</Box>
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
        The Rust Programming Language 第 15 章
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
        次回：Drop トレイトで後片づけのコードを動かす
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  arrow: ArrowScene,
  l1506: L1506,
  refrun: RefRun,
  refcmp: RefCmp,
  ch2: Ch2,
  l1507: L1507,
  copy: Copy,
  ch3: Ch3,
  l1508: L1508,
  l1509: L1509,
  myboxerr: MyBoxErr,
  ch4: Ch4,
  l1510: L1510,
  target: Target,
  derefrun: DerefRun,
  behind: Behind,
  whyref: WhyRef,
  ch5: Ch5,
  coercion: Coercion,
  l1511: L1511,
  l1512: L1512,
  chain: Chain,
  l1513: L1513,
  free: Free,
  mut: Mut,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
