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
      <Row gap={70}>
        <Col gap={16} center>
          <Label d={at(0.04)}>if：2 つに分ける</Label>
          <Row gap={16}>
            <Box d={at(0.08)} size={44} style={mono0}>
              true
            </Box>
            <Box d={at(0.12)} size={44} style={mono0}>
              false
            </Box>
          </Row>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.5)}>enum：バリアントがいくつも</Label>
          <Row gap={16}>
            {["Penny", "Nickel", "Dime", "Quarter"].map((s, i) => (
              <Box key={s} d={at(0.55 + i * 0.05)} hot={i === 3} size={40} style={mono0}>
                {s}
              </Box>
            ))}
          </Row>
        </Col>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={72}>
        enum の値で<span style={{ color: C.fire }}>分かれ道</span>を作り
        <br />
        中のデータも取り出すには？
      </Title>
      <Gap h={60} />
      <Box d={at(0.6)} hot size={52}>
        しかも、1 つも忘れずに
      </Box>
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
        第 6 章 The match Control Flow Construct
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

/* ---------- 1. match の形 ---------- */

const Ch1 = () => <ChapterCard no="1" title="match の形" sub="アーム・パターン・上から順に" />;

const Sorter = () => {
  const at = useAt();
  const holes: [string, number][] = [
    ["1 セント", 0.3],
    ["5 セント", 0.36],
    ["10 セント", 0.42],
    ["25 セント", 0.48],
  ];
  return (
    <Center>
      <Title d={at(0.04)} size={60}>
        硬貨の<span style={{ color: C.fire }}>仕分け機</span>
      </Title>
      <Gap h={50} />
      <Row gap={20}>
        <Box d={at(0.2)} hot size={40}>
          硬貨
        </Box>
        <Arrow d={at(0.24)} />
        {holes.map(([h, d], i) => (
          <Box key={h} d={at(d)} size={36} style={i === 2 ? { borderColor: C.fire } : undefined}>
            {h}の穴
          </Box>
        ))}
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={44} color={C.dim}>
        順に通り、最初に合った穴に落ちる
      </Title>
    </Center>
  );
};

const CoinScene = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.COIN}
        steps={[
          { lines: [2, 3, 4, 5, 6, 7], at: at(0.05) },
          { lines: [9], at: at(0.5) },
        ]}
        fontSize={26}
        width={1000}
        maxLines={15}
      />
      <Col>
        <Box d={at(0.08)} size={40}>
          <Code>enum Coin</Code>：硬貨 4 種類
        </Box>
        <Box d={at(0.5)} hot size={40}>
          <Code>value_in_cents</Code>
        </Box>
        <Box d={at(0.55)} size={36}>
          額をセントで返す
        </Box>
      </Col>
    </Center>
  );
};

const NotBool = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.COIN_FN} highlight={[10]} at={at(0.04)} fontSize={38} width={1000} />
      <Col>
        <Box d={at(0.1)} hot size={40}>
          <Code>match coin</Code>：比べる値
        </Box>
        <Box d={at(0.5)} size={38}>
          <Code>if</Code> は <Code>bool</Code> だけ
        </Box>
        <Box d={at(0.6)} hot size={38}>
          <Code>match</Code> はどんな型でも
        </Box>
      </Col>
    </Center>
  );
};

const Arms = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Coin::Penny", "パターン", 0.35],
    ["=>", "区切りの矢印", 0.42],
    ["1", "動かすコード", 0.49],
    [",", "アームの区切り", 0.7],
  ];
  return (
    <Center row>
      <CodePanel snippet={K.COIN_FN} highlight={[11, 12, 13, 14]} at={at(0.04)} fontSize={38} width={1000} />
      <Col gap={20}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={20}>
            <Box d={at(d)} hot={k === "=>"} size={34} style={{ ...mono0, minWidth: 260, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={34}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Order = () => {
  const at = useAt();
  const arms = ["Coin::Penny", "Coin::Nickel", "Coin::Dime", "Coin::Quarter"];
  return (
    <Center row>
      <Col gap={18}>
        {arms.map((a, i) => (
          <Row key={a} gap={20}>
            <Arrow d={at(0.05 + i * 0.08)} down />
            <Box d={at(0.05 + i * 0.08)} hot={i === 2} size={36} style={{ ...mono0, minWidth: 360, textAlign: "center" }}>
              {a}
            </Box>
            <Title d={at(0.08 + i * 0.08)} size={36} color={i === 2 ? C.fire : C.dim}>
              {i < 2 ? "合わない" : i === 2 ? "合った！" : "比べない"}
            </Title>
          </Row>
        ))}
      </Col>
      <Col center gap={20}>
        <Label d={at(0.5)}>
          <Code>Coin::Dime</Code> を渡すと
        </Label>
        <Box d={at(0.6)} hot size={44}>
          match 全体の値 ＝ 10
        </Box>
      </Col>
    </Center>
  );
};

const Multi = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.MULTI}
        steps={[
          { lines: [11, 14], at: at(0.05) },
          { lines: [12, 13], at: at(0.45) },
        ]}
        fontSize={36}
        width={1000}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          何行もなら <Code>{"{ }"}</Code>
        </Box>
        <Box d={at(0.45)} size={36}>
          <Code>"Lucky penny!"</Code> を表示
        </Box>
        <Box d={at(0.6)} size={36}>
          最後の <Code>1</Code> を返す
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 2. 中の値を取り出す ---------- */

const Ch2 = () => <ChapterCard no="2" title="中の値を取り出す" sub="Coin::Quarter(state)" />;

const State = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.STATE}
        steps={[
          { lines: [3, 4, 5, 6, 7], at: at(0.05) },
          { lines: [13], at: at(0.5) },
        ]}
        fontSize={34}
        width={1100}
        maxLines={13}
      />
      <Col>
        <Box d={at(0.08)} size={36}>
          1999〜2008 年の 25 セント
        </Box>
        <Box d={at(0.14)} size={36}>
          州ごとに絵柄が違う
        </Box>
        <Box d={at(0.5)} hot size={38}>
          <Code>Quarter(UsState)</Code>
        </Box>
      </Col>
    </Center>
  );
};

