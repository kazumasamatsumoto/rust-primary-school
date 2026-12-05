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



/** ファイルの並び（フォルダは字下げ） */
const Tree: React.FC<{ items: [string, number, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.05, size = 36 }) => (
  <Col gap={14}>
    {items.map(([name, depth, hot], i) => (
      <div key={name + depth} style={{ marginLeft: depth * 60 }}>
        <File d={d + i * step} hot={hot} size={size}>
          {name}
        </File>
      </div>
    ))}
  </Col>
);


/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="src/lib.rs" color={C.fn}>
        <Box d={at(0.1)} size={38} style={mono0}>
          pub fn search(…) {"{ unimplemented!(); }"}
        </Box>
      </Frame>
      <Gap h={50} />
      <Sticker delay={at(0.6)} size={48} color={C.fire}>
        書く前に、やることがある
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        テストを先に書くと
        <br />
        <span style={{ color: C.fire }}>search はどう作れる？</span>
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
        第 12 章 Adding Functionality with Test-Driven Development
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

/* ---------- 1. テスト駆動開発 ---------- */

const Ch1 = () => <ChapterCard no="1" title="テスト駆動開発" sub="Test-Driven Development" />;

const Tdd = () => {
  const at = useAt();
  const steps: [string, string, boolean][] = [
    ["①", "失敗するテストを書く", true],
    ["②", "通るだけのコードを書く", false],
    ["③", "整える（テストは通したまま）", false],
    ["④", "また ① から", false],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.fire}>
        TDD の 4 つの手順
      </Title>
      <Gap h={40} />
      <Col gap={22}>
        {steps.map(([n, s, hot], i) => (
          <Row key={n} gap={24}>
            <Box d={at(0.15 + i * 0.17)} hot={hot} size={36} style={{ padding: "12px 24px" }}>
              {n}
            </Box>
            <Title d={at(0.18 + i * 0.17)} size={44}>
              {s}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={40}>
          テストが先
        </Box>
        <Arrow d={at(0.1)} />
        <Col gap={24}>
          <Ok d={at(0.2)} ok size={36}>
            コードの形が決まりやすい
          </Ok>
          <Ok d={at(0.55)} ok size={36}>
            確かめる範囲が広いまま
          </Ok>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 2. 失敗するテスト ---------- */

const Ch2 = () => <ChapterCard no="2" title="失敗するテスト" sub="#[test] fn one_result" />;

const L1215 = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <CodePanel
        snippet={K.L1215}
        steps={[
          { lines: [14], at: at(0.05) },
          { lines: [15, 16, 17, 18], at: at(0.3) },
          { lines: [20], at: at(0.6) },
        ]}
        fontSize={26}
        width={1050}
        maxLines={15}
      />
      <Col gap={20}>
        <Box d={at(0.05)} hot size={34} style={mono0}>
          query = "duct"
        </Box>
        <Label d={at(0.3)}>3 行の文</Label>
        <Arrow d={at(0.55)} down />
        <Box d={at(0.6)} size={30} style={mono0}>
          ["safe, fast, productive."]
        </Box>
        <Label d={at(0.65)}>この 1 行だけのはず</Label>
      </Col>
    </Center>
  );
};

const Backslash = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1215} highlight={[15]} at={at(0.05)} fontSize={26} width={1050} maxLines={15} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={40} style={mono0}>
          "\
        </Box>
        <Label d={at(0.3)}>引用符のすぐ後ろ</Label>
        <Ok d={at(0.55)} ok size={32}>
          先頭に改行を入れない
        </Ok>
      </Col>
    </Center>
  );
};

const Fail1 = () => {
  const at = useAt();
  const lines = only(L("l1215"), /^(\$ cargo test|running 1|test tests|thread|not implemented|test result)/);
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1700} bad={/FAILED|not implemented/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34} style={mono0}>
          unimplemented!
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={34}>
          パニック
        </Box>
        <Box d={at(0.7)} hot size={34}>
          思ったとおりの理由
        </Box>
      </Row>
    </Center>
  );
};

const L1216 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1216} highlight={[3]} at={at(0.15)} fontSize={36} width={1400} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} hot size={36} style={mono0}>
          vec![]
        </Box>
        <Label d={at(0.2)}>いつも空のベクタ</Label>
        <Ok d={at(0.65)} ok size={32}>
          パニックしない
        </Ok>
      </Row>
    </Center>
  );
};

