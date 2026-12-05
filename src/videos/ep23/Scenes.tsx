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


/** 隣り合わせに並んだ値（ベクタの中身を表す） */
const Cells: React.FC<{ values: (string | number)[]; d: number; step?: number; size?: number; hot?: number[]; color?: string; dim?: boolean; index?: boolean }> = ({ values, d, step = 0.04, size = 44, hot = [], color = C.line, dim, index }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", opacity: dim ? 0.45 : 1 }}>
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            ...mono0,
            fontSize: size,
            minWidth: size * 2.2,
            textAlign: "center",
            padding: "16px 10px",
            color: hot.includes(i) ? "#111" : C.text,
            background: hot.includes(i) ? C.gold : C.panel,
            border: `3px solid ${color}`,
            marginLeft: i ? -3 : 0,
            transform: `scale(${pop(f, d + i * step)})`,
            position: "relative",
          }}
        >
          {v}
          {index && (
            <div style={{ position: "absolute", left: 0, right: 0, top: "100%", marginTop: 14, fontSize: size * 0.8, color: hot.includes(i) ? C.gold : C.dim, background: "transparent" }}>
              {i}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Label d={at(0.02)}>ファイルの行</Label>
          <Cells values={["1 行目", "2 行目", "3 行目"]} d={at(0.06)} size={36} />
        </Col>
        <Col gap={16} center>
          <Label d={at(0.25)}>買い物かごの値段</Label>
          <Cells values={[120, 980, 450, 300]} d={at(0.3)} size={36} />
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.6)} size={52}>
        同じ種類の値が、いくつも並ぶ
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        同じ型の値をいくつも、
        <br />
        <span style={{ color: C.fire }}>1 つにまとめてしまう</span>には？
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
        第 8 章 Storing Lists of Values with Vectors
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

/* ---------- 1. 作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="ベクタを作る" sub="Vec::new と vec!" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={64} style={mono0}>
        {"Vec<T>"}
      </Box>
      <Gap h={50} />
      <Label d={at(0.25)}>メモリの上に、隣り合わせ</Label>
      <Gap h={16} />
      <Cells values={[1, 2, 3, 4, 5]} d={at(0.28)} />
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.62)} ok size={36}>
          同じ型の値だけ
        </Ok>
      </Row>
    </Center>
  );
};

const L801 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L801} highlight={[3]} at={at(0.1)} fontSize={48} width={1300} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={36}>
          <Code>Vec::new()</Code> で空のベクタ
        </Box>
        <Box d={at(0.4)} size={36}>
          <Code>{"<T>"}</Code> にはどんな型でも
        </Box>
        <Box d={at(0.65)} hot size={36}>
          型注釈で <Code>i32</Code> に決めた
        </Box>
      </Row>
    </Center>
  );
};

const NoAnno = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.NOANNO} highlight={[2]} at={at(0.04)} fontSize={28} width={1100} />
      <Gap h={16} />
      <Terminal lines={B("noanno", 0).slice(0, 7)} at={at(0.15)} perLine={at(0.03)} fontSize={24} width={1400} bad={/^error/} hot={/type must be known/} />
    </Center>
  );
};

const L802 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L802} highlight={[3]} at={at(0.1)} fontSize={48} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.2)} size={36}>
          <Code>vec!</Code> マクロ：初めの値ごと
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} hot size={36} style={mono0}>
          {"Vec<i32>"}
        </Box>
      </Row>
      <Gap h={30} />
      <Label d={at(0.7)}>i32 は整数のふだんの型</Label>
    </Center>
  );
};

const L803 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L803}
        steps={[
          { lines: [5, 6, 7, 8], at: at(0.1) },
          { lines: [3], at: at(0.4) },
        ]}
        fontSize={40}
        width={900}
      />
      <Col gap={30}>
        <Cells values={[5, 6, 7, 8]} d={at(0.1)} step={0.06} />
        <Box d={at(0.42)} hot size={34}>
          中身を変えるので <Code>mut</Code>
        </Box>
        <Box d={at(0.7)} size={34}>
          型は入れた値から決まる
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 2. 読む ---------- */

const Ch2 = () => <ChapterCard no="2" title="要素を読む" sub="[] と get" />;

