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
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);
/** 正規表現に合う行だけ */
const only = (log: readonly string[], re: RegExp) => log.filter((l) => re.test(l));
/** cargo run の行と、最後の Finished・Running だけ */
const ends = (log: readonly string[]) => [log[0], log[1], log[log.length - 2], log[log.length - 1]];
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


/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Label d={at(0.04)}>構造体：束ねる（A かつ B）</Label>
          <Box d={at(0.08)} size={48} style={mono0}>
            width ＋ height
          </Box>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.45)}>どれか 1 つ（A または B）</Label>
          <Row gap={16}>
            {["丸", "三角", "四角"].map((s, i) => (
              <Box key={s} d={at(0.5 + i * 0.06)} hot={i === 2} size={48}>
                {s}
              </Box>
            ))}
          </Row>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.7)} size={48} color={C.dim}>
        「どれか 1 つ」は束ねられない
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        <span style={{ color: C.fire }}>「どれか 1 つ」</span>を
        <br />
        型で表すには？
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.3)} size={48} style={mono0}>
          V4
        </Box>
        <Title d={at(0.35)} size={48} color={C.fire}>
          か
        </Title>
        <Box d={at(0.4)} size={48} style={mono0}>
          V6
        </Box>
      </Row>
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
      <Sticker delay={at(0.2)} size={44}>
        第 6 章 Defining an Enum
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

/* ---------- 1. enum を定義する ---------- */

const Ch1 = () => <ChapterCard no="1" title="enum を定義する" sub="enum IpAddrKind { V4, V6 }" />;

const IpKinds = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.04)}>IP アドレスの規格</Label>
      <Gap h={24} />
      <Row gap={40}>
        <Box d={at(0.08)} size={52}>
          バージョン 4
        </Box>
        <Box d={at(0.14)} size={52}>
          バージョン 6
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          全部数え上げられる
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={52}>
          列挙（enumeration）
        </Box>
      </Row>
    </Center>
  );
};

const DefEnum = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DEF}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [3, 4], at: at(0.45) },
        ]}
        fontSize={52}
        width={800}
      />
      <Col>
        <Box d={at(0.08)} hot size={44}>
          <Code>enum IpAddrKind</Code>
        </Box>
        <Box d={at(0.5)} size={44}>
          <Code>V4</Code>・<Code>V6</Code> ＝ バリアント
        </Box>
        <Box d={at(0.65)} size={36}>
          バリアント ＝ ありうる値の候補
        </Box>
      </Col>
    </Center>
  );
};

const Instance = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.INSTANCE} highlight={[10, 11]} at={at(0.04)} fontSize={52} width={1100} />
      <Gap h={50} />
      <Row gap={20}>
        <Box d={at(0.15)} size={44}>
          型の名前
        </Box>
        <Box d={at(0.2)} hot size={48} style={mono0}>
          ::
        </Box>
        <Box d={at(0.25)} size={44}>
          バリアント
        </Box>
      </Row>
      <Gap h={36} />
      <Title d={at(0.6)} size={48}>
        どちらも同じ <Code>IpAddrKind</Code> 型
      </Title>
    </Center>
  );
};

const Route = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ROUTE_FN} highlight={[21]} at={at(0.04)} fontSize={48} width={1100} />
      <Gap h={30} />
      <CodePanel snippet={K.ROUTE_CALL} highlight={[15, 16]} at={at(0.45)} fontSize={48} width={1100} />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={44}>
        関数は 1 つ、V4 も V6 も渡せる
      </Box>
    </Center>
  );
};

const KindsRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(L("kinds_run"), /^\$|Compiling|^warning|Finished|Running/)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={/Finished/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40}>
          使っていない変数の警告
        </Box>
        <Box d={at(0.6)} hot size={44}>
          コンパイルは通る
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. バリアントにデータを持たせる ---------- */

const Ch2 = () => <ChapterCard no="2" title="バリアントにデータを持たせる" sub="V4(String)" />;

const StructWay = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.STRUCT_WAY}
        steps={[
          { lines: [8, 9, 10, 11], at: at(0.05) },
          { lines: [13, 14, 15, 16], at: at(0.5) },
        ]}
        fontSize={28}
        width={1100}
        maxLines={12}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          種類 <Code>kind</Code>
        </Box>
        <Box d={at(0.14)} size={38}>
          アドレス <Code>address</Code>
        </Box>
        <Box d={at(0.4)} hot size={40}>
          構造体で束ねる
        </Box>
      </Col>
    </Center>
  );
};