const Bind = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.QUARTER} highlight={[21, 22]} at={at(0.04)} fontSize={34} width={1100} />
      <Col center gap={20}>
        <Box d={at(0.1)} hot size={38} style={mono0}>
          Coin::Quarter(state)
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} size={36}>
          <Code>state</Code> に中の州が入る
        </Box>
      </Col>
    </Center>
  );
};

const Alaska = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.QUARTER_CALL} highlight={[30]} at={at(0.04)} fontSize={44} width={1300} />
      <Gap h={50} />
      <Row gap={16}>
        {["Penny", "Nickel", "Dime"].map((s, i) => (
          <Box key={s} d={at(0.2 + i * 0.05)} size={34} style={{ ...mono0, opacity: 0.6 }}>
            {s} ✕
          </Box>
        ))}
        <Box d={at(0.4)} hot size={36} style={mono0}>
          Quarter(state) ○
        </Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.6)} size={40}>
        <Code>state</Code> ＝ <Code>UsState::Alaska</Code>
      </Box>
    </Center>
  );
};

const QuarterRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(L("quarter_run"), /^\$|Compiling|Finished|Running|State quarter/)} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} hot={/State quarter/} />
      <Gap h={50} />
      <Box d={at(0.5)} hot size={44}>
        中の州を取り出せた
      </Box>
    </Center>
  );
};

/* ---------- 3. Option を match する ---------- */

const Ch3 = () => <ChapterCard no="3" title="Option を match する" sub="Some(i) と None" />;

const Goal = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={48} style={mono0}>
        Option&lt;i32&gt;
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={40}>
          値がある
        </Box>
        <Arrow d={at(0.24)} />
        <Box d={at(0.28)} hot size={40}>
          1 を足す
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.55)} size={40}>
          値がない
        </Box>
        <Arrow d={at(0.59)} />
        <Box d={at(0.63)} size={40}>
          何もせず <Code>None</Code>
        </Box>
      </Row>
    </Center>
  );
};

const PlusOne = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PLUS_HEAD} highlight={[3]} at={at(0.04)} fontSize={44} width={1300} />
      <Gap h={30} />
      <Row gap={30}>
        <CodePanel snippet={K.FIRST_ARM} highlight={[6]} at={at(0.35)} fontSize={44} width={700} />
        <CodePanel snippet={K.SECOND_ARM} highlight={[9]} at={at(0.55)} fontSize={44} width={800} />
      </Row>
    </Center>
  );
};

const SomeFive = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PLUS_CALLS} highlight={[15]} at={at(0.04)} fontSize={36} width={1100} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} size={38} style={{ ...mono0, opacity: 0.6 }}>
          None ✕
        </Box>
        <Box d={at(0.35)} hot size={38} style={mono0}>
          Some(i) ○
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40}>
          <Code>i</Code> ＝ <Code>5</Code>
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={44} style={mono0}>
          Some(6)
        </Box>
      </Row>
    </Center>
  );
};

const NoneCase = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PLUS_CALLS} highlight={[16]} at={at(0.04)} fontSize={36} width={1100} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} hot size={38} style={mono0}>
          None ○
        </Box>
        <Box d={at(0.55)} size={38} style={{ ...mono0, opacity: 0.5 }}>
          Some(i)
        </Box>
        <Title d={at(0.58)} size={36} color={C.dim}>
          比べない
        </Title>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} size={44} style={mono0}>
          None
        </Box>
        <Title d={at(0.38)} size={36}>
          を返す
        </Title>
      </Row>
    </Center>
  );
};

const Idiom = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.04)} hot size={40}>
          enum を match
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} size={40}>
          中のデータを変数で受ける
        </Box>
        <Arrow d={at(0.22)} />
        <Box d={at(0.28)} size={40}>
          使う
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={48} color={C.dim}>
        Rust でよく見る形
      </Title>
    </Center>
  );
};

