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



/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.04)}>match：全部の場合を書く</Label>
      <Gap h={20} />
      <Row gap={16}>
        {["Some(max)", "None"].map((s, i) => (
          <Box key={s} d={at(0.08 + i * 0.05)} size={44} style={mono0}>
            {s}
          </Box>
        ))}
      </Row>
      <Gap h={60} />
      <Label d={at(0.5)}>気にしたいのは 1 つだけ</Label>
      <Gap h={20} />
      <Row gap={16}>
        <Box d={at(0.55)} hot size={44} style={mono0}>
          Some(max)
        </Box>
        <Box d={at(0.6)} size={44} style={{ ...mono0, opacity: 0.4 }}>
          None
        </Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={72}>
        1 つのパターンだけ気にするとき
        <br />
        match より<span style={{ color: C.fire }}>短く</span>書くには？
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
      <Sticker delay={at(0.2)} size={40}>
        第 6 章 Concise Control Flow with if let and let...else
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

/* ---------- 1. match だと長い ---------- */

const Ch1 = () => <ChapterCard no="1" title="match だと長い" sub="何もしない場合まで書く" />;

const ConfigMax = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.CONFIG_MATCH}
        steps={[
          { lines: [3], at: at(0.05) },
          { lines: [5], at: at(0.5) },
        ]}
        fontSize={36}
        width={1500}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} size={38}>
          <Code>3u8</Code> ＝ <Code>u8</Code> 型の 3
        </Box>
        <Box d={at(0.5)} hot size={38}>
          <Code>Some</Code> のときだけ表示
        </Box>
      </Row>
    </Center>
  );
};

const Boiler = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONFIG_MATCH} highlight={[6]} at={at(0.04)} fontSize={36} width={1500} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={38}>
          <Code>None</Code> では何もしない
        </Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} hot size={38} style={mono0}>
          _ =&gt; ()
        </Box>
        <Box d={at(0.65)} size={38} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>わずらわしい</span>
        </Box>
      </Row>
    </Center>
  );
};

const MatchRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("match_run")} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} hot={/The maximum/} />
      <Gap h={50} />
      <Box d={at(0.6)} hot size={44}>
        もっと短く書きたい
      </Box>
    </Center>
  );
};

/* ---------- 2. if let で短く ---------- */

const Ch2 = () => <ChapterCard no="2" title="if let で短く" sub="if let パターン = 式" />;

const IfLet = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONFIG_MATCH} highlight={[6]} at={at(0.5)} fontSize={28} width={1300} />
      <Gap h={8} />
      <Arrow d={at(0.12)} down />
      <Gap h={8} />
      <CodePanel snippet={K.CONFIG_IFLET} highlight={[4, 5, 6]} at={at(0.2)} fontSize={28} width={1300} />
    </Center>
  );
};

const HowWorks = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.04)} size={44} style={mono0}>
          if let
        </Box>
        <Box d={at(0.1)} hot size={44} style={mono0}>
          Some(max)
        </Box>
        <Box d={at(0.14)} size={44} style={mono0}>
          =
        </Box>
        <Box d={at(0.18)} size={44} style={mono0}>
          config_max
        </Box>
      </Row>
      <Gap h={14} />
      <Row gap={200}>
        <Label d={at(0.12)}>パターン</Label>
        <Label d={at(0.2)}>式</Label>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.45)} down />
      <Gap h={20} />
      <CodePanel snippet={K.CONFIG_MATCH} highlight={[4, 5]} at={at(0.5)} fontSize={30} width={1400} />
    </Center>
  );
};

const BindMax = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONFIG_IFLET} highlight={[4, 5]} at={at(0.04)} fontSize={34} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} size={38} style={mono0}>
          Some(3)
        </Box>
        <Arrow d={at(0.14)} />
        <Box d={at(0.18)} hot size={38} style={mono0}>
          Some(max) ○
        </Box>
        <Arrow d={at(0.22)} />
        <Box d={at(0.26)} size={38}>
          <Code>max</Code> ＝ <Code>3</Code>
        </Box>
      </Row>
      <Gap h={30} />
      <Box d={at(0.6)} size={38} style={{ opacity: 0.85 }}>
        合わなければ、ブロックは動かない
      </Box>
    </Center>
  );
};

const IfletRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("iflet_run")} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} hot={/The maximum/} />
      <Gap h={50} />
      <Box d={at(0.4)} hot size={44}>
        match のときと同じ出力
      </Box>
    </Center>
  );
};

