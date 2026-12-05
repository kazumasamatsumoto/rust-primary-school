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

/** cargo test の記録から、コマンドと「running 1 test」からの 2 行だけを出す（字は変えない） */
const testPart = (k: keyof typeof LOGS) => {
  const log = L(k);
  const i = log.findIndex((l) => /^running 1 test/.test(l));
  return [log[0], log[i], log[i + 1]];
};
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 40 }}>
      <Col gap={20} center>
        <Label d={at(0.1)}>for ループ版</Label>
        <CodePanel snippet={K.LOOP} steps={[{ lines: [6], at: at(0.1) }]} fontSize={26} width={820} maxLines={12} />
      </Col>
      <div style={{ alignSelf: "center" }}>
        <Title d={at(0.4)} size={60} color={C.fire}>
          vs
        </Title>
      </div>
      <Col gap={20} center>
        <Label d={at(0.5)}>イテレータ版</Label>
        <CodePanel snippet={K.ITER} steps={[{ lines: [4, 5, 6], at: at(0.5) }]} fontSize={26} width={820} maxLines={12} />
      </Col>
      </div>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        ループとイテレータ
        <br />
        <span style={{ color: C.fire }}>速いのはどっち？</span>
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
        第 13 章 Performance in Loops vs. Iterators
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

/* ---------- 1. 比べる 2 つの search ---------- */

const Ch1 = () => <ChapterCard no="1" title="比べる 2 つの search" sub="loops vs. iterators" />;

const Loop = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.LOOP} steps={[{ lines: [4], at: at(0.08) }, { lines: [6, 7], at: at(0.35) }, { lines: [8], at: at(0.65) }]} fontSize={34} width={1400} />
    </Center>
  );
};

const Iter = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.ITER} steps={[{ lines: [4], at: at(0.08) }, { lines: [5], at: at(0.35) }, { lines: [6], at: at(0.65) }]} fontSize={40} width={1400} />
      <Gap h={40} />
      <Seq items={["lines()", "filter(…)", "collect()"]} d={at(0.1)} step={0.25} size={34} />
    </Center>
  );
};

const Guess = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40}>
          細かい手順を隠す
        </Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={40}>
          高い水準の書き方
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={56}>
        一枚かぶせた分、<span style={{ color: C.fire }}>遅くなりそう…？</span>
      </Title>
    </Center>
  );
};

const Same = () => {
  const at = useAt();
  const part = (k: "l1219" | "l1322") => [...only(B(k, 0), /^\$|^test tests/), B(k, 1)[0], B(k, 1)[4], B(k, 1)[5]];
  return (
    <Center pb={250}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 40 }}>
        <Terminal title="for ループ版" lines={part("l1219")} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={860} hot={/^(Then|To)|ok$/} />
        <Terminal title="イテレータ版" lines={part("l1322")} at={at(0.2)} perLine={at(0.03)} fontSize={30} width={860} hot={/^(Then|To)|ok$/} />
      </div>
      <Label d={at(0.1)}>Compiling などの行は省略</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.4)} ok size={34}>
          同じ 2 行
        </Ok>
        <Ok d={at(0.7)} ok size={34}>
          テストも通る
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 2. ベンチマークの結果 ---------- */

const Ch2 = () => <ChapterCard no="2" title="ベンチマークの結果" sub="a benchmark" />;

const Bench = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={44}>
          ベンチマーク
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={40}>
          速さを測る試験
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={34}>
          「シャーロック・ホームズの冒険」を丸ごと
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.54)} size={34} style={mono0}>
          String
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Label d={at(0.7)}>探す語</Label>
        <Box d={at(0.72)} hot size={38} style={mono0}>
          the
        </Box>
      </Row>
    </Center>
  );
};

