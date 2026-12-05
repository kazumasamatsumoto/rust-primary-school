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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={26} center>
        <Box d={at(0.03)} size={44} style={mono0}>
          fn largest_<span style={{ color: C.gold }}>i32</span>(list: &[<span style={{ color: C.gold }}>i32</span>]) -&gt; &<span style={{ color: C.gold }}>i32</span>
        </Box>
        <Box d={at(0.4)} size={44} style={mono0}>
          fn largest_<span style={{ color: C.gold }}>char</span>(list: &[<span style={{ color: C.gold }}>char</span>]) -&gt; &<span style={{ color: C.gold }}>char</span>
        </Box>
      </Col>
      <Gap h={60} />
      <Row gap={30}>
        <Ok d={at(0.15)} ok size={38}>
          中身は同じ
        </Ok>
        <Box d={at(0.3)} hot size={38}>
          違うのは型だけ
        </Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        型だけが違う関数。
        <br />
        <span style={{ color: C.fire }}>1 つにまとめられる？</span>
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
        第 10 章 Generic Data Types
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

/* ---------- 1. 関数で使う ---------- */

const Ch1 = () => <ChapterCard no="1" title="関数で使う" sub="型に名前を付けて受け取る" />;

const L1004 = () => {
  const at = useAt();
  const body = (s: number) => [s + 1, s + 2, s + 3, s + 4, s + 5, s + 6, s + 7, s + 8, s + 9];
  return (
    <Center>
      <Box d={at(0.6)} hot size={32} style={{ padding: "14px 30px" }}>
        本体は一字一句同じ
      </Box>
      <Gap h={24} />
      <Row gap={40}>
        <CodePanel snippet={K.I32} steps={[{ lines: [2], at: at(0.15) }, { lines: body(2), at: at(0.55) }]} fontSize={22} width={850} />
        <CodePanel snippet={K.CHAR} steps={[{ lines: [14], at: at(0.25) }, { lines: body(14), at: at(0.55) }]} fontSize={22} width={850} />
      </Row>
    </Center>
  );
};

const L1004Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1004", 0)} at={at(0.03)} perLine={at(0.05)} fontSize={34} width={1300} hot={/^The largest/} />
      <Gap h={50} />
      <Row gap={40}>
        <Row gap={16}>
          <Label d={at(0.4)}>数の一番</Label>
          <Box d={at(0.42)} hot size={40} style={mono0}>
            100
          </Box>
        </Row>
        <Row gap={16}>
          <Label d={at(0.6)}>文字の一番</Label>
          <Box d={at(0.62)} hot size={40} style={mono0}>
            y
          </Box>
        </Row>
      </Row>
    </Center>
  );
};

const Sig = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SIG} highlight={[47]} at={at(0.6)} fontSize={60} width={1400} />
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.05)} size={36}>
            型にも名前
          </Box>
          <Label d={at(0.08)}>引数のように受け取る</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.3)} size={36} style={mono0}>
            T
          </Box>
          <Label d={at(0.33)}>type の頭文字（短く・大文字で始める）</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.6)} hot size={36} style={mono0}>
            largest&lt;T&gt;
          </Box>
          <Label d={at(0.63)}>関数名のすぐ後ろで宣言</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SIG} highlight={[47]} at={at(0.05)} fontSize={60} width={1400} />
      <Gap h={50} />
      <Title d={at(0.05)} size={46}>
        「<Code>largest</Code> は、ある型 <Code>T</Code> についてジェネリック」
      </Title>
      <Gap h={40} />
      <Row gap={40}>
        <Row gap={16}>
          <Box d={at(0.4)} size={36} style={mono0}>
            list: &amp;[T]
          </Box>
          <Label d={at(0.43)}>T のスライス</Label>
        </Row>
        <Row gap={16}>
          <Box d={at(0.6)} size={36} style={mono0}>
            -&gt; &amp;T
          </Box>
          <Label d={at(0.63)}>T への参照</Label>
        </Row>
      </Row>
    </Center>
  );
};

