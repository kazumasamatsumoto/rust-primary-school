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

/* ---------- 図の部品 ---------- */

/** 構造体の中身の表（名前と、フィールドの行）。state: hot＝金、bad＝赤、dim＝薄く */
type Cell = [string, string, ("hot" | "bad" | "dim")?];
const Table: React.FC<{
  name: string;
  d: number;
  cells: Cell[];
  color?: string;
  size?: number;
}> = ({ name, d, cells, color = C.fn, size = 32 }) => {
  const f = useCurrentFrame();
  const tone = (s?: string) => (s === "hot" ? C.gold : s === "bad" ? C.red : s === "dim" ? C.comment : C.text);
  return (
    <div
      style={{
        background: C.panel,
        border: `3px solid ${color}`,
        borderRadius: 14,
        overflow: "hidden",
        minWidth: 420,
        transform: `scale(${pop(f, d)})`,
      }}
    >
      <div style={{ padding: "8px 18px", fontFamily: mono, fontWeight: 800, fontSize: size + 4, color }}>{name}</div>
      {cells.map(([k, v, s]) => (
        <div key={k} style={{ display: "flex", borderTop: `2px solid ${C.line}` }}>
          <div style={{ width: size * 9.6, padding: "8px 18px", fontFamily: mono, fontSize: size, color: s === "dim" ? C.comment : C.dim }}>{k}</div>
          <div
            style={{
              flex: 1,
              padding: "8px 18px",
              fontFamily: sans,
              fontWeight: 900,
              fontSize: size,
              color: tone(s),
              borderLeft: `2px solid ${C.line}`,
              whiteSpace: "nowrap",
            }}
          >
            {v}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  const items: [string, number, number][] = [
    ["名前", 0.04, -4],
    ["メール", 0.12, 3],
    ["有効かどうか", 0.2, -2],
    ["ログインの回数", 0.28, 4],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        ユーザーの情報
      </Title>
      <Gap h={60} />
      <Row gap={36}>
        {items.map(([t, d, r]) => (
          <Box key={t} d={at(d)} size={44} style={{ rotate: `${r}deg` }}>
            {t}
          </Box>
        ))}
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        バラバラの値を
        <br />
        <span style={{ color: C.fire }}>1 つにまとめる</span>には？
      </Title>
      <Gap h={60} />
      <Sticker delay={at(0.5)} size={48}>
        それぞれの意味が分かるように
      </Sticker>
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
        第 5 章 Defining and Instantiating Structs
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

/* ---------- 1. 構造体を定義する ---------- */

const Ch1 = () => <ChapterCard no="1" title="構造体を定義する" sub="struct User { ... }" />;

const TupleVs = () => {
  const at = useAt();
  const parts = ["bool", "String", "String", "u64"];
  return (
    <Center>
      <Label d={at(0.02)}>タプル（型の違う値をまとめる）</Label>
      <Gap h={20} />
      <Row gap={0}>
        <Title d={at(0.04)} size={72}>
          <Code>(</Code>
        </Title>
        {parts.map((p, i) => (
          <Col key={i} gap={10} center>
            <Box d={at(0.06 + i * 0.04)} size={44} style={{ ...mono0, margin: "0 8px" }}>
              {p}
            </Box>
            <Title d={at(0.45 + i * 0.05)} size={36} color={C.red}>
              {i} 番目は？
            </Title>
          </Col>
        ))}
        <Title d={at(0.04)} size={72}>
          <Code>)</Code>
        </Title>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.6)} size={44} color={C.fire}>
        どれが何かは、順番で覚えるしかない
      </Sticker>
    </Center>
  );
};

const StructIdea = () => {
  const at = useAt();
  const names = ["active", "username", "email", "sign_in_count"];
  return (
    <Center>
      <Label d={at(0.02)}>構造体（struct）</Label>
      <Gap h={20} />
      <Row gap={24}>
        {names.map((n, i) => (
          <Box key={n} d={at(0.06 + i * 0.06)} hot size={40} style={mono0}>
            {n}
          </Box>
        ))}
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={44}>
          1 つずつに名前
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={44}>
          順番に頼らない
        </Box>
      </Row>
    </Center>
  );
};

const Define = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.DEF}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [3, 4, 5, 6], at: at(0.5) },
        ]}
        fontSize={44}
        width={900}
      />
      <Col>
        <Box d={at(0.08)} size={40}>
          <Code>struct</Code> ＋ 全体の名前
        </Box>
        <Box d={at(0.52)} hot size={40}>
          波かっこの中に <Code>名前: 型</Code>
        </Box>
      </Col>
    </Center>
  );
};

