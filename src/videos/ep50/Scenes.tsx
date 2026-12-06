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

const P = (k: keyof typeof LOGS, i: number, idx: number[]) => idx.map((j) => LOGS[k][i][j]);


/** 入れ子の箱（cons リストの形を描く） */
const Nest: React.FC<{ depth: number; d: number; step?: number; last?: React.ReactNode }> = ({ depth, d, step = 0.1, last = "Nil" }) => {
  const f = useCurrentFrame();
  const one = (k: number): React.ReactNode => {
    if (k === depth) {
      return (
        <div style={{ ...mono0, fontSize: 34, color: C.fire, padding: "10px 18px", opacity: pop(f, d + k * step) }}>{last}</div>
      );
    }
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 14, border: `3px solid ${C.gold}`, borderRadius: 18, padding: "12px 16px", opacity: pop(f, d + k * step) }}>
        <span style={{ ...mono0, fontSize: 30, color: C.gold }}>Cons</span>
        <span style={{ ...mono0, fontSize: 30, color: C.text, border: `2px solid ${C.line}`, borderRadius: 10, padding: "6px 12px" }}>i32</span>
        {one(k + 1)}
      </div>
    );
  };
  return <>{one(0)}</>;
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Nest depth={3} d={at(0.02)} step={0.12} last="…" />
      <Gap h={70} />
      <Title d={at(0.6)} size={60}>
        自分と<span style={{ color: C.fire }}>同じ型</span>を中に持つ型
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        <span style={{ color: C.fire }}>自分自身を中に持つ型</span>を
        <br />
        Rust で作るには？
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
        第 15 章 Using Box&lt;T&gt; to Point to Data on the Heap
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

/* ---------- 1. スマートポインタとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="スマートポインタとは" sub="smart pointers" />;

const Pointer = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={48}>ポインタ</Box>
        <Label d={at(0.06)}>＝ メモリの住所を持つ変数</Label>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={64} style={mono0}>&amp;</Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={44}>データを借りて、指すだけ</Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.55)}>参照：いちばんよく使うポインタ</Label>
    </Center>
  );
};

const Smart = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Label d={at(0.02)}>参照</Label>
        <Box d={at(0.05)} size={56} style={mono0}>&amp;T</Box>
        <Label d={at(0.08)}>借りる</Label>
      </Col>
      <div style={{ width: 80 }} />
      <Col gap={20} center>
        <Label d={at(0.2)}>スマートポインタ</Label>
        <Box d={at(0.25)} hot size={56}>ポインタ ＋ 能力</Box>
        <Label d={at(0.6)}>多くは、データを所有する</Label>
      </Col>
    </Center>
  );
};

const Kinds = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48} color={C.dim}>
        第 15 章で見るスマートポインタ
      </Title>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.08)} hot size={56} style={mono0}>Box&lt;T&gt;</Box>
        <Box d={at(0.16)} size={56} style={mono0}>Rc&lt;T&gt;</Box>
        <Box d={at(0.24)} size={56} style={mono0}>RefCell&lt;T&gt;</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.55)}>今回は、いちばん素直な Box</Label>
    </Center>
  );
};

/* ---------- 2. Box でヒープに置く ---------- */

const Ch2 = () => <ChapterCard no="2" title="Box でヒープに置く" sub="Box::new" />;

const Heap = () => {
  const at = useAt();
  return (
    <Center row>
      <Frame d={at(0.02)} title="スタック" color={C.fn}>
        <Box d={at(0.4)} size={44} style={mono0}>ポインタ</Box>
      </Frame>
      <Arrow d={at(0.5)} />
      <Frame d={at(0.1)} title="ヒープ" color={C.gold}>
        <Box d={at(0.2)} hot size={44} style={mono0}>データ</Box>
      </Frame>
    </Center>
  );
};

const L1501 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1501} steps={[{ lines: [2], at: at(0.05) }, { lines: [3], at: at(0.6) }]} fontSize={52} width={1300} />
    </Center>
  );
};