const L1005 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1005} steps={[{ lines: [1], at: at(0.08) }, { lines: [16], at: at(0.35) }, { lines: [21], at: at(0.5) }, { lines: [5], at: at(0.75) }]} fontSize={30} width={1100} maxLines={10} />
      <Col gap={26}>
        <Box d={at(0.08)} hot size={34} style={mono0}>
          largest&lt;T&gt;
        </Box>
        <Box d={at(0.35)} size={30}>
          i32 のリストでも
        </Box>
        <Box d={at(0.5)} size={30}>
          char のリストでも
        </Box>
        <Ok d={at(0.75)} ok={false} size={30}>
          まだコンパイルできない
        </Ok>
      </Col>
    </Center>
  );
};

const L1005Err = () => {
  const at = useAt();
  const log = B("l1005", 0);
  return (
    <Center>
      <Terminal lines={log.slice(0, 9)} at={at(0.03)} perLine={at(0.04)} fontSize={28} width={1500} bad={/^error/} hot={/&T$/} />
      <Gap h={36} />
      <Row gap={24}>
        <Box d={at(0.45)} size={36} style={mono0}>
          &amp;T &gt; &amp;T
        </Box>
        <Arrow d={at(0.5)} />
        <Label d={at(0.6)}>どんな T でも比べられる、とは限らない</Label>
      </Row>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  const help = B("l1005", 0).filter((l) => /^help|^1 \||^\s+\|\s+\+/.test(l));
  return (
    <Center>
      <Terminal lines={help} at={at(0.03)} perLine={at(0.04)} fontSize={26} width={1500} hot={/^help/} title="Listing 10-5 の help" />
      <Gap h={16} />
      <Row gap={24}>
        <Box d={at(0.25)} hot size={34} style={mono0}>
          PartialOrd
        </Box>
        <Label d={at(0.28)}>比べられる型だけ、という印（トレイト）</Label>
      </Row>
      <Gap h={16} />
      <Terminal lines={runB("fix", 0)} at={at(0.6)} perLine={at(0.04)} fontSize={24} width={1500} hot={/^The largest/} title="Terminal（1 行目を help の通りに直した。手元で変えた）" />
    </Center>
  );
};

/* ---------- 2. 構造体で使う ---------- */

const Ch2 = () => <ChapterCard no="2" title="構造体で使う" sub="Point<T> と Point<T, U>" />;

const L1006 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1006} steps={[{ lines: [1], at: at(0.08) }, { lines: [2, 3], at: at(0.35) }, { lines: [7, 8], at: at(0.65) }]} fontSize={40} width={1100} />
      <Col gap={26}>
        <Box d={at(0.08)} hot size={36} style={mono0}>
          Point&lt;T&gt;
        </Box>
        <Label d={at(0.11)}>構造体名のすぐ後ろで宣言</Label>
        <Box d={at(0.35)} size={32}>
          x も y も型 T
        </Box>
        <Box d={at(0.65)} size={32}>
          整数の点・小数の点
        </Box>
      </Col>
    </Center>
  );
};

const L1007 = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>Listing 10-7 を cargo run</Label>
      <Gap h={20} />
      <Terminal lines={B("l1007", 0).slice(0, 7)} at={at(0.04)} perLine={at(0.04)} fontSize={26} width={1600} bad={/^error/} hot={/expected integer/} />
      <Gap h={32} />
      <Row gap={30}>
        <Row gap={14}>
          <Box d={at(0.3)} size={34} style={mono0}>
            x: 5
          </Box>
          <Arrow d={at(0.33)} />
          <Box d={at(0.36)} hot size={34}>
            T は整数
          </Box>
        </Row>
        <Row gap={14}>
          <Box d={at(0.6)} size={34} style={mono0}>
            y: 4.0
          </Box>
          <Arrow d={at(0.63)} />
          <Ok d={at(0.66)} ok={false} size={34}>
            型が合わない
          </Ok>
        </Row>
      </Row>
    </Center>
  );
};

const L1008 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1008} steps={[{ lines: [1, 2, 3], at: at(0.05) }, { lines: [9], at: at(0.3) }]} fontSize={34} width={1100} />
      <Col gap={26}>
        <Box d={at(0.05)} hot size={34} style={mono0}>
          Point&lt;T, U&gt;
        </Box>
        <Label d={at(0.08)}>x は T、y は U</Label>
        <Ok d={at(0.4)} ok size={30}>
          cargo build は通った
        </Ok>
        <Label d={at(0.43)}>（「使っていない」という警告だけ）</Label>
        <Ok d={at(0.7)} ok={false} size={30}>
          増やしすぎると読みにくい
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 3. 列挙型で使う ---------- */