const Fail2 = () => {
  const at = useAt();
  const lines = only(L("l1216"), /^(\$ cargo test|test tests|thread|assertion|  left| right|test result)/);
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1700} bad={/FAILED|assertion/} hot={/^ {0,2}(left|right)/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} size={32}>
          left：期待した 1 行
        </Box>
        <Box d={at(0.45)} size={32}>
          right：空
        </Box>
        <Box d={at(0.7)} hot size={32}>
          中身が違う失敗
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. ライフタイム ---------- */

const Ch3 = () => <ChapterCard no="3" title="ライフタイム 'a" sub="contents とつなぐ" />;

const Sig: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const part = (s: string, color: string) => <span style={{ color }}>{s}</span>;
  return (
    <div style={{ ...mono0, fontSize: 38, color: C.text, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 20, padding: "24px 34px", whiteSpace: "nowrap", opacity: pop(f, d) }}>
      pub fn search{part("<'a>", C.gold)}(query: &amp;str, contents: {part("&'a str", C.gold)}) -&gt; Vec&lt;{part("&'a str", C.gold)}&gt;
    </div>
  );
};

const Lifetime = () => {
  const at = useAt();
  return (
    <Center>
      <Sig d={at(0.02)} />
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok size={36}>
          <span style={mono0}>contents</span> ⇄ 返すベクタ
        </Ok>
        <Ok d={at(0.65)} ok={false} size={36}>
          <span style={mono0}>query</span> とはつながらない
        </Ok>
      </Row>
    </Center>
  );
};

const Live = () => {
  const at = useAt();
  return (
    <Center>
      <Sig d={at(0.02)} />
      <Gap h={50} />
      <Col gap={24} center>
        <Box d={at(0.1)} size={36}>
          返したスライスは <span style={mono0}>contents</span> が生きている間だけ
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.6)} hot size={36}>
          コンパイラが正しく確かめられる
        </Box>
      </Col>
    </Center>
  );
};

const OL02 = () => {
  const at = useAt();
  const lines = wrap(L("ol02"), 100).filter((l) => !/^For more|^error: could not|Compiling|^ *\|$/.test(l));
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.03)} fontSize={24} width={1750} bad={/^error\[E0106\]/} hot={/^help: consider/} />
      <Gap h={24} />
      <Row gap={24}>
        <Ok d={at(0.45)} ok={false} size={30}>
          全部に <span style={mono0}>'a</span>（ヘルプの案）
        </Ok>
        <Ok d={at(0.7)} ok size={30}>
          <span style={mono0}>contents</span> だけ
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 4. テストを通す ---------- */

const Ch4 = () => <ChapterCard no="4" title="テストを通す" sub="lines・contains・push" />;

const Steps = () => {
  const at = useAt();
  const steps = ["1 行ずつ回す", "query を含むか見る", "含めば足す", "含まなければ何もしない", "最後に返す"];
  return (
    <Center>
      <Col gap={18}>
        {steps.map((s, i) => (
          <Row key={s} gap={24}>
            <Box d={at(0.05 + i * 0.16)} hot size={32} style={{ padding: "10px 22px" }}>
              {i + 1}
            </Box>
            <Title d={at(0.08 + i * 0.16)} size={42}>
              {s.includes("query") ? (
                <>
                  <Code>query</Code> を含むか見る
                </>
              ) : (
                s
              )}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const L1217 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1217} highlight={[3]} at={at(0.05)} fontSize={30} width={1150} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={34} style={mono0}>
          contents.lines()
        </Box>
        <Label d={at(0.3)}>1 行ずつ取り出すイテレータ</Label>
        <Box d={at(0.65)} size={34} style={mono0}>
          for line in …
        </Box>
      </Col>
    </Center>
  );
};

const NotYet = () => {
  const at = useAt();
  const lines = only(L("l1217"), /^(\$ cargo build|error\[|  \| \|_____|  = note: `for`)/);
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1500} bad={/^error\[/} hot={/= note/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={34}>
          返すと言ったのは <span style={mono0}>Vec</span>
        </Box>
        <Box d={at(0.6)} hot size={34}>
          for の値は <span style={mono0}>()</span>
        </Box>
      </Row>
    </Center>
  );
};

const L1218 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1218} highlight={[4]} at={at(0.1)} fontSize={30} width={1150} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={34} style={mono0}>
          line.contains(query)
        </Box>
        <Label d={at(0.4)}>その行が query を含む？</Label>
      </Col>
    </Center>
  );
};

