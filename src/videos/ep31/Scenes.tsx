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



/** n 番目の「$ コマンド」と、Running から下（警告は飛ばす） */
const runB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return i < 0 ? l : [l[0], ...l.slice(i)];
};

/** 正規表現に合う行から、count 行 */
const from = (log: readonly string[], re: RegExp, count: number) => {
  const i = log.findIndex((l) => re.test(l));
  return log.slice(i, i + count);
};

/** n 番目の「$ コマンド」と、Running より後ろの出力だけ */
const outB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return [l[0], ...l.slice(i + 1)];
};

/** 生きる範囲を横の棒で見せる */
const Bar: React.FC<{ label: React.ReactNode; d: number; from: number; to: number; color?: string }> = ({ label, d, from: a, to: b, color = C.fn }) => {
  const f = useCurrentFrame();
  const s = pop(f, d);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ ...mono0, fontSize: 36, color: C.text, width: 260, textAlign: "right" }}>{label}</div>
      <div style={{ position: "relative", width: 1000, height: 54 }}>
        <div style={{ position: "absolute", left: a * 1000, width: (b - a) * 1000 * s, height: 54, background: color, borderRadius: 14, opacity: s }} />
      </div>
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.03)} size={48} style={mono0}>
            r
          </Box>
          <Label d={at(0.05)}>参照</Label>
        </Col>
        <Arrow d={at(0.08)} />
        <Col gap={14} center>
          <Box d={at(0.1)} size={48} style={{ ...mono0, opacity: at(0.35) < useCurrentFrame() ? 0.3 : 1 }}>
            x = 5
          </Box>
          <Label d={at(0.12)}>データ</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.35)} ok={false} size={38}>
        指す先のほうが、先に消えたら？
      </Ok>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={40}>
        片づけ済みのメモリを指してしまう
      </Box>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        参照が、消えたデータを指さないように
        <br />
        <span style={{ color: C.fire }}>Rust はどうやって守る？</span>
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
        第 10 章 Validating References with Lifetimes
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

/* ---------- 1. ぶら下がり参照 ---------- */

const Ch1 = () => <ChapterCard no="1" title="ぶら下がり参照" sub="dangling reference" />;

const L1016 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1016} steps={[{ lines: [2], at: at(0.05) }, { lines: [5, 6], at: at(0.3) }, { lines: [9], at: at(0.65) }]} fontSize={40} width={900} />
      <Col gap={22}>
        <Box d={at(0.05)} size={32} style={mono0}>
          let r;
        </Box>
        <Label d={at(0.08)}>外側で宣言（値はまだ）</Label>
        <Box d={at(0.3)} size={32} style={mono0}>
          r = &amp;x;
        </Box>
        <Label d={at(0.33)}>内側の x を指す</Label>
        <Box d={at(0.65)} hot size={32} style={mono0}>
          println!(&quot;r: {"{r}"}&quot;)
        </Box>
        <Label d={at(0.68)}>ブロックが終わってから使う</Label>
      </Col>
    </Center>
  );
};

const L1016Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1016", 0).slice(0, 13)} at={at(0.04)} perLine={at(0.03)} fontSize={19} width={1500} bad={/^error/} hot={/does not live long enough|dropped here/} />
      <Gap h={16} />
      <Row gap={30}>
        <Ok d={at(0.45)} ok={false} size={32}>
          <Code>x</Code> は 7 行目で消える
        </Ok>
        <Box d={at(0.65)} hot size={32}>
          x が十分に長く生きていない
        </Box>
      </Row>
    </Center>
  );
};

const L1017 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1017} steps={[{ lines: [2], at: at(0.05) }, { lines: [5, 6, 7], at: at(0.3) }]} fontSize={34} width={1050} />
      <Col gap={22}>
        <Box d={at(0.02)} hot size={32}>
          ライフタイム ＝ 参照が使える範囲
        </Box>
        <Box d={at(0.15)} size={32} style={mono0}>
          &apos;a　r（長い）
        </Box>
        <Box d={at(0.3)} size={32} style={mono0}>
          &apos;b　x（短い）
        </Box>
        <Ok d={at(0.6)} ok={false} size={30}>
          指す先 &apos;b が、参照 &apos;a より短い
        </Ok>
        <Label d={at(0.7)}>借用チェッカーが比べて止める</Label>
      </Col>
    </Center>
  );
};