const Ch3 = () => <ChapterCard no="3" title="列挙型で使う" sub="Option<T> と Result<T, E>" />;

const OptionS = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.OPTION} steps={[{ lines: [153], at: at(0.05) }, { lines: [154], at: at(0.3) }, { lines: [155], at: at(0.5) }]} fontSize={52} width={850} />
      <Col gap={26}>
        <Row gap={14}>
          <Box d={at(0.3)} size={34} style={mono0}>
            Some(T)
          </Box>
          <Label d={at(0.33)}>T の値を 1 つ持つ</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.5)} size={34} style={mono0}>
            None
          </Box>
          <Label d={at(0.53)}>持たない</Label>
        </Row>
        <Box d={at(0.7)} hot size={32}>
          中身の型が何でも、同じ Option
        </Box>
      </Col>
    </Center>
  );
};

const ResultS = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.RESULT} steps={[{ lines: [170], at: at(0.05) }, { lines: [171], at: at(0.25) }, { lines: [172], at: at(0.4) }]} fontSize={52} width={850} />
      <Col gap={26}>
        <Row gap={14}>
          <Box d={at(0.25)} size={34} style={mono0}>
            Ok(T)
          </Box>
          <Label d={at(0.28)}>成功の値</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.4)} size={34} style={mono0}>
            Err(E)
          </Box>
          <Label d={at(0.43)}>失敗の値</Label>
        </Row>
        <Label d={at(0.65)}>ファイルを開くなら（Listing 9-3）</Label>
        <Box d={at(0.68)} size={28} style={mono0}>
          T = std::fs::File
        </Box>
        <Box d={at(0.72)} size={28} style={mono0}>
          E = std::io::Error
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 4. メソッドで使う ---------- */

const Ch4 = () => <ChapterCard no="4" title="メソッドで使う" sub="impl<T> と impl Point<f32>" />;

const L1009 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1009} steps={[{ lines: [6], at: at(0.05) }, { lines: [7, 8, 9], at: at(0.4) }, { lines: [15], at: at(0.7) }]} fontSize={30} width={1000} maxLines={10} />
      <Col gap={26}>
        <Box d={at(0.05)} hot size={34} style={mono0}>
          impl&lt;T&gt;
        </Box>
        <Label d={at(0.08)}>Point の T はジェネリック</Label>
        <Box d={at(0.4)} size={30} style={mono0}>
          x(&amp;self) -&gt; &amp;T
        </Box>
        <Terminal lines={runB("l1009", 0)} at={at(0.7)} perLine={at(0.04)} fontSize={26} width={640} hot={/^p\.x/} />
      </Col>
    </Center>
  );
};

const L1010 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1010} steps={[{ lines: [13], at: at(0.05) }, { lines: [15], at: at(0.6) }]} fontSize={44} width={1500} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          Point&lt;f32&gt;
        </Box>
        <Label d={at(0.13)}>だけのメソッド（impl の後ろに型を宣言しない）</Label>
      </Row>
    </Center>
  );
};

const Dist = () => {
  const at = useAt();
  const bad = B("dist", 1).filter((l, i) => i === 0 || /^error\[|^23 \||\^\^\^|note: the method/.test(l));
  return (
    <Center>
      <Label d={at(0.02)}>Listing 10-10 の main を手元で変えて試した</Label>
      <Gap h={16} />
      <Terminal lines={wrap([...runB("dist", 0), ...bad], 110)} at={at(0.04)} perLine={at(0.035)} fontSize={22} width={1700} bad={/^error/} hot={/^distance|note: the method/} />
      <Gap h={30} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={30}>
          <Code>Point {"{ x: 3.0, y: 4.0 }"}</Code> → 5
        </Ok>
        <Ok d={at(0.6)} ok={false} size={30}>
          <Code>Point {"{ x: 5, y: 10 }"}</Code> → メソッドなし
        </Ok>
      </Row>
    </Center>
  );
};

const L1011 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1011} steps={[{ lines: [7], at: at(0.05) }, { lines: [9, 10], at: at(0.2) }, { lines: [1, 6], at: at(0.45) }, { lines: [7], at: at(0.7) }]} fontSize={30} width={1120} maxLines={13} />
      <Col gap={26}>
        <Box d={at(0.2)} size={30}>
          自分の x ＋ 相手の y
        </Box>
        <Box d={at(0.45)} hot size={34} style={mono0}>
          X1, Y1
        </Box>
        <Label d={at(0.48)}>構造体の型・impl の後ろ</Label>
        <Box d={at(0.7)} hot size={34} style={mono0}>
          X2, Y2
        </Box>
        <Label d={at(0.73)}>メソッドだけ・mixup の後ろ</Label>
      </Col>
    </Center>
  );
};