/* ---------- 4. 漏れなく書く ---------- */

const Ch4 = () => <ChapterCard no="4" title="漏れなく書く" sub="exhaustive・other・_" />;

const NonExh = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.NON_EXH} highlight={[5]} at={at(0.04)} fontSize={44} width={1300} />
      <Gap h={50} />
      <Box d={at(0.4)} size={44} style={{ borderColor: C.red }}>
        <span style={{ color: C.red }}>
          <Code>None</Code> のアームがない
        </span>
      </Box>
    </Center>
  );
};

const E0004 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={pick(L("non_exhaustive"), [0, 1, 24, 25, 26, 27, 28, 40, 41, 42, 43, 46])} at={at(0.04)} perLine={at(0.03)} fontSize={27} width={1500} bad={/^error/} hot={/None => todo/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>
            <Code>None</Code> not covered
          </span>
        </Box>
        <Box d={at(0.6)} hot size={40}>
          忘れたパターンまで教えてくれる
        </Box>
      </Row>
    </Center>
  );
};

const Exhaustive = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        match は<span style={{ color: C.fire }}>全部の場合</span>を書く
      </Title>
      <Gap h={20} />
      <Title d={at(0.1)} size={36} color={C.dim}>
        漏れがない ＝ exhaustive
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={40}>
          値がないかもしれない
        </Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} hot size={40}>
          「ある」と思い込まない
        </Box>
      </Row>
    </Center>
  );
};

const Dice = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DICE_OTHER}
        steps={[
          { lines: [5, 6], at: at(0.05) },
          { lines: [7], at: at(0.5) },
        ]}
        fontSize={38}
        width={1000}
      />
      <Col gap={20}>
        <Box d={at(0.08)} size={36}>
          3 → 帽子をもらう
        </Box>
        <Box d={at(0.16)} size={36}>
          7 → 帽子を失う
        </Box>
        <Box d={at(0.5)} hot size={36}>
          ほか → <Code>other</Code> が受ける
        </Box>
      </Col>
    </Center>
  );
};

const Last = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Label d={at(0.04)}>○ 最後に置く</Label>
          {["3", "7", "other"].map((s, i) => (
            <Box key={s} d={at(0.08 + i * 0.05)} hot={i === 2} size={36} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>
              {s}
            </Box>
          ))}
        </Col>
        <Col gap={16} center>
          <Label d={at(0.45)}>✕ 前に置く</Label>
          {["other", "3", "7"].map((s, i) => (
            <Box key={s} d={at(0.5 + i * 0.05)} hot={i === 0} size={36} style={{ ...mono0, minWidth: 220, textAlign: "center", opacity: i === 0 ? 1 : 0.5 }}>
              {s}
            </Box>
          ))}
        </Col>
      </Row>
      <Gap h={40} />
      <Title d={at(0.7)} size={40} color={C.red}>
        後ろのアームは動かない
      </Title>
    </Center>
  );
};

const Underscore = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.DICE_UNDERSCORE} highlight={[7]} at={at(0.04)} fontSize={38} width={1000} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={56} style={mono0}>
          _
        </Box>
        <Box d={at(0.45)} size={36}>
          どんな値にも合う
        </Box>
        <Box d={at(0.6)} size={36}>
          変数には入れない
        </Box>
      </Col>
    </Center>
  );
};

const Unit = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.DICE_UNIT} highlight={[7]} at={at(0.04)} fontSize={38} width={1000} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={44} style={mono0}>
          _ =&gt; ()
        </Box>
        <Box d={at(0.45)} size={36}>
          <Code>()</Code> ＝ 空のタプル
        </Box>
        <Box d={at(0.6)} size={36}>
          「何もない」値
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["match", "アームにパターンを並べる", 0.04],
    ["上から順に", "最初に合ったアームを動かす", 0.2],
    ["Quarter(state)", "変数で中身を受ける", 0.45],
    ["_", "残りを全部受ける", 0.7],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 400, textAlign: "center" }}>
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
        答えは match
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={40}>
          パターンの変数でデータを取り出す
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.55)} size={40}>
          場合を忘れる
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={40} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>コンパイラが止める</span>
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
        次回：if let と let...else
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  sorter: Sorter,
  coin: CoinScene,
  notBool: NotBool,
  arms: Arms,
  order: Order,
  multi: Multi,
  ch2: Ch2,
  state: State,
  bind: Bind,
  alaska: Alaska,
  quarterRun: QuarterRun,
  ch3: Ch3,
  goal: Goal,
  plusOne: PlusOne,
  someFive: SomeFive,
  noneCase: NoneCase,
  idiom: Idiom,
  ch4: Ch4,
  nonExh: NonExh,
  e0004: E0004,
  exhaustive: Exhaustive,
  dice: Dice,
  last: Last,
  underscore: Underscore,
  unit: Unit,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