const L1018 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1018} steps={[{ lines: [2], at: at(0.05) }, { lines: [4], at: at(0.25) }]} fontSize={34} width={1050} />
      <Col gap={26}>
        <Ok d={at(0.3)} ok size={32}>
          データ &apos;b が、参照 &apos;a より長い
        </Ok>
        <Terminal lines={B("l1018", 0)} at={at(0.55)} perLine={at(0.04)} fontSize={20} width={720} hot={/^r: 5/} />
      </Col>
    </Center>
  );
};

/* ---------- 2. 関数のライフタイム ---------- */

const Ch2 = () => <ChapterCard no="2" title="関数のライフタイム" sub="fn longest<'a>" />;

const L1020 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.MAIN19} steps={[{ lines: [5], at: at(0.05) }]} fontSize={23} width={1300} />
      <Gap h={20} />
      <Row gap={30}>
      <CodePanel snippet={K.L1020} steps={[{ lines: [10], at: at(0.3) }, { lines: [11], at: at(0.6) }]} fontSize={27} width={1000} />
      <Col gap={20}>
        <Box d={at(0.3)} size={32}>
          引数も戻り値も参照
        </Box>
        <Box d={at(0.6)} hot size={32}>
          x か y、どちらかを返す
        </Box>
      </Col>
      </Row>
    </Center>
  );
};

const L1020Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap(B("l1020", 0).slice(0, 13), 96)} at={at(0.04)} perLine={at(0.03)} fontSize={21} width={1600} bad={/^error/} hot={/borrowed from|^10 \| fn longest<'a>/} />
    </Center>
  );
};

const Syntax = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.REFS} steps={[{ lines: [183], at: at(0.05) }, { lines: [184], at: at(0.25) }, { lines: [185], at: at(0.45) }]} fontSize={44} width={1500} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          &apos;a
        </Box>
        <Label d={at(0.12)}>アポストロフィ＋短い名前。&amp; の後ろに</Label>
      </Row>
      <Gap h={24} />
      <Ok d={at(0.7)} ok={false} size={32}>
        生きる長さを変えるものではない（関係を書くだけ）
      </Ok>
    </Center>
  );
};

const L1021 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1021} highlight={[10]} at={at(0.05)} fontSize={36} width={1400} />
      <Gap h={24} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={32} style={mono0}>
          longest&lt;&apos;a&gt;
        </Box>
        <Label d={at(0.12)}>宣言</Label>
        <Box d={at(0.25)} size={32} style={mono0}>
          &amp;&apos;a str × 3
        </Box>
        <Label d={at(0.27)}>引数 2 つと戻り値</Label>
      </Row>
      <Gap h={30} />
      <Terminal lines={outB("l1021", 0)} at={at(0.55)} perLine={at(0.04)} fontSize={24} width={1300} hot={/^The longest/} />
    </Center>
  );
};

const Smaller = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44}>
        戻り値は、<span style={{ color: C.gold }}>x と y の両方が生きている間</span>だけ使える
      </Title>
      <Gap h={60} />
      <Col gap={26}>
        <Bar label="x" d={at(0.2)} from={0} to={1} />
        <Bar label="y" d={at(0.3)} from={0} to={0.55} />
        <Bar label="'a" d={at(0.55)} from={0} to={0.55} color={C.gold} />
      </Col>
      <Gap h={50} />
      <Box d={at(0.65)} hot size={34}>
        &apos;a ＝ 2 つのうち、短いほう
      </Box>
    </Center>
  );
};

/* ---------- 3. 試してみる ---------- */

const Ch3 = () => <ChapterCard no="3" title="試してみる" sub="通る？ 止まる？" />;

const L1022 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1022} steps={[{ lines: [6], at: at(0.05) }, { lines: [7, 8], at: at(0.3) }]} fontSize={30} width={1050} />
      <Col gap={26}>
        <Box d={at(0.05)} size={30}>
          string2 は内側だけ
        </Box>
        <Box d={at(0.3)} size={30}>
          result も内側で使い終わる
        </Box>
        <Terminal lines={outB("l1022", 0)} at={at(0.55)} perLine={at(0.05)} fontSize={22} width={720} hot={/^The longest/} />
        <Ok d={at(0.7)} ok size={30}>
          通る
        </Ok>
      </Col>
    </Center>
  );
};