const L804 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L804}
        steps={[
          { lines: [5], at: at(0.08) },
          { lines: [8], at: at(0.3) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col gap={24} center>
        <Label d={at(0.55)}>添字は 0 から</Label>
        <Cells values={[1, 2, 3, 4, 5]} d={at(0.58)} size={34} hot={[2]} index />
        <Gap h={30} />
      </Col>
    </Center>
  );
};

const L804Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("l804")} at={at(0.02)} perLine={at(0.03)} fontSize={34} width={1400} hot={/^The third/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={36}>
          <Code>get</Code> が返すのは
        </Box>
        <Box d={at(0.35)} hot size={36} style={mono0}>
          {"Option<&T>"}
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={36}>
          <Code>match</Code> で <Code>Some</Code> / <Code>None</Code>
        </Box>
      </Row>
    </Center>
  );
};

const L805 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L805} highlight={[5, 6]} at={at(0.2)} fontSize={42} width={1300} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} size={38}>
          要素は 5 個
        </Box>
        <Box d={at(0.3)} hot size={38}>
          100 番目を読むと？
        </Box>
      </Row>
    </Center>
  );
};

const L805Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(L("l805"), /^\$|Running|panicked|index out|note: run/)} at={at(0.02)} perLine={at(0.04)} fontSize={32} width={1500} bad={/panicked|index out/} />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok={false} size={38}>
          <Code>&v[100]</Code> はパニック
        </Ok>
        <Box d={at(0.7)} size={34}>
          範囲の外なら止めたいときに
        </Box>
      </Row>
    </Center>
  );
};

const GetNone = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40} style={mono0}>
          v.get(100)
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} hot size={40} style={mono0}>
          None
        </Box>
        <Label d={at(0.15)}>止まらない</Label>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.35)} size={34}>
          人が打ち込んだ番号
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={34}>
          大きすぎた
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={34}>
          もう一度入れてもらう
        </Box>
      </Row>
    </Center>
  );
};

const L806 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L806}
        steps={[
          { lines: [5], at: at(0.1) },
          { lines: [7], at: at(0.35) },
          { lines: [9], at: at(0.65) },
        ]}
        fontSize={40}
        width={1300}
      />
    </Center>
  );
};

const L806Err = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("l806").slice(0, 13)} at={at(0.02)} perLine={at(0.025)} fontSize={26} width={1500} bad={/^error/} hot={/borrow occurs|later used/} />
    </Center>
  );
};

const Why806 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <Row gap={30}>
        <Label d={at(0.02)}>今の場所（いっぱい）</Label>
        <Cells values={[1, 2, 3, 4, 5]} d={at(0.04)} size={36} hot={[0]} dim={f > at(0.6)} />
        <Box d={at(0.12)} size={30} style={{ ...mono0, borderColor: f > at(0.6) ? C.red : C.line }}>
          ← first
        </Box>
      </Row>
      <Gap h={30} />
      <Arrow d={at(0.3)} down />
      <Label d={at(0.32)}>push(6)：新しい場所へ引っ越す</Label>
      <Gap h={30} />
      <Row gap={30}>
        <Label d={at(0.4)}>新しい場所</Label>
        <Cells values={[1, 2, 3, 4, 5, 6]} d={at(0.42)} size={36} step={0.02} />
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.65)} size={44} color={C.red}>
        first は、片付いたメモリを指してしまう
      </Sticker>
    </Center>
  );
};

/* ---------- 3. 回す ---------- */

const Ch3 = () => <ChapterCard no="3" title="for で順に回す" sub="&v と &mut v" />;

const L807 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L807} highlight={[4]} at={at(0.1)} fontSize={34} width={1000} />
      <Gap h={24} />
      <Terminal lines={L("l807")} at={at(0.4)} perLine={at(0.04)} fontSize={26} width={1300} hot={/^\d+$/} />
    </Center>
  );
};

const L808 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L808}
        steps={[
          { lines: [4], at: at(0.08) },
          { lines: [5], at: at(0.35) },
        ]}
        fontSize={44}
        width={1200}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} size={34}>
          <Code>&mut v</Code>：要素を変えられる
        </Box>
        <Box d={at(0.4)} hot size={34}>
          <Code>*i</Code>：参照の先の値
        </Box>
        <Label d={at(0.75)}>くわしくは第 15 章</Label>
      </Row>
    </Center>
  );
};