const BoxRun = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={L("box")} at={at(0.04)} perLine={at(0.06)} fontSize={44} width={1500} hot={/^b = 5$/} />
      <Gap h={40} />
      <Label d={at(0.5)}>スタックにあるときと同じように使える</Label>
    </Center>
  );
};

const Dealloc = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={44} style={mono0}>b</Box>
        <Label d={at(0.05)}>がスコープを抜ける</Label>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.3)} down />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.4)} ok size={40}>スタックの Box</Ok>
        <Ok d={at(0.5)} ok size={40}>ヒープの 5</Ok>
      </Row>
      <Gap h={20} />
      <Label d={at(0.6)}>どちらも片づけられる</Label>
    </Center>
  );
};

/* ---------- 3. 再帰的な型と cons リスト ---------- */

const Ch3 = () => <ChapterCard no="3" title="再帰的な型と cons リスト" sub="recursive type" />;

const Recursive = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48}>再帰的な型</Box>
        <Label d={at(0.06)}>＝ 自分と同じ型の値を中に持つ</Label>
      </Row>
      <Gap h={60} />
      <Title d={at(0.5)} size={52}>
        Rust は型の<span style={{ color: C.fire }}>大きさ</span>を
        <br />
        コンパイル時に知りたい
      </Title>
    </Center>
  );
};

const Cons = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.CONS} highlight={[95]} at={at(0.05)} fontSize={60} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={36}>値</Box>
        <Title d={at(0.32)} size={40}>＋</Title>
        <Box d={at(0.35)} size={36}>次のリスト</Box>
        <div style={{ width: 30 }} />
        <Label d={at(0.6)}>最後は</Label>
        <Box d={at(0.62)} hot size={36} style={mono0}>Nil</Box>
      </Row>
    </Center>
  );
};

const L1502 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1502} highlight={[3]} at={at(0.25)} fontSize={52} width={1300} />
    </Center>
  );
};

const L1503 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1503} highlight={[12]} at={at(0.05)} fontSize={40} width={1400} />
      <Gap h={30} />
      <Nest depth={3} d={at(0.3)} step={0.1} />
    </Center>
  );
};

const ErrorScene = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={L("cons").slice(0, 10)} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} bad={/^error|recursive without/} />
    </Center>
  );
};

const Message = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <CodePanel snippet={K.MESSAGE} steps={[{ lines: [3, 4, 5, 6], at: at(0.05) }, { lines: [6], at: at(0.4) }]} fontSize={38} width={900} />
      <Col gap={20} center>
        <Label d={at(0.4)}>大きさ ＝</Label>
        <Box d={at(0.45)} hot size={40}>いちばん大きいバリアント</Box>
        <Label d={at(0.7)}>使うのは 1 つだけ</Label>
      </Col>
    </Center>
  );
};

const Infinite = () => {
  const at = useAt();
  return (
    <Center>
      <Nest depth={5} d={at(0.02)} step={0.1} last="∞" />
      <Gap h={60} />
      <Title d={at(0.65)} size={56}>
        調べても<span style={{ color: C.red }}>終わらない</span>
      </Title>
    </Center>
  );
};

/* ---------- 4. Box で大きさを決める ---------- */

const Ch4 = () => <ChapterCard no="4" title="Box で大きさを決める" sub="indirection" />;

const Help = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（エラーの続き）" lines={L("cons").slice(10, 14)} at={at(0.04)} perLine={at(0.05)} fontSize={40} width={1700} hot={/^help|Box<List>/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} hot size={40}>間接参照</Box>
        <Label d={at(0.45)}>＝ 値の代わりに、値へのポインタを持つ</Label>
      </Row>
      <Gap h={16} />
      <Label d={at(0.7)}>ポインタの大きさは一定</Label>
    </Center>
  );
};

const L1505 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1505} steps={[{ lines: [2], at: at(0.05) }, { lines: [9], at: at(0.45) }]} fontSize={34} width={1700} />
    </Center>
  );
};

const ConsRun = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（警告の中身は省略）" lines={P("consbox", 0, [0, 1, 2, 9, 24, 25])} at={at(0.04)} perLine={at(0.06)} fontSize={42} width={1500} />
      <Gap h={40} />
      <Ok d={at(0.5)} ok size={40}>コンパイルが通った（警告だけ）</Ok>
    </Center>
  );
};