const Result = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.BENCH} steps={[{ lines: [17], at: at(0.05) }, { lines: [18], at: at(0.35) }]} fontSize={34} width={1600} />
      <Gap h={40} />
      <Row gap={30}>
        <Col gap={12} center>
          <Label d={at(0.08)}>for ループ版</Label>
          <Box d={at(0.1)} size={40}>
            約 1962 万ナノ秒
          </Box>
        </Col>
        <Col gap={12} center>
          <Label d={at(0.38)}>イテレータ版</Label>
          <Box d={at(0.4)} size={40}>
            約 1923 万ナノ秒
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      <Box d={at(0.7)} hot size={36}>
        どちらも約 0.02 秒
      </Box>
    </Center>
  );
};

const Reading = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40} style={mono0}>
          (+/- 915,700)
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={38}>
          測るたびのぶれ
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={36}>
          差 約 39 万ナノ秒
        </Box>
        <Title d={at(0.4)} size={52}>
          &lt;
        </Title>
        <Box d={at(0.45)} size={36}>
          ぶれ 約 66〜92 万ナノ秒
        </Box>
      </Row>
      <Gap h={50} />
      <Box d={at(0.7)} hot size={48}>
        ほとんど同じ速さ
      </Box>
    </Center>
  );
};

const Caveat = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={40}>
        同じだと証明するためではない
      </Ok>
      <Gap h={40} />
      <Ok d={at(0.6)} ok size={40}>
        大まかに比べる感じをつかむため
      </Ok>
    </Center>
  );
};

const More = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        しっかり比べるなら、いろいろ変える
      </Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.15)} size={38}>
          文章の大きさ
        </Box>
        <Box d={at(0.3)} size={38}>
          探す語
        </Box>
        <Box d={at(0.45)} size={38}>
          語の長さ
        </Box>
        <Box d={at(0.6)} size={38}>
          …など
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. ゼロコスト抽象化 ---------- */

const Ch3 = () => <ChapterCard no="3" title="ゼロコスト抽象化" sub="zero-cost abstractions" />;

const Compile = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={12} center>
          <Label d={at(0.02)}>高い水準</Label>
          <Box d={at(0.04)} hot size={38} style={mono0}>
            lines().filter().collect()
          </Box>
        </Col>
        <Col gap={12} center>
          <Label d={at(0.3)}>低い水準</Label>
          <Box d={at(0.32)} size={38} style={mono0}>
            for … push
          </Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.6)} down />
      <Gap h={20} />
      <Box d={at(0.65)} size={40}>
        ほぼ同じコードにコンパイルされる
      </Box>
    </Center>
  );
};

const ZeroCost = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={84} color={C.gold}>
        ゼロコスト抽象化
      </Title>
      <Gap h={16} />
      <Label d={at(0.06)}>zero-cost abstractions</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} size={38}>
          抽象化を使っても
        </Box>
        <Arrow d={at(0.5)} />
        <Ok d={at(0.6)} ok size={38}>
          実行時の余分な負担は増えない
        </Ok>
      </Row>
    </Center>
  );
};

const Quote = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40}>
        C++ を設計した Bjarne Stroustrup
      </Box>
      <Gap h={50} />
      <Title d={at(0.5)} size={64} color={C.gold}>
        ゼロオーバーヘッドの原則
      </Title>
      <Gap h={12} />
      <Label d={at(0.55)}>zero-overhead principle</Label>
    </Center>
  );
};

const Quote2 = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["What you don’t use, you don’t pay for.", "使わないものには、払わない", 0.02],
    ["What you do use, you couldn’t hand code any better.", "使うものは、手で書いてもこれ以上よくできない", 0.4],
  ];
  return (
    <Center>
      <Col gap={50} center>
        {rows.map(([en, ja, d]) => (
          <Col key={en} gap={14} center>
            <Title d={at(d)} size={36} color={C.dim}>
              “{en}”
            </Title>
            <Box d={at(d + 0.04)} hot size={40}>
              {ja}
            </Box>
          </Col>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- 4. なぜ遅くならないのか ---------- */

const Ch4 = () => <ChapterCard no="4" title="なぜ遅くならないのか" sub="optimizations" />;

const Asm = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40}>
          イテレータのコード
        </Box>
        <Title d={at(0.15)} size={56} color={C.fire}>
          ＝
        </Title>
        <Box d={at(0.2)} size={40}>
          手で書いたコード
        </Box>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.35)} down />
      <Gap h={20} />
      <Box d={at(0.4)} hot size={44}>
        同じアセンブリ
      </Box>
      <Gap h={20} />
      <Label d={at(0.6)}>機械に近い命令（多くの場合）</Label>
    </Center>
  );
};