const Tradeoff = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={18} center>
          <Label d={at(0.04)}>減る</Label>
          {["打つ量", "字下げ", "決まり文句"].map((s, i) => (
            <Box key={s} d={at(0.08 + i * 0.06)} size={40} style={{ minWidth: 300, textAlign: "center" }}>
              {s}
            </Box>
          ))}
        </Col>
        <Col gap={18} center>
          <Label d={at(0.5)}>なくなる</Label>
          <Box d={at(0.55)} size={40} style={{ borderColor: C.red }}>
            <span style={{ color: C.red }}>「漏れなく」のチェック</span>
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const Sugar = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        <Code>if let</Code> ＝ <Code>match</Code> の<span style={{ color: C.fire }}>糖衣構文</span>
      </Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.15)} hot size={38}>
          1 つのパターンに合ったら動かす
        </Box>
        <Box d={at(0.25)} size={38}>
          ほかは無視
        </Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.6)} size={40} color={C.dim}>
        糖衣構文 ＝ 書きやすくした、別の書き方
      </Title>
    </Center>
  );
};

const Choose = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={56}>
        どちらを使うかは、場面しだい
      </Title>
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.4)} hot size={44} style={mono0}>
            if let
          </Box>
          <Label d={at(0.44)}>短さを取る</Label>
        </Col>
        <Title d={at(0.5)} size={60} color={C.fire}>
          ⇄
        </Title>
        <Col gap={16} center>
          <Box d={at(0.55)} size={44} style={mono0}>
            match
          </Box>
          <Label d={at(0.59)}>漏れのチェックを取る</Label>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 3. if let と else ---------- */

const Ch3 = () => <ChapterCard no="3" title="if let と else" sub="else ＝ _ のアーム" />;

const CountMatch = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.COUNT_MATCH}
        steps={[
          { lines: [20], at: at(0.05) },
          { lines: [21], at: at(0.5) },
        ]}
        fontSize={34}
        width={1500}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} size={38}>
          25 セント → 州の名前を言う
        </Box>
        <Box d={at(0.5)} hot size={38}>
          ほか → <Code>count += 1</Code>
        </Box>
      </Row>
    </Center>
  );
};

const CountElse = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.COUNT_IFLET}
        steps={[
          { lines: [19, 20], at: at(0.05) },
          { lines: [21, 22, 23], at: at(0.45) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.1)} size={36} style={mono0}>
          if let ... else
        </Box>
        <Box d={at(0.5)} hot size={36}>
          <Code>else</Code> ＝ <Code>_</Code> のアーム
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 4. let...else ---------- */

const Ch4 = () => <ChapterCard no="4" title="let...else" sub="合わなければ、早めに抜ける" />;

const ExistedIn = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.EXISTED}
        steps={[
          { lines: [10], at: at(0.05) },
          { lines: [12, 13], at: at(0.45) },
        ]}
        fontSize={34}
        width={1000}
      />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          existed_in(year)
        </Box>
        <Box d={at(0.2)} size={34}>
          その年に州があったか
        </Box>
        <Box d={at(0.5)} size={34}>
          Alabama：1819 年から
        </Box>
        <Box d={at(0.56)} size={34}>
          Alaska：1959 年から
        </Box>
      </Col>
    </Center>
  );
};

const Nested = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.NESTED}
        steps={[
          { lines: [29], at: at(0.05) },
          { lines: [30, 31, 32, 33, 34], at: at(0.25) },
          { lines: [35, 36, 37], at: at(0.7) },
        ]}
        fontSize={30}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.08)} size={34}>
          25 セントなら
        </Box>
        <Box d={at(0.28)} hot size={34}>
          1900 年にあった？
        </Box>
        <Box d={at(0.72)} size={34}>
          ちがえば <Code>None</Code>
        </Box>
      </Col>
    </Center>
  );
};

const NestedProblem = () => {
  const at = useAt();
  return (
    <Center>
      <div
        style={{
          border: `3px solid ${C.line}`,
          borderRadius: 24,
          padding: "30px 40px",
          opacity: pop(useCurrentFrame(), at(0.04)),
        }}
      >
        <Title d={at(0.04)} size={40} color={C.dim}>
          <Code>if let</Code> の中
        </Title>
        <Gap h={20} />
        <Row gap={20}>
          <Box d={at(0.12)} hot size={36}>
            仕事
          </Box>
          <Box d={at(0.16)} hot size={36}>
            仕事
          </Box>
          <Box d={at(0.2)} hot size={36}>
            仕事
          </Box>
        </Row>
      </div>
      <Gap h={50} />
      <Title d={at(0.55)} size={44} color={C.red}>
        込み入ると、分かれ道の関係が追いにくい
      </Title>
    </Center>
  );
};