const Fields = () => {
  const at = useAt();
  return (
    <Center row>
      <Table
        name="User"
        d={at(0.04)}
        size={36}
        cells={[
          ["active", "bool"],
          ["username", "String"],
          ["email", "String"],
          ["sign_in_count", "u64"],
        ]}
      />
      <Col>
        <Box d={at(0.15)} hot size={48}>
          1 行 ＝ フィールド
        </Box>
        <Box d={at(0.55)} size={44}>
          <Code>User</Code> は 4 つ
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 2. インスタンスを作る ---------- */

const Ch2 = () => <ChapterCard no="2" title="インスタンスを作る" sub="User { active: true, ... }" />;

const Instance = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.INSTANCE}
        steps={[
          { lines: [10], at: at(0.05) },
          { lines: [11, 12, 13, 14], at: at(0.5) },
        ]}
        fontSize={34}
        width={1080}
      />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          インスタンス ＝ 実際の値
        </Box>
        <Box d={at(0.52)} size={38}>
          <Code>名前: 値</Code> を並べる
        </Box>
        <Box d={at(0.8)} size={38}>
          順番は自由
        </Box>
      </Col>
    </Center>
  );
};

const InstanceRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(L("instance_run"), [0, 1, 2, 9, 25, 26])}
        at={at(0.04)}
        perLine={at(0.04)}
        fontSize={28}
        width={1700}
        hot={/never read/}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} size={42}>
          警告 ＝ まだ読んでいない
        </Box>
        <Box d={at(0.5)} hot size={42}>
          コンパイルは通る
        </Box>
      </Row>
    </Center>
  );
};

const Dot = () => {
  const at = useAt();
  return (
    <Center row>
      <Table
        name="user1"
        d={at(0.04)}
        size={34}
        cells={[
          ["active", "true"],
          ["username", "someusername123"],
          ["email", "メールの値", "hot"],
          ["sign_in_count", "1"],
        ]}
      />
      <Col>
        <Box d={at(0.4)} hot size={56} style={mono0}>
          user1.email
        </Box>
        <Box d={at(0.5)} size={40}>
          ドット ＋ フィールド名
        </Box>
      </Col>
    </Center>
  );
};

const Mutable = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MUT}
        steps={[
          { lines: [10], at: at(0.05) },
          { lines: [17], at: at(0.45) },
        ]}
        fontSize={28}
        width={1500}
      />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.08)} size={38}>
          <Code>let mut</Code>
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.47)} hot size={38}>
          ドットで代入して変える
        </Box>
      </Row>
    </Center>
  );
};

const WholeMut = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Label d={at(0.02)}>できる</Label>
          <Table
            name="let mut user1"
            d={at(0.04)}
            color={C.gold}
            size={30}
            cells={[
              ["active", "可変", "hot"],
              ["username", "可変", "hot"],
              ["email", "可変", "hot"],
              ["sign_in_count", "可変", "hot"],
            ]}
          />
        </Col>
        <Col gap={16} center>
          <Label d={at(0.5)}>できない</Label>
          <Table
            name="一部だけ mut"
            d={at(0.52)}
            color={C.red}
            size={30}
            cells={[
              ["active", "不変", "dim"],
              ["username", "不変", "dim"],
              ["email", "可変？", "bad"],
              ["sign_in_count", "不変", "dim"],
            ]}
          />
        </Col>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.3)} size={44}>
        mut はインスタンス全体に付く
      </Sticker>
    </Center>
  );
};

const BuildUser = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.BUILD}
        steps={[
          { lines: [9], at: at(0.05) },
          { lines: [10, 11, 12, 13, 14, 15], at: at(0.45) },
        ]}
        fontSize={34}
        width={1100}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          戻り値は <Code>User</Code>
        </Box>
        <Box d={at(0.48)} hot size={38}>
          最後の式 ＝ 戻り値
        </Box>
      </Col>
    </Center>
  );
};