const Unroll = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60} color={C.gold}>
        ループの展開
      </Title>
      <Gap h={16} />
      <Label d={at(0.04)}>loop unrolling</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Col gap={12} center>
          <Label d={at(0.3)}>1 回ずつ回す</Label>
          <Seq items={["中身", "戻る", "中身", "戻る"]} d={at(0.32)} step={0.03} size={30} />
        </Col>
        <Arrow d={at(0.5)} />
        <Col gap={12} center>
          <Label d={at(0.55)}>何回分か並べる</Label>
          <Seq items={["中身", "中身", "戻る"]} d={at(0.57)} step={0.03} size={30} />
        </Col>
      </Row>
      <Gap h={30} />
      <Label d={at(0.75)}>回すための手間が減る（図はイメージ）</Label>
    </Center>
  );
};

const Bounds = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60} color={C.gold}>
        範囲チェックを省く
      </Title>
      <Gap h={16} />
      <Label d={at(0.04)}>eliminating bounds checking</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40} style={mono0}>
          v[i]
        </Box>
        <Arrow d={at(0.36)} />
        <Box d={at(0.4)} size={38}>
          <Code>i</Code> は範囲の中？
        </Box>
        <Arrow d={at(0.6)} />
        <Ok d={at(0.65)} ok size={38}>
          毎回の確認が要らない
        </Ok>
      </Row>
    </Center>
  );
};

const Fear = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={68}>
        イテレータとクロージャは
        <br />
        <span style={{ color: C.fire }}>怖がらずに使っていい</span>
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.55)} size={38}>
          高い水準に見える
        </Box>
        <Arrow d={at(0.6)} />
        <Ok d={at(0.65)} ok size={38}>
          速さは落ちない
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 5. 第 13 章のまとめ ---------- */

const Ch5 = () => <ChapterCard no="5" title="第 13 章のまとめ" sub="summary" />;

const Functional = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44}>
          クロージャ
        </Box>
        <Box d={at(0.08)} hot size={44}>
          イテレータ
        </Box>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.3)} down />
      <Gap h={20} />
      <Box d={at(0.35)} size={40}>
        関数型プログラミングの考え方から生まれた
      </Box>
    </Center>
  );
};

const HighLow = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok size={38}>
          高い水準の考えを、はっきり書ける
        </Ok>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={38}>
          低い水準の速さで動く
        </Ok>
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={64} color={C.gold}>
        ゼロコスト抽象化
      </Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["2 つの search", "同じ結果", 0.02],
    ["ベンチマーク", "ほとんど同じ速さ", 0.3],
    ["最適化", "ループの展開・範囲チェックを省く", 0.6],
  ];
  return (
    <Center>
      <Col gap={24}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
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
      <Title d={at(0.06)} size={88}>
        ほとんど同じ
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={38}>
          ゼロコスト抽象化
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={38}>
          手で書いたループとほぼ同じコードに
        </Box>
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
        The Rust Programming Language 第 13 章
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
        次回：リリースプロファイルでビルドを調整する（第 14 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  loop: Loop,
  iter: Iter,
  guess: Guess,
  same: Same,
  ch2: Ch2,
  bench: Bench,
  result: Result,
  reading: Reading,
  caveat: Caveat,
  more: More,
  ch3: Ch3,
  compile: Compile,
  zerocost: ZeroCost,
  quote: Quote,
  quote2: Quote2,
  ch4: Ch4,
  asm: Asm,
  unroll: Unroll,
  bounds: Bounds,
  fear: Fear,
  ch5: Ch5,
  functional: Functional,
  highlow: HighLow,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