const L1219 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L1219}
        steps={[
          { lines: [4], at: at(0.05) },
          { lines: [8], at: at(0.45) },
          { lines: [12], at: at(0.7) },
        ]}
        fontSize={30}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.05)} size={32} style={mono0}>
          let mut results
        </Box>
        <Box d={at(0.45)} hot size={32} style={mono0}>
          results.push(line)
        </Box>
        <Box d={at(0.7)} size={32} style={mono0}>
          results
        </Box>
        <Label d={at(0.73)}>最後に返す</Label>
      </Col>
    </Center>
  );
};

const Pass = () => {
  const at = useAt();
  const log = B("l1219", 0);
  const lines = [log[0], log[4], log[5], log[6]];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.06)} fontSize={28} width={1780} hot={/\.\.\. ok|1 passed/} />
      <Gap h={50} />
      <Sticker delay={at(0.55)} size={52} color="#4ade80">
        テストが通った
      </Sticker>
    </Center>
  );
};

const Refactor = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Box d={at(0.02)} size={38}>
          ③ 整える（テストは通したまま）
        </Box>
        <Arrow d={at(0.35)} down />
        <Box d={at(0.45)} hot size={38}>
          イテレータを生かした書き方
        </Box>
        <Label d={at(0.6)}>→ 第 13 章</Label>
      </Col>
    </Center>
  );
};

/* ---------- 5. 動かしてみる ---------- */

const Ch5 = () => <ChapterCard no="5" title="動かしてみる" sub="cargo run -- frog poem.txt" />;

const Run: React.FC<{ i: number; note: React.ReactNode; hot: RegExp }> = ({ i, note, hot }) => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1219", i)} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={hot} />
      <Gap h={40} />
      <Box d={at(0.55)} hot size={38}>
        {note}
      </Box>
    </Center>
  );
};

const RunMain = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.RUN} steps={[{ lines: [40], at: at(0.05) }, { lines: [43, 44, 45], at: at(0.25) }]} fontSize={30} width={1150} />
      <Col gap={20}>
        <Box d={at(0.25)} hot size={32} style={mono0}>
          for line in search(…)
        </Box>
        <Label d={at(0.3)}>1 行ずつ出す</Label>
        <Ok d={at(0.65)} ok size={32}>
          プログラム全体が動く
        </Ok>
      </Col>
    </Center>
  );
};

const Frog = () => <Run i={1} hot={/frog$/} note="ちょうど 1 行" />;
const Body = () => <Run i={2} hot={/body/} note={<>nobody・somebody の中の body にも合う</>} />;
const None = () => <Run i={3} hot={/^$/} note="1 行も出ない" />;

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["#[test]", "失敗するテストを先に書く", 0.02],
    ["vec![]", "通るだけのコードで一歩", 0.2],
    ["lines・contains・push", "仕上げてテストを通す", 0.4],
    ["'a", "返す値は contents とつなぐ", 0.7],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 520, textAlign: "center", padding: "12px 24px" }}>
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
  const rows: [string, string, number][] = [
    ["① 先に", "期待する結果をテストに書く", 0.08],
    ["② 確かめる", "思った理由で失敗するか", 0.35],
    ["③ 少しずつ", "通るまでコードを足す", 0.6],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ minWidth: 300, textAlign: "left", padding: "14px 24px" }}>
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

const Outro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.05)} size={64}>
        The Rust Programming Language 第 12 章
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
        次回：環境変数で大文字小文字を区別しない検索（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  tdd: Tdd,
  why: Why,
  ch2: Ch2,
  l1215: L1215,
  backslash: Backslash,
  fail1: Fail1,
  l1216: L1216,
  fail2: Fail2,
  ch3: Ch3,
  lifetime: Lifetime,
  live: Live,
  ol02: OL02,
  ch4: Ch4,
  steps: Steps,
  l1217: L1217,
  notyet: NotYet,
  l1218: L1218,
  l1219: L1219,
  pass: Pass,
  refactor: Refactor,
  ch5: Ch5,
  run: RunMain,
  frog: Frog,
  body: Body,
  none: None,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