const Repetitive = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.BUILD} highlight={[12, 13]} at={at(0.05)} fontSize={34} width={1100} />
      <Col>
        <Box d={at(0.1)} size={38} style={{ borderColor: C.red }}>
          <Code>email: email</Code>
        </Box>
        <Box d={at(0.2)} size={38} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>同じ名前を 2 回</span>
        </Box>
        <Box d={at(0.55)} size={38}>
          フィールドが増えると面倒
        </Box>
      </Col>
    </Center>
  );
};

const Shorthand = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.SHORT} highlight={[12, 13]} at={at(0.05)} fontSize={34} width={1100} />
      <Col>
        <Row gap={20}>
          <Box d={at(0.1)} size={38} style={mono0}>
            email: email
          </Box>
          <Arrow d={at(0.2)} />
          <Box d={at(0.25)} hot size={38} style={mono0}>
            email
          </Box>
        </Row>
        <Sticker delay={at(0.55)} rotate={-2} size={38}>
          フィールド初期化の省略記法
        </Sticker>
      </Col>
    </Center>
  );
};

/* ---------- 3. 構造体更新記法 ---------- */

const Ch3 = () => <ChapterCard no="3" title="構造体更新記法" sub="..user1" />;

const Regular = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.REGULAR}
        steps={[
          { lines: [24], at: at(0.05) },
          { lines: [22, 23, 25], at: at(0.5) },
        ]}
        fontSize={40}
        width={1400}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.08)} hot size={40}>
          メールだけ新しく
        </Box>
        <Box d={at(0.52)} size={40}>
          残りは <Code>user1</Code> から 1 つずつ写す
        </Box>
      </Row>
    </Center>
  );
};

const Update = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.UPDATE}
          highlight={[23]}
          at={at(0.05)}
          fontSize={44}
          width={900}
        />
        <Col>
          <Box d={at(0.1)} hot size={40}>
            <Code>..user1</Code> ＝ 残りは user1 から
          </Box>
          <Box d={at(0.57)} size={40}>
            <Code>..user1</Code> は最後に書く
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      {useCurrentFrame() >= at(0.55) && (
        <Terminal lines={ends(L("update_run"))} at={at(0.57)} perLine={at(0.03)} fontSize={26} width={1400} title="Terminal（コンパイルは通る）" />
      )}
    </Center>
  );
};

const Moved = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Table
          name="user1"
          d={at(0.04)}
          size={30}
          cells={[
            ["active", "写す（Copy）"],
            ["username", "ムーブ →", "bad"],
            ["email", "そのまま"],
            ["sign_in_count", "写す（Copy）"],
          ]}
        />
        <Arrow d={at(0.3)} />
        <Table
          name="user2"
          d={at(0.32)}
          color={C.gold}
          size={30}
          cells={[
            ["active", "true"],
            ["username", "String（移ってきた）", "bad"],
            ["email", "新しい String", "hot"],
            ["sign_in_count", "1"],
          ]}
        />
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.2)} size={44} color={C.fire}>
        = と同じで、ムーブが起きる
      </Sticker>
    </Center>
  );
};

const AfterMove = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.04)} size={52} style={{ borderColor: C.red }}>
          <Code>user1</Code> 丸ごと <span style={{ color: C.red }}>✕</span>
        </Box>
        <Box d={at(0.5)} hot size={52}>
          <Code>user1.email</Code> ○
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} size={38}>
          <Code>username</Code> が移った
        </Box>
        <Box d={at(0.55)} size={38}>
          <Code>email</Code> は移っていない
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. タプル構造体と、ユニット様構造体 ---------- */

const Ch4 = () => <ChapterCard no="4" title="タプル構造体と、ユニット様構造体" sub="struct Color(i32, i32, i32);" />;

