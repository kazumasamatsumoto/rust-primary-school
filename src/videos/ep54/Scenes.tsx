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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={46} style={mono0}>let x = 5;</Box>
        <Arrow d={at(0.08)} />
        <Ok d={at(0.12)} ok={false} size={46}>&amp;mut x</Ok>
      </Row>
      <Gap h={30} />
      <Label d={at(0.3)}>借用の規則</Label>
      <Gap h={50} />
      <Title d={at(0.6)} size={64}>
        でも <span style={{ color: C.gold }}>中身だけ</span> 変えたい
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={88}>
        <span style={{ color: C.fire }}>不変の値</span>の中身を、
        <br />
        変えるには？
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
        第 15 章 RefCell&lt;T&gt; and the Interior Mutability Pattern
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

/* ---------- 1. 規則を実行時に確かめる ---------- */

const Ch1 = () => <ChapterCard no="1" title="規則を実行時に確かめる" sub="at runtime" />;

const Rules = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>借用の規則</Label>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.06)} size={44}><Code>&amp;mut</Code> は 1 つだけ</Box>
        <Title d={at(0.12)} size={44} color={C.dim}>または</Title>
        <Box d={at(0.16)} size={44}><Code>&amp;</Code> はいくつでも</Box>
      </Row>
      <Gap h={30} />
      <Gap h={20} />
      <Ok d={at(0.65)} ok={false} size={44}>両方を同時には持てない</Ok>
    </Center>
  );
};

const When = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={44}>参照・<Code>Box&lt;T&gt;</Code></Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={44}>コンパイル時に確かめる</Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={44}><Code>RefCell&lt;T&gt;</Code></Box>
        <Arrow d={at(0.34)} />
        <Box d={at(0.38)} hot size={44}>実行時に確かめる</Box>
      </Row>
      <Gap h={60} />
      <Title d={at(0.7)} size={52}>
        破ると、エラーでなく <span style={{ color: C.red }}>panic</span>
      </Title>
    </Center>
  );
};

const Conservative = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        コンパイラは <span style={{ color: C.gold }}>慎重</span>
      </Title>
      <Gap h={30} />
      <Ok d={at(0.1)} ok={false} size={42}>正しいプログラムも、断ることがある</Ok>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.4)} size={40}>守っていると分かる</Box>
        <Title d={at(0.45)} size={40} color={C.dim}>のに</Title>
        <Box d={at(0.5)} size={40}>コンパイラが分からない</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40}><Code>RefCell&lt;T&gt;</Code></Box>
      </Row>
    </Center>
  );
};

const Compare = () => {
  const at = useAt();
  const rows: [string, string, string, number, boolean][] = [
    ["Box<T>", "1 人", "不変・可変 ／ コンパイル時", 0.02, false],
    ["Rc<T>", "何人も", "不変だけ ／ コンパイル時", 0.1, false],
    ["RefCell<T>", "1 人", "不変・可変 ／ 実行時", 0.25, true],
  ];
  return (
    <Center>
      <Row gap={30}>
        <div style={{ width: 340 }} />
        <div style={{ width: 200, textAlign: "center" }}><Label d={at(0.02)}>持ち主</Label></div>
        <div style={{ width: 640, textAlign: "center" }}><Label d={at(0.02)}>借用 ／ 確かめる時</Label></div>
      </Row>
      <Gap h={20} />
      <Col gap={24}>
        {rows.map(([k, o, b, d, hot]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot={hot} size={40} style={{ ...mono0, width: 340, textAlign: "center", padding: "12px 0" }}>{k}</Box>
            <Box d={at(d + 0.03)} size={38} style={{ width: 200, textAlign: "center", padding: "12px 0" }}>{o}</Box>
            <Box d={at(d + 0.06)} hot={hot} size={38} style={{ width: 640, textAlign: "center", padding: "12px 0" }}>{b}</Box>
          </Row>
        ))}
      </Col>
      <Gap h={50} />
      <Title d={at(0.7)} size={48}>
        不変のままで中身を変える ＝ <span style={{ color: C.fire }}>内側の可変性</span>
      </Title>
    </Center>
  );
};

/* ---------- 2. 不変だと困るとき ---------- */

const Ch2 = () => <ChapterCard no="2" title="不変だと困るとき" sub="E0596" />;

const Immut = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.IMMUT} steps={[{ lines: [2], at: at(0.02) }, { lines: [3], at: at(0.4) }]} fontSize={52} width={1100} />
    </Center>
  );
};

const E0596 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（一部）" lines={pick("immut", [0, 1, 2, 3, 4, 5, 6, 8, 10, 11, 19])} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1600} bad={/^error|cannot borrow/} />
    </Center>
  );
};

const Double = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>本物の型</Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={44}>代わりに立つ型</Box>
        <Label d={at(0.14)}>＝ テストダブル</Label>
      </Row>
      <Gap h={30} />
      <Label d={at(0.25)}>映画のスタントのようなもの</Label>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={44}>モックオブジェクト</Box>
        <Title d={at(0.65)} size={44}>＝ 起きたことを記録する</Title>
      </Row>
    </Center>
  );
};

const L1520A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1520A} steps={[{ lines: [5, 6, 7, 8, 9], at: at(0.02) }, { lines: [1, 2, 3], at: at(0.45) }]} fontSize={36} width={1400} />
    </Center>
  );
};

const L1520B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1520B} steps={[{ lines: [33, 34, 35], at: at(0.02) }, { lines: [30, 31, 32], at: at(0.2) }, { lines: [28, 29], at: at(0.38) }, { lines: [23], at: at(0.65) }]} fontSize={30} width={1600} maxLines={11} />
    </Center>
  );
};