const L1023 = () => {
  const at = useAt();
  const log = B("l1023", 0);
  return (
    <Center row>
      <CodePanel snippet={K.L1023} steps={[{ lines: [7], at: at(0.05) }, { lines: [9], at: at(0.15) }]} fontSize={26} width={820} />
      <Col gap={22}>
        <Terminal lines={log.slice(0, 13)} at={at(0.1)} perLine={at(0.025)} fontSize={18} width={980} bad={/^error/} hot={/does not live long enough|dropped here/} />
        <Label d={at(0.5)}>人が見れば、長い string1 が返るのに</Label>
        <Box d={at(0.7)} hot size={30}>
          約束は「短いほうに合わせる」
        </Box>
      </Col>
    </Center>
  );
};

const N08 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.N08} highlight={[10]} at={at(0.05)} fontSize={36} width={1400} />
      <Gap h={20} />
      <Row gap={24}>
        <Box d={at(0.1)} size={32} style={mono0}>
          y: &amp;str
        </Box>
        <Label d={at(0.13)}>戻り値と関係がないので、注釈なし</Label>
      </Row>
      <Gap h={20} />
      <Terminal lines={[...only(B("n08", 0), /^\$|^warning: unused/), ...outB("n08", 0).slice(1)]} at={at(0.5)} perLine={at(0.04)} fontSize={22} width={1300} hot={/^The longest/} />
    </Center>
  );
};

const N09 = () => {
  const at = useAt();
  const log = B("n09", 0);
  return (
    <Center row>
      <Col gap={24}>
        <CodePanel snippet={K.N09} steps={[{ lines: [11], at: at(0.05) }, { lines: [12], at: at(0.2) }]} fontSize={34} width={920} />
        <Box d={at(0.75)} hot size={30}>
          参照でなく、String ごと返す
        </Box>
      </Col>
      <Col gap={22}>
        <Terminal lines={log.slice(0, 9)} at={at(0.2)} perLine={at(0.03)} fontSize={20} width={860} bad={/^error/} hot={/returns a value referencing/} />
        <Ok d={at(0.55)} ok={false} size={30}>
          &apos;a を付けても、消える値は消える
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 4. 構造体とメソッド ---------- */

const Ch4 = () => <ChapterCard no="4" title="構造体とメソッド" sub="struct ImportantExcerpt<'a>" />;

const L1024 = () => {
  const at = useAt();
  const log = only(B("l1024", 0), /^\$|^warning: unused|^warning: field|Finished|Running/);
  return (
    <Center row>
      <CodePanel snippet={K.L1024} steps={[{ lines: [1, 2], at: at(0.05) }, { lines: [6, 7, 8, 9, 10], at: at(0.4) }]} fontSize={28} width={1000} />
      <Col gap={24}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          ImportantExcerpt&lt;&apos;a&gt;
        </Box>
        <Label d={at(0.08)}>参照のフィールドには注釈</Label>
        <Box d={at(0.6)} size={30}>
          持つ参照より長く生きられない
        </Box>
        <Terminal lines={log} at={at(0.4)} perLine={at(0.04)} fontSize={18} width={720} hot={/Finished/} title="Terminal（警告だけで通る）" />
      </Col>
    </Center>
  );
};

const N10 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={16}>
        <CodePanel snippet={K.N10B} steps={[{ lines: [14], at: at(0.05) }, { lines: [15], at: at(0.3) }, { lines: [17], at: at(0.45) }]} fontSize={26} width={960} />
        <CodePanel snippet={K.N10MAIN} highlight={[29]} at={at(0.6)} fontSize={26} width={960} />
      </Col>
      <Col gap={24}>
        <Box d={at(0.05)} hot size={30} style={mono0}>
          impl&lt;&apos;a&gt; ImportantExcerpt&lt;&apos;a&gt;
        </Box>
        <Box d={at(0.3)} size={30}>
          メソッドの参照は、書かなくていい
        </Box>
        <Terminal lines={outB("n10", 0)} at={at(0.65)} perLine={at(0.04)} fontSize={20} width={640} hot={/^part:/} title="Terminal（main に 3 行足した）" />
      </Col>
    </Center>
  );
};

/* ---------- 5. 省略の規則 ---------- */

const Ch5 = () => <ChapterCard no="5" title="省略の規則" sub="lifetime elision rules" />;