const TupleStruct = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.TUPLE}
          steps={[
            { lines: [1, 2], at: at(0.05) },
            { lines: [5, 6], at: at(0.55) },
          ]}
          fontSize={32}
          width={900}
        />
        <Col>
          <Box d={at(0.1)} hot size={38}>
            名前は全体にだけ
          </Box>
          <Box d={at(0.35)} size={38}>
            中身は型だけ
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      {useCurrentFrame() >= at(0.65) && (
        <Terminal lines={pick(L("tuple_run"), [0, 1, 34])} at={at(0.67)} perLine={at(0.03)} fontSize={24} width={1300} />
      )}
    </Center>
  );
};

const DifferentTypes = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52} style={mono0}>
          Color(0, 0, 0)
        </Box>
        <Title d={at(0.1)} size={72} color={C.red}>
          ≠
        </Title>
        <Box d={at(0.12)} size={52} style={mono0}>
          Point(0, 0, 0)
        </Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.2)} size={40} color={C.dim}>
        中身はどちらも i32 が 3 つ。でも別の型
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.55)} size={42}>
          <Code>Color</Code> を取る関数
        </Box>
        <Title d={at(0.6)} size={56}>
          ←
        </Title>
        <Box d={at(0.62)} size={42} style={{ borderColor: C.red }}>
          <Code>Point</Code> <span style={{ color: C.red }}>は渡せない</span>
        </Box>
      </Row>
    </Center>
  );
};

const UnitLike = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.UNIT}
          steps={[
            { lines: [1], at: at(0.05) },
            { lines: [4], at: at(0.3) },
          ]}
          fontSize={44}
          width={900}
        />
        <Col>
          <Box d={at(0.08)} hot size={38}>
            フィールドなし
          </Box>
          <Box d={at(0.32)} size={38}>
            かっこも要らない
          </Box>
        </Col>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.6)} rotate={-2} size={40}>
        使い道は第 10 章のトレイトで
      </Sticker>
    </Center>
  );
};

/* ---------- 5. データの持ち主 ---------- */

const Ch5 = () => <ChapterCard no="5" title="データの持ち主" sub="String か、&str か" />;

const OwnedString = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.DEF} highlight={[4, 5]} at={at(0.05)} fontSize={44} width={900} />
      <Col>
        <Box d={at(0.1)} hot size={40}>
          <Code>&amp;str</Code> でなく <Code>String</Code>
        </Box>
        <Box d={at(0.5)} size={40}>
          インスタンスが自分で持つ
        </Box>
      </Col>
    </Center>
  );
};

const RefError = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel snippet={K.REF} highlight={[3, 4]} at={at(0.05)} fontSize={30} width={700} />
        <Terminal
          lines={pick(L("ref_error_build"), [0, 2, 3, 4, 5, 6, 14, 28])}
          at={at(0.2)}
          perLine={at(0.03)}
          fontSize={24}
          width={1000}
          hot={/expected named lifetime/}
          bad={/E0106|could not compile/}
        />
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={38}>
          ライフタイム ＝ 参照が使える期間
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={38}>
          第 10 章までは String を使う
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["struct", "名前付きのフィールドでまとめる", 0.04],
    ["user1.email", "ドットで読み書き（mut は全体）", 0.3],
    ["email,", "フィールド初期化の省略記法", 0.55],
    ["..user1", "構造体更新記法（ムーブに注意）", 0.7],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 320, textAlign: "center" }}>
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
        <Code>struct</Code> で構造体を定義する
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          名前で取り出す
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44}>
          順番に頼らない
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
        The Rust Programming Language 第 5 章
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
        次回：構造体を使ったプログラム
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  tupleVs: TupleVs,
  structIdea: StructIdea,
  define: Define,
  fields: Fields,
  ch2: Ch2,
  instance: Instance,
  instanceRun: InstanceRun,
  dot: Dot,
  mutable: Mutable,
  wholeMut: WholeMut,
  buildUser: BuildUser,
  repetitive: Repetitive,
  shorthand: Shorthand,
  ch3: Ch3,
  regular: Regular,
  update: Update,
  moved: Moved,
  afterMove: AfterMove,
  ch4: Ch4,
  tupleStruct: TupleStruct,
  differentTypes: DifferentTypes,
  unitLike: UnitLike,
  ch5: Ch5,
  ownedString: OwnedString,
  refError: RefError,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