const EnumData = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.ENUM_DATA}
        steps={[
          { lines: [4, 5], at: at(0.05) },
          { lines: [8, 10], at: at(0.5) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          構造体いらず
        </Box>
        <Box d={at(0.3)} size={40}>
          <Code>V4(String)</Code>
        </Box>
      </Col>
    </Center>
  );
};

const Constructor = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={60}>
        バリアントの名前 ＝ <span style={{ color: C.fire }}>値を作る関数</span>
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.4)} size={40} style={mono0}>
          String
        </Box>
        <Arrow d={at(0.44)} />
        <Box d={at(0.48)} hot size={48} style={mono0}>
          IpAddr::V4( )
        </Box>
        <Arrow d={at(0.52)} />
        <Box d={at(0.56)} size={40} style={mono0}>
          IpAddr
        </Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.75)} size={40} color={C.dim}>
        enum を定義すると、自動で付いてくる
      </Title>
    </Center>
  );
};

const DiffData = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DIFF_DATA}
        steps={[
          { lines: [4], at: at(0.05) },
          { lines: [5], at: at(0.35) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          <Code>V4</Code>：<Code>u8</Code> を 4 つ
        </Box>
        <Box d={at(0.38)} size={38}>
          <Code>V6</Code>：<Code>String</Code> 1 つ
        </Box>
        <Box d={at(0.7)} size={36} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>構造体ではできない</span>
        </Box>
      </Col>
    </Center>
  );
};

const StdIpAddr = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.STD_IPADDR}
        steps={[
          { lines: [125, 126, 127, 128], at: at(0.05) },
          { lines: [117, 121], at: at(0.5) },
        ]}
        fontSize={30}
        width={860}
        maxLines={12}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          標準ライブラリにもある
        </Box>
        <Box d={at(0.5)} size={38}>
          バリアントに構造体
        </Box>
        <Box d={at(0.7)} size={36}>
          文字列・数・構造体・enum も入る
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 3. いろいろな形のバリアント ---------- */

const Ch3 = () => <ChapterCard no="3" title="いろいろな形のバリアント" sub="enum Message" />;

const MessageScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["Quit", "データなし", 0.15],
    ["Move", "名前付きの項目", 0.3],
    ["Write", "String 1 つ", 0.45],
    ["ChangeColor", "i32 が 3 つ", 0.6],
  ];
  return (
    <Center row>
      <CodePanel snippet={K.MESSAGE} highlight={[2]} at={at(0.04)} fontSize={36} width={900} />
      <Col gap={20}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={20}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 300, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={36}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const StructsSimilar = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.STRUCTS} highlight={[2, 3, 7, 8]} at={at(0.04)} fontSize={34} width={1150} />
      <Col>
        <Box d={at(0.3)} size={40}>
          4 つの別々の型
        </Box>
        <Box d={at(0.6)} size={36} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>どれでも受け取る関数が
            <br />
            書きにくい</span>
        </Box>
      </Col>
    </Center>
  );
};

const ImplEnum = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.CALL}
        steps={[
          { lines: [10, 11], at: at(0.05) },
          { lines: [16, 17], at: at(0.45) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col center gap={20}>
        <Box d={at(0.08)} hot size={40}>
          <Code>impl Message</Code>
        </Box>
        <Box d={at(0.5)} size={36} style={mono0}>
          m.call()
        </Box>
        <Arrow d={at(0.55)} down />
        <Box d={at(0.6)} size={32}>
          <Code>self</Code> ＝ <Code>Write("hello")</Code>
        </Box>
      </Col>
    </Center>
  );
};

const CallRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(L("call_run"), /^\$|Compiling|^warning|Finished|Running/)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={/Finished/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40}>
          使っていないバリアント・中身の警告
        </Box>
        <Box d={at(0.6)} hot size={44}>
          コンパイルは通る
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. Option と null ---------- */

const Ch4 = () => <ChapterCard no="4" title="Option と null" sub="Some(T) ・ None" />;

const NullIntro = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52} style={mono0}>
          null
        </Box>
        <Title d={at(0.08)} size={48}>
          ＝ 値がない、という値
        </Title>
      </Row>
      <Gap h={60} />
      <Box d={at(0.6)} size={60} style={{ borderColor: C.red }}>
        <span style={{ color: C.red }}>Rust には null がない</span>
      </Box>
    </Center>
  );
};