const Early = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.EARLY}
        steps={[
          { lines: [27, 28], at: at(0.05) },
          { lines: [29, 30, 31], at: at(0.45) },
        ]}
        fontSize={30}
        width={1150}
        maxLines={13}
      />
      <Col gap={20}>
        <Box d={at(0.08)} hot size={34}>
          <Code>state</Code> を作る
        </Box>
        <Box d={at(0.48)} size={34}>
          <Code>return None</Code>
        </Box>
        <Box d={at(0.55)} size={34}>
          早めに抜ける
        </Box>
      </Col>
    </Center>
  );
};

const EarlyProblem = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={56}>
        これも読みにくい
      </Title>
      <Gap h={50} />
      <Row gap={40}>
        <Col gap={16} center>
          <Label d={at(0.3)}>片方の枝</Label>
          <Box d={at(0.34)} size={40}>
            値を作る
          </Box>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.5)}>もう片方の枝</Label>
          <Box d={at(0.54)} size={40} style={{ borderColor: C.red }}>
            <span style={{ color: C.red }}>関数ごと抜ける</span>
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const LetElse = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.LETELSE}
        steps={[
          { lines: [27], at: at(0.05) },
          { lines: [27, 28, 29], at: at(0.55) },
        ]}
        fontSize={30}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.08)} hot size={34} style={mono0}>
          let パターン = 式 else
        </Box>
        <Box d={at(0.55)} size={34}>
          <Code>if</Code> の枝はない
        </Box>
        <Box d={at(0.6)} size={34}>
          <Code>else</Code> の枝だけ
        </Box>
      </Col>
    </Center>
  );
};

const LetElseRule = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LETELSE} highlight={[27, 28, 29]} at={at(0.04)} fontSize={30} width={1300} maxLines={4} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={36}>
          合う
        </Box>
        <Arrow d={at(0.14)} />
        <Box d={at(0.18)} size={36}>
          <Code>state</Code> を外のスコープで使える
        </Box>
      </Row>
      <Gap h={24} />
      <Row gap={24}>
        <Box d={at(0.5)} size={36}>
          合わない
        </Box>
        <Arrow d={at(0.54)} />
        <Box d={at(0.58)} size={36} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>
            <Code>else</Code> で必ず <Code>return</Code>
          </span>
        </Box>
      </Row>
    </Center>
  );
};

const Happy = () => {
  const at = useAt();
  const steps: [string, number][] = [
    ["let Coin::Quarter(state) = coin else", 0.08],
    ["if state.existed_in(1900)", 0.2],
    ["Some(format!(...))", 0.32],
  ];
  return (
    <Center row>
      <Col gap={10} center>
        {steps.map(([s, d], i) => (
          <Col key={s} gap={10} center>
            {i > 0 && <Arrow d={at(d - 0.04)} down />}
            <Box d={at(d)} size={34} style={mono0}>
              {s}
            </Box>
          </Col>
        ))}
      </Col>
      <Col gap={20} center>
        <Title d={at(0.5)} size={36} color={C.dim}>
          うまくいく道をまっすぐ
        </Title>
        <Box d={at(0.6)} hot size={52}>
          ハッピーパス
        </Box>
      </Col>
    </Center>
  );
};

const LetelseRun = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CALL} highlight={[40]} at={at(0.04)} fontSize={28} width={1400} />
      <Gap h={20} />
      <Terminal lines={only(L("letelse_run"), /^\$|Compiling|Finished|Running|Alaska is/)} at={at(0.2)} perLine={at(0.04)} fontSize={26} width={1400} hot={/Alaska is/} />
      <Gap h={20} />
      <Box d={at(0.5)} size={36}>
        Alaska は 1959 年から → 1900 年にはない
      </Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["match", "全部の場合を書く", 0.04],
    ["if let", "1 つのパターンだけ", 0.2],
    ["else", "_ のアームの代わり", 0.45],
    ["let...else", "合わなければ抜ける", 0.65],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 340, textAlign: "center" }}>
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
        答えは if let
      </Box>
      <Gap h={50} />
      <Box d={at(0.2)} size={40}>
        合わない値は、何も書かずに無視できる
      </Box>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.55)} size={40}>
          合わなければ抜けたい
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40} style={mono0}>
          let...else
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
        次回：パッケージとクレート
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  configMax: ConfigMax,
  boiler: Boiler,
  matchRun: MatchRun,
  ch2: Ch2,
  ifLet: IfLet,
  howWorks: HowWorks,
  bindMax: BindMax,
  ifletRun: IfletRun,
  tradeoff: Tradeoff,
  sugar: Sugar,
  choose: Choose,
  ch3: Ch3,
  countMatch: CountMatch,
  countElse: CountElse,
  ch4: Ch4,
  existedIn: ExistedIn,
  nested: Nested,
  nestedProblem: NestedProblem,
  early: Early,
  earlyProblem: EarlyProblem,
  letElse: LetElse,
  letElseRule: LetElseRule,
  happy: Happy,
  letelseRun: LetelseRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