const L808Print = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L808P} highlight={[6]} at={at(0.1)} fontSize={30} width={1000} />
      <Gap h={24} />
      <Row gap={40}>
        <Terminal lines={L("l808print")} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={1080} hot={/^\[/} />
        <Col gap={16} center>
          <Cells values={[100, 32, 57]} d={at(0.55)} size={30} dim />
          <Arrow d={at(0.6)} down />
          <Cells values={[150, 82, 107]} d={at(0.65)} size={30} hot={[0, 1, 2]} />
        </Col>
      </Row>
    </Center>
  );
};

const LoopPush = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(L("looppush"), /^(?!\$|\s+Compiling|For more|error: could|\s+= help)/).slice(0, 13)} at={at(0.04)} perLine={at(0.025)} fontSize={24} width={1500} title="Terminal（手元で試した：for の中で push）" bad={/^error/} hot={/this for loop borrows/} />
    </Center>
  );
};

/* ---------- 4. 違う型・片付け ---------- */

const Ch4 = () => <ChapterCard no="4" title="違う型を入れる・片付け" sub="enum で包む・drop" />;

const L809 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L809}
        steps={[
          { lines: [3, 4, 5, 6, 7], at: at(0.1) },
          { lines: [9, 10, 11, 12, 13], at: at(0.45) },
        ]}
        fontSize={32}
        width={1050}
      />
      <Col gap={20} center>
        <Label d={at(0.5)}>row の中身</Label>
        {["Int(3)", 'Text("blue")', "Float(10.12)"].map((t, i) => (
          <Box key={t} d={at(0.52 + i * 0.05)} size={30} style={{ ...mono0, minWidth: 360, textAlign: "center" }}>
            {t}
          </Box>
        ))}
        <Box d={at(0.75)} hot size={30}>
          全部 <Code>SpreadsheetCell</Code> 型
        </Box>
      </Col>
    </Center>
  );
};

const Why809 = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40}>
        コンパイルのときに、要素の型と大きさを知りたい
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.45)} hot size={38}>
          <Code>enum</Code> ＋ <Code>match</Code>
        </Box>
        <Arrow d={at(0.5)} />
        <Ok d={at(0.55)} ok size={38}>
          全部の場合を漏れなく扱える
        </Ok>
      </Row>
    </Center>
  );
};

const Pop = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = f > at(0.5);
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40} style={mono0}>
          push
        </Box>
        <Box d={at(0.2)} hot size={40} style={mono0}>
          pop
        </Box>
        <Label d={at(0.25)}>最後の要素を取り出して返す</Label>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Cells values={gone ? [5, 6, 7] : [5, 6, 7, 8]} d={at(0.3)} size={40} />
        <Arrow d={at(0.5)} />
        <Box d={at(0.52)} hot size={40} style={mono0}>
          8
        </Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.7)}>ほかのメソッドは、標準ライブラリの説明書（API ドキュメント）へ</Label>
    </Center>
  );
};

const L810 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L810} highlight={[7]} at={at(0.15)} fontSize={36} width={1150} />
      <Col gap={24}>
        <Box d={at(0.2)} size={34}>
          スコープを抜けると片付く
        </Box>
        <Box d={at(0.55)} hot size={34}>
          中の要素も、いっしょに
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["vec! / Vec::new", "作る", 0.02],
    ["push", "後ろに足す（mut が要る）", 0.18],
    ["[] / get", "範囲の外でパニック / None", 0.35],
    ["for", "&v で読む・&mut v で変える", 0.6],
    ["enum", "違う型を包む", 0.75],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 400, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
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
      <Box d={at(0.04)} hot size={56}>
        <Code>{"Vec<T>"}</Code>、ベクタにしまう
      </Box>
      <Gap h={40} />
      <Cells values={[1, 2, 3, 4, 5]} d={at(0.4)} />
      <Gap h={30} />
      <Label d={at(0.5)}>同じ型の値を、隣り合わせに</Label>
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
        The Rust Programming Language 第 8 章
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
        次回：String で文字列をしまう
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  what: What,
  l801: L801,
  noanno: NoAnno,
  l802: L802,
  l803: L803,
  ch2: Ch2,
  l804: L804,
  l804run: L804Run,
  l805: L805,
  l805run: L805Run,
  getnone: GetNone,
  l806: L806,
  l806err: L806Err,
  why806: Why806,
  ch3: Ch3,
  l807: L807,
  l808: L808,
  l808print: L808Print,
  looppush: LoopPush,
  ch4: Ch4,
  l809: L809,
  why809: Why809,
  pop: Pop,
  l810: L810,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