const Billion = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.04)}>Tony Hoare（null を考えた人）・2009 年の講演</Label>
      <Gap h={40} />
      <Title d={at(0.3)} size={88} color={C.fire}>
        「10 億ドルの誤り」
      </Title>
      <Gap h={40} />
      <Title d={at(0.55)} size={36} color={C.dim}>
        Null References: The Billion Dollar Mistake
      </Title>
    </Center>
  );
};

const OptionDef = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.OPTION_DEF}
        steps={[
          { lines: [238], at: at(0.05) },
          { lines: [239, 240], at: at(0.35) },
        ]}
        fontSize={52}
        width={800}
      />
      <Col>
        <Box d={at(0.38)} size={40}>
          <Code>None</Code> → 値なし
        </Box>
        <Box d={at(0.45)} hot size={40}>
          <Code>Some(T)</Code> → 値あり
        </Box>
        <Box d={at(0.7)} size={36}>
          <Code>Option::</Code> なしで最初から使える
        </Box>
      </Col>
    </Center>
  );
};

const OptionEx = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.OPTION_EX}
        steps={[
          { lines: [3, 4], at: at(0.05) },
          { lines: [6], at: at(0.55) },
        ]}
        fontSize={44}
        width={1200}
      />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} size={36} style={mono0}>
          Option&lt;i32&gt;
        </Box>
        <Box d={at(0.3)} size={36} style={mono0}>
          Option&lt;char&gt;
        </Box>
        <Box d={at(0.6)} hot size={36}>
          <Code>None</Code> だけでは型が決まらない → 書く
        </Box>
      </Row>
    </Center>
  );
};

const CantAdd = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.CANT_ADD}
        steps={[
          { lines: [3, 4], at: at(0.05) },
          { lines: [6], at: at(0.5) },
        ]}
        fontSize={48}
        width={1100}
      />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.5)} size={48} style={mono0}>
          i8
        </Box>
        <Title d={at(0.54)} size={48}>
          ＋
        </Title>
        <Box d={at(0.58)} size={48} style={mono0}>
          Option&lt;i8&gt;
        </Box>
        <Title d={at(0.62)} size={48} color={C.fire}>
          ？
        </Title>
      </Row>
    </Center>
  );
};

const OptionError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...pick(L("option_error"), [0, 1, 2, 3, 4, 5, 6]), L("option_error").at(-1)!]} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1500} bad={/^error/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>足せない</span>
        </Box>
        <Box d={at(0.6)} hot size={44}>
          <Code>i8</Code> と <Code>Option&lt;i8&gt;</Code> は別の型
        </Box>
      </Row>
    </Center>
  );
};

const SafeNull = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44}>
          値がないかもしれない
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} hot size={48} style={mono0}>
          Option&lt;T&gt;
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          それ以外の型
        </Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} size={44}>
          null の心配なし
        </Box>
      </Row>
    </Center>
  );
};

const UseOption = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={48} style={mono0}>
          Some(T)
        </Box>
        <Box d={at(0.1)} size={48} style={mono0}>
          None
        </Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.2)} size={44} color={C.dim}>
        両方を扱う
      </Title>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={64} style={mono0}>
        match
      </Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["enum", "ありうる値（バリアント）を並べる", 0.04],
    ["IpAddr::V4", ":: で値を作る", 0.2],
    ["V4(String)", "データを持てる・impl も付く", 0.4],
    ["Option<T>", "値がないかもしれない", 0.7],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 380, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={46}>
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
      <Box d={at(0.04)} hot size={60}>
        enum でありうる値を並べる
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44} style={mono0}>
          IpAddr
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44}>
          <Code>V4</Code> か <Code>V6</Code> のどちらか 1 つ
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
        The Rust Programming Language 第 6 章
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
        次回：match
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  ipKinds: IpKinds,
  defEnum: DefEnum,
  instance: Instance,
  route: Route,
  kindsRun: KindsRun,
  ch2: Ch2,
  structWay: StructWay,
  enumData: EnumData,
  variantFn: Constructor,
  diffData: DiffData,
  stdIpAddr: StdIpAddr,
  ch3: Ch3,
  message: MessageScene,
  structsSimilar: StructsSimilar,
  implEnum: ImplEnum,
  callRun: CallRun,
  ch4: Ch4,
  nullIntro: NullIntro,
  billion: Billion,
  optionDef: OptionDef,
  optionEx: OptionEx,
  cantAdd: CantAdd,
  optionError: OptionError,
  safeNull: SafeNull,
  useOption: UseOption,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