const L1025 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1025} highlight={[2]} at={at(0.05)} fontSize={28} width={820} />
      <Col gap={24}>
        <Ok d={at(0.1)} ok size={30}>
          注釈なしで通る（手元でも、警告だけ）
        </Ok>
        <Label d={at(0.4)}>1.0 より前は、こう書いた</Label>
        <CodePanel snippet={K.OLD} highlight={[430]} at={at(0.4)} fontSize={28} width={900} />
        <Box d={at(0.7)} hot size={30}>
          よく書く形を、コンパイラが覚えた
        </Box>
      </Col>
    </Center>
  );
};

const Rules = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["規則 1", "参照の引数ごとに、別のライフタイム", 0.05],
    ["規則 2", "参照の引数が 1 つなら、戻り値も同じ", 0.33],
    ["規則 3", "&self があれば、戻り値は self と同じ", 0.62],
  ];
  return (
    <Center>
      <Col gap={30}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ minWidth: 200, textAlign: "center", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={42}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.8)}>当てはめても決まらなければ、コンパイラは推測せずエラー</Label>
    </Center>
  );
};

const Apply = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={12} center>
        <CodePanel snippet={K.FW0} highlight={[486]} at={at(0.03)} fontSize={26} width={820} />
        <CodePanel snippet={K.FW1} highlight={[494]} at={at(0.1)} fontSize={26} width={820} />
        <CodePanel snippet={K.FW2} highlight={[502]} at={at(0.2)} fontSize={26} width={820} />
        <Ok d={at(0.25)} ok size={30}>
          規則 2 で決まる
        </Ok>
      </Col>
      <Col gap={12} center>
        <CodePanel snippet={K.LG0} highlight={[513]} at={at(0.45)} fontSize={26} width={820} />
        <CodePanel snippet={K.LG1} highlight={[520]} at={at(0.55)} fontSize={26} width={820} />
        <Ok d={at(0.65)} ok={false} size={30}>
          戻り値が決まらない
        </Ok>
      </Col>
    </Center>
  );
};

const Static = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.STATIC} highlight={[585]} at={at(0.05)} fontSize={44} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          &apos;static
        </Box>
        <Label d={at(0.13)}>プログラムが終わるまで生きられる</Label>
      </Row>
      <Gap h={24} />
      <Box d={at(0.35)} size={32}>
        文字列リテラルは、プログラムのバイナリの中にある
      </Box>
      <Gap h={24} />
      <Ok d={at(0.65)} ok={false} size={30}>
        エラーに勧められても、すぐ付けない（本当の原因を直す）
      </Ok>
    </Center>
  );
};

const N11 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N11} steps={[{ lines: [16], at: at(0.05) }, { lines: [21, 22], at: at(0.35) }]} fontSize={24} width={900} maxLines={13} />
      <Col gap={24}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          &lt;&apos;a, T&gt;
        </Box>
        <Label d={at(0.08)}>ライフタイムもジェネリクスの一種</Label>
        <Box d={at(0.35)} size={30} style={mono0}>
          where T: Display
        </Box>
        <Terminal lines={outB("n11", 0)} at={at(0.6)} perLine={at(0.04)} fontSize={20} width={760} hot={/^Announcement|^The longest/} />
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["ライフタイム", "参照が使える範囲。借用チェッカーが比べる", 0.02],
    ["'a", "関係が読めないときに書く（長さは変えない）", 0.3],
    ["省略の規則", "よくある形は書かなくていい", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 340, textAlign: "center", padding: "12px 24px" }}>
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
    ["① ライフタイム", "参照には、使える範囲がある", 0.1],
    ["② 借用チェッカー", "データと参照の範囲を比べる", 0.35],
    ["③ コンパイル", "危ない参照は、動かす前に止まる", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ minWidth: 420, textAlign: "left", padding: "14px 24px" }}>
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

const Outro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.05)} size={64}>
        The Rust Programming Language 第 10 章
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
        次回：テストの書き方（第 11 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l1016: L1016,
  l1016run: L1016Run,
  l1017: L1017,
  l1018: L1018,
  ch2: Ch2,
  l1020: L1020,
  l1020run: L1020Run,
  syntax: Syntax,
  l1021: L1021,
  smaller: Smaller,
  ch3: Ch3,
  l1022: L1022,
  l1023: L1023,
  n08: N08,
  n09: N09,
  ch4: Ch4,
  l1024: L1024,
  n10: N10,
  ch5: Ch5,
  l1025: L1025,
  rules: Rules,
  apply: Apply,
  static: Static,
  n11: N11,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