const Size = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <CodePanel snippet={K.SIZE} highlight={[8, 9, 10]} at={at(0.05)} fontSize={30} width={1160} />
      <Terminal title="手元の出力" lines={L("size").slice(4)} at={at(0.3)} perLine={at(0.08)} fontSize={36} width={540} hot={/bytes/} />
    </Center>
  );
};

const Nested = () => {
  const at = useAt();
  const cell = (v: string, d: number, last?: boolean) => (
    <Row gap={10}>
      <div style={{ display: "flex", gap: 10, border: `3px solid ${C.gold}`, borderRadius: 16, padding: "12px 14px", opacity: pop(useCurrentFrame(), d) }}>
        <span style={{ ...mono0, fontSize: 32, color: C.text }}>{v}</span>
        <span style={{ ...mono0, fontSize: 32, color: C.fn }}>Box</span>
      </div>
      {!last && <Arrow d={d + 0.05} />}
    </Row>
  );
  return (
    <Center>
      <Label d={at(0.02)}>入れ子ではなく</Label>
      <Gap h={30} />
      <Row gap={10}>
        {cell("1", at(0.1))}
        {cell("2", at(0.2))}
        {cell("3", at(0.3), true)}
        <Arrow d={at(0.38)} />
        <Box d={at(0.4)} size={32} style={mono0}>Nil</Box>
      </Row>
      <Gap h={30} />
      <Label d={at(0.5)}>ヒープの上で、となりへ並べる形</Label>
    </Center>
  );
};

/* ---------- 5. Box を使う場面 ---------- */

const Ch5 = () => <ChapterCard no="5" title="Box を使う場面" sub="when to use Box" />;

const Uses = () => {
  const at = useAt();
  const items: [string, string, number][] = [
    ["1", "大きさがコンパイル時にわからない型", 0.02],
    ["2", "大きなデータを、コピーせずに渡したい", 0.33],
    ["3", "あるトレイトを実装していれば何でもいい", 0.62],
  ];
  return (
    <Center>
      <Col gap={26}>
        {items.map(([n, t, d]) => (
          <Row key={n} gap={24}>
            <Box d={at(d)} hot size={40} style={{ ...mono0, padding: "10px 24px" }}>{n}</Box>
            <Title d={at(d + 0.03)} size={46}>{t}</Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Traits = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>間接参照</Box>
        <Title d={at(0.05)} size={44}>＋</Title>
        <Box d={at(0.08)} size={44}>ヒープ</Box>
        <Label d={at(0.2)}>だけ。余分な手間なし</Label>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.55)} hot size={52} style={mono0}>Deref</Box>
        <Title d={at(0.58)} size={52}>＋</Title>
        <Box d={at(0.6)} hot size={52} style={mono0}>Drop</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} size={44}>スマートポインタ</Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Box::new", "ヒープに置く", 0.02],
    ["Cons(i32, List)", "大きさが無限", 0.3],
    ["Cons(i32, Box<List>)", "大きさが決まる", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 560, textAlign: "center", padding: "12px 24px" }}>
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
        中に持つ自分を <Code>Box</Code> で包む
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.4)}>Box はポインタで大きさが一定</Label>
        <Arrow d={at(0.5)} />
        <Box d={at(0.6)} size={44}>型の大きさが決まる</Box>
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
        次回：スマートポインタを参照のように扱う（Deref）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  pointer: Pointer,
  smart: Smart,
  kinds: Kinds,
  ch2: Ch2,
  heap: Heap,
  l1501: L1501,
  boxrun: BoxRun,
  dealloc: Dealloc,
  ch3: Ch3,
  recursive: Recursive,
  cons: Cons,
  l1502: L1502,
  l1503: L1503,
  error: ErrorScene,
  message: Message,
  infinite: Infinite,
  ch4: Ch4,
  help: Help,
  l1505: L1505,
  consrun: ConsRun,
  size: Size,
  nested: Nested,
  ch5: Ch5,
  uses: Uses,
  traits: Traits,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