const L1011Run = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1011} steps={[{ lines: [16, 17], at: at(0.05) }, { lines: [19, 21], at: at(0.3) }]} fontSize={30} width={1000} maxLines={9} />
      <Col gap={26}>
        <Terminal lines={runB("l1011", 0)} at={at(0.3)} perLine={at(0.05)} fontSize={26} width={700} hot={/^p3/} />
        <Row gap={14}>
          <Box d={at(0.5)} hot size={32} style={mono0}>
            x = 5
          </Box>
          <Label d={at(0.53)}>p1 から（i32）</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.65)} hot size={32} style={mono0}>
            y = c
          </Box>
          <Label d={at(0.68)}>p2 から（char）</Label>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 5. 速さは落ちる？ ---------- */

const Ch5 = () => <ChapterCard no="5" title="速さは落ちる？" sub="単相化（monomorphization）" />;

const Some = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SOME} steps={[{ lines: [283], at: at(0.3) }, { lines: [284], at: at(0.45) }]} fontSize={56} width={1000} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.65)} hot size={40} style={mono0}>
          Option&lt;i32&gt;
        </Box>
        <Box d={at(0.7)} hot size={40} style={mono0}>
          Option&lt;f64&gt;
        </Box>
        <Label d={at(0.75)}>の 2 つを見つける</Label>
      </Row>
    </Center>
  );
};

const Mono = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.MONO} steps={[{ lines: [300, 301, 302, 303, 305, 306, 307, 308], at: at(0.05) }, { lines: [311, 312], at: at(0.5) }]} fontSize={28} width={950} maxLines={11} />
      <Col gap={26}>
        <Box d={at(0.3)} hot size={36}>
          単相化
        </Box>
        <Label d={at(0.33)}>monomorphization</Label>
        <Box d={at(0.6)} size={30}>
          使う型を埋めて、具体的なコードに
        </Box>
        <Label d={at(0.8)}>（名前は説明のため。本物は別の名前）</Label>
      </Col>
    </Center>
  );
};

const Cost = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Box d={at(0.03)} size={38}>
            コンパイルのとき
          </Box>
          <Label d={at(0.06)}>単相化を済ませる</Label>
        </Col>
        <Arrow d={at(0.25)} />
        <Col gap={16} center>
          <Box d={at(0.3)} size={38}>
            動くとき
          </Box>
          <Label d={at(0.33)}>手で書き分けたのと同じ</Label>
        </Col>
      </Row>
      <Gap h={70} />
      <Ok d={at(0.65)} ok size={44}>
        実行時の負担は、ない
      </Ok>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["<T>", "型に名前を付けて、山かっこで宣言", 0.02],
    ["fn・struct・enum・impl", "どこでも使える", 0.3],
    ["T: PartialOrd", "比べるなら、型を絞る", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 560, textAlign: "center", padding: "12px 24px" }}>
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
    ["① まとめられる", "型を T として受け取る", 0.1],
    ["② ジェネリクス", "関数・構造体・列挙型・メソッドで", 0.35],
    ["③ 単相化", "だから、遅くならない", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ minWidth: 380, textAlign: "left", padding: "14px 24px" }}>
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
        次回：トレイト（第 10 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l1004: L1004,
  l1004run: L1004Run,
  sig: Sig,
  read: Read,
  l1005: L1005,
  l1005err: L1005Err,
  fix: Fix,
  ch2: Ch2,
  l1006: L1006,
  l1007: L1007,
  l1008: L1008,
  ch3: Ch3,
  option: OptionS,
  result: ResultS,
  ch4: Ch4,
  l1009: L1009,
  l1010: L1010,
  dist: Dist,
  l1011: L1011,
  l1011run: L1011Run,
  ch5: Ch5,
  some: Some,
  mono: Mono,
  cost: Cost,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