const L1521 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1521} steps={[{ lines: [46], at: at(0.02) }, { lines: [57, 58, 59], at: at(0.25) }, { lines: [68], at: at(0.5) }, { lines: [70], at: at(0.75) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const MockErr = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（Listing 15-21・一部）" lines={wrap(pick("mock", [0, 1, 2, 3, 4, 5, 6, 8, 10, 14, 17]), 82)} at={at(0.04)} perLine={at(0.025)} fontSize={26} width={1700} bad={/^error|cannot be borrowed/} />
    </Center>
  );
};

/* ---------- 3. RefCell<T> で中だけ変える ---------- */

const Ch3 = () => <ChapterCard no="3" title="RefCell<T> で中だけ変える" sub="borrow_mut" />;

const L1522A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1522} steps={[{ lines: [44], at: at(0.02) }, { lines: [47], at: at(0.15) }, { lines: [53], at: at(0.55) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const L1522B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1522} steps={[{ lines: [59], at: at(0.02) }, { lines: [60], at: at(0.25) }]} fontSize={30} width={1500} maxLines={6} />
      <Gap h={24} />
      <CodePanel snippet={K.L1522T} steps={[{ lines: [75], at: at(0.7) }]} fontSize={30} width={1500} />
    </Center>
  );
};

const RefCellOk = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-22・一部）" lines={wrap(pick("refcell", [0, 1, 2, 4, 5, 6]), 82)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1700} hot={/ok/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok size={40}>トレイトを変えずに、モックが記録できた</Ok>
    </Center>
  );
};

const RefMut = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>borrow()</Box>
        <Arrow d={at(0.05)} />
        <Box d={at(0.08)} hot size={42} style={mono0}>Ref&lt;T&gt;</Box>
        <div style={{ width: 40 }} />
        <Box d={at(0.15)} size={42} style={mono0}>borrow_mut()</Box>
        <Arrow d={at(0.18)} />
        <Box d={at(0.21)} hot size={42} style={mono0}>RefMut&lt;T&gt;</Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.25)}>どちらも Deref を実装 ＝ ふつうの参照のように使える</Label>
      <Gap h={50} />
      <Box d={at(0.6)} hot size={44}>
        <Code>RefCell&lt;T&gt;</Code> は、いくつ貸しているかを数えている
      </Box>
    </Center>
  );
};

const L1523 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1523} steps={[{ lines: [60], at: at(0.2) }, { lines: [61], at: at(0.5) }]} fontSize={36} width={1500} />
    </Center>
  );
};

const Twice = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 15-23・一部）" lines={wrap(pick("twice", [0, 1, 2, 4, 5, 8, 9, 13]), 82)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1700} bad={/FAILED|panicked|already borrowed/} />
    </Center>
  );
};

const Cost = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={42}>間違いに気づくのが遅れる</Ok>
      <Gap h={30} />
      <Ok d={at(0.3)} ok={false} size={42}>数える分、少し遅くなる</Ok>
      <Gap h={60} />
      <Title d={at(0.7)} size={56}>
        それでも <span style={{ color: C.fire }}>できることが増える</span>
      </Title>
    </Center>
  );
};

/* ---------- 4. Rc<T> と組む ---------- */

const Ch4 = () => <ChapterCard no="4" title="Rc<T> と組む" sub="Rc<RefCell<T>>" />;

const L1524A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1524} steps={[{ lines: [3], at: at(0.02) }, { lines: [12], at: at(0.55) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const L1524B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1524} steps={[{ lines: [12, 14], at: at(0.02) }, { lines: [16, 17], at: at(0.35) }, { lines: [19], at: at(0.65) }]} fontSize={30} width={1500} maxLines={11} />
    </Center>
  );
};

const SharedRun = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <Terminal title="手元の出力（Listing 15-24・一部）" lines={pick("shared", [0, 1, 2, 17, 18, 19, 20, 21, 22])} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} hot={/after/} />
      <Gap h={30} />
      <Ok d={at(0.65)} ok size={40}>1 か所で変えた値を、みんなが見ている</Ok>
    </Center>
  );
};

const Mutex = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>RefCell&lt;T&gt;</Box>
        <Box d={at(0.06)} size={44} style={mono0}>Rc&lt;T&gt;</Box>
      </Row>
      <Gap h={30} />
      <Ok d={at(0.2)} ok size={44}>スレッドが 1 つのときだけ</Ok>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.55)} size={42}>何本ものスレッド</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.64)} hot size={42} style={mono0}>Mutex&lt;T&gt;</Box>
        <Label d={at(0.7)}>第 16 章</Label>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["borrow", "読む（Ref<T>）", 0.02],
    ["borrow_mut", "変える（RefMut<T>）", 0.15],
    ["実行時に確かめる", "破れば panic", 0.35],
    ["Rc<RefCell<T>>", "持ち合って、変えられる", 0.65],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 460, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={56}>
        <Code>RefCell&lt;T&gt;</Code> に入れ、<Code>borrow_mut</Code> で借りる
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={44}>借用の規則</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44}>実行時に確かめる</Box>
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
        次回：参照の循環とメモリリーク
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  rules: Rules,
  when: When,
  conservative: Conservative,
  compare: Compare,
  ch2: Ch2,
  immut: Immut,
  e0596: E0596,
  double: Double,
  l1520a: L1520A,
  l1520b: L1520B,
  l1521: L1521,
  mockerr: MockErr,
  ch3: Ch3,
  l1522a: L1522A,
  l1522b: L1522B,
  refcellok: RefCellOk,
  refmut: RefMut,
  l1523: L1523,
  twice: Twice,
  cost: Cost,
  ch4: Ch4,
  l1524a: L1524A,
  l1524b: L1524B,
  shared: SharedRun,
  mutex: Mutex,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
