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

/** 長方形の絵。1 ピクセル = 4px で、幅と高さの比を本物に合わせる */
const Rect: React.FC<{ d: number; name: string; w: number; h: number; size?: string; color?: string; dashed?: boolean }> = ({ d, name, w, h, size, color = C.fn, dashed }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${pop(f, d)})` }}>
      <div style={{ height: 240, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: w * 4, height: h * 4, border: `6px ${dashed ? "dashed" : "solid"} ${color}`, borderRadius: 8, background: `${color}22` }} />
      </div>
      <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 36, color: C.text, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.dim, whiteSpace: "nowrap" }}>
        {size ?? `${w} × ${h}`}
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
          <Label d={at(0.04)}>関数</Label>
          <Box d={at(0.06)} size={56} style={mono0}>
            area(&rect1)
          </Box>
        </Col>
        <Arrow d={at(0.5)} />
        <Col gap={14} center>
          <Label d={at(0.55)}>？</Label>
          <Box d={at(0.6)} hot size={56} style={mono0}>
            rect1.area()
          </Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.3)} size={48} color={C.dim}>
        <Code>Rectangle</Code> 専用なのに、ただの関数
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        <span style={{ color: C.fire }}>型のための処理</span>を
        <br />
        型と結び付けて書くには？
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={44} style={mono0}>
          Rectangle
        </Box>
        <Title d={at(0.45)} size={56} color={C.fire}>
          ＋
        </Title>
        <Box d={at(0.5)} size={44} style={mono0}>
          area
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
        第 5 章 Methods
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

/* ---------- 1. impl でメソッドを定義する ---------- */

const Ch1 = () => <ChapterCard no="1" title="impl でメソッドを定義する" sub="impl Rectangle { ... }" />;

const ImplBlock = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.IMPL}
        steps={[
          { lines: [7, 11], at: at(0.05) },
          { lines: [8, 9, 10], at: at(0.45) },
        ]}
        fontSize={34}
        width={1000}
      />
      <Col>
        <Box d={at(0.08)} hot size={40}>
          <Code>impl Rectangle</Code>
        </Box>
        <Box d={at(0.48)} size={40}>
          <Code>area</Code> を中に移す
        </Box>
        <Box d={at(0.7)} size={36}>
          中身は <Code>Rectangle</Code> 型に結び付く
        </Box>
      </Col>
    </Center>
  );
};

const MethodIs = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        メソッド ＝ 構造体の文脈で定義する関数
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.45)} size={44}>
          最初の引数は
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={52} style={mono0}>
          self
        </Box>
      </Row>
    </Center>
  );
};

const SelfShort = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SIG} highlight={[8]} at={at(0.04)} fontSize={48} width={1100} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.12)} hot size={48} style={mono0}>
          &self
        </Box>
        <Title d={at(0.16)} size={48}>
          ＝
        </Title>
        <Box d={at(0.2)} size={48} style={mono0}>
          self: &Self
        </Box>
      </Row>
      <Gap h={36} />
      <Row gap={30}>
        <Box d={at(0.55)} size={40} style={mono0}>
          Self
        </Box>
        <Arrow d={at(0.58)} />
        <Box d={at(0.62)} size={40}>
          impl の対象の型（ここでは <Code>Rectangle</Code>）
        </Box>
      </Row>
    </Center>
  );
};

const CallSyntax = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CALL} highlight={[21]} at={at(0.3)} fontSize={38} width={1100} />
      <Col center gap={20}>
        <Box d={at(0.08)} size={40}>
          インスタンス
        </Box>
        <Arrow d={at(0.12)} down />
        <Box d={at(0.16)} size={40}>
          ドット・メソッド名・かっこ
        </Box>
        <Arrow d={at(0.2)} down />
        <Box d={at(0.6)} hot size={48} style={mono0}>
          rect1.area()
        </Box>
      </Col>
    </Center>
  );
};

const AreaRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("area_run")} at={at(0.04)} perLine={at(0.05)} fontSize={34} width={1400} hot={/square pixels/} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={52}>
          面積は 1500
        </Box>
        <Box d={at(0.6)} size={40}>
          関数で書いたときと同じ
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. self の受け取り方 ---------- */

const Ch2 = () => <ChapterCard no="2" title="self の受け取り方" sub="&self ・ &mut self ・ self" />;

const Receivers = () => {
  const at = useAt();
  const rows: [string, string, number, boolean][] = [
    ["&self", "読むだけ（不変の借用）", 0.04, true],
    ["&mut self", "書き換える（可変の借用）", 0.35, false],
    ["self", "所有権ごと受け取る（まれ）", 0.65, false],
  ];
  return (
    <Center>
      <Col gap={30}>
        {rows.map(([k, v, d, hot]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot={hot} size={44} style={{ ...mono0, minWidth: 340, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={48}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const WhyMethod = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        一番の理由は <span style={{ color: C.fire }}>整理</span>
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={48} style={mono0}>
          impl Rectangle
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={44}>
          この型でできること
        </Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.6)} size={44} color={C.dim}>
        できることが 1 か所に集まる
      </Title>
    </Center>
  );
};

/* ---------- 3. フィールドと同じ名前 ---------- */

const Ch3 = () => <ChapterCard no="3" title="フィールドと同じ名前" sub="rect1.width() と rect1.width" />;

const FieldSame = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FIELD}
        steps={[
          { lines: [9, 10], at: at(0.05) },
          { lines: [20, 21], at: at(0.6) },
        ]}
        fontSize={30}
        width={1350}
        maxLines={16}
      />
      <Col>
        <Box d={at(0.08)} hot size={38}>
          メソッド <Code>width</Code>
        </Box>
        <Box d={at(0.3)} size={38}>
          幅 &gt; 0 なら <Code>true</Code>
        </Box>
      </Col>
    </Center>
  );
};

const FieldRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={pick(L("field_run"), [0, 1, 14, 15, 16])} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1400} hot={/nonzero width/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={44}>
          <Code>rect1.width()</Code> → メソッド
        </Box>
        <Box d={at(0.55)} size={44}>
          <Code>rect1.width</Code> → フィールド
        </Box>
      </Row>
    </Center>
  );
};

const Getter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44}>
          フィールドの値を返すだけ
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} hot size={52}>
          ゲッター
        </Box>
      </Row>
      <Gap h={60} />
      <Box d={at(0.55)} size={44} style={{ borderColor: C.red }}>
        <span style={{ color: C.red }}>Rust は自動では作らない</span>
      </Box>
    </Center>
  );
};

/* ---------- 4. -> 演算子はない ---------- */

const Ch4 = () => <ChapterCard no="4" title="-> 演算子はない" sub="自動参照と参照外し" />;

const ArrowC = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Label d={at(0.04)}>C・C++</Label>
          <Box d={at(0.08)} size={44} style={mono0}>
            object.something()
          </Box>
          <Box d={at(0.2)} hot size={44} style={mono0}>
            object-&gt;something()
          </Box>
          <Label d={at(0.25)}>ポインタ越しに呼ぶとき</Label>
        </Col>
        <Col gap={20} center>
          <Label d={at(0.55)}>Rust</Label>
          <Box d={at(0.6)} size={60} style={{ borderColor: C.red }}>
            <span style={{ color: C.red }}>-&gt; はない</span>
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const AutoRef = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        自動参照と参照外し
      </Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40}>
          <Code>self</Code> の型に合わせて
        </Box>
        <Arrow d={at(0.35)} />
        {["&", "&mut", "*"].map((s, i) => (
          <Box key={s} d={at(0.45 + i * 0.08)} hot size={48} style={mono0}>
            {s}
          </Box>
        ))}
        <Title d={at(0.7)} size={40}>
          を自動で付ける
        </Title>
      </Row>
    </Center>
  );
};

const AutoRefSame = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Box d={at(0.04)} hot size={56} style={mono0}>
          p1.distance(&p2);
        </Box>
        <Title d={at(0.12)} size={56}>
          ＝
        </Title>
        <Box d={at(0.18)} size={56} style={mono0}>
          (&p1).distance(&p2);
        </Box>
      </Col>
      <Gap h={50} />
      <Title d={at(0.55)} size={44} color={C.dim}>
        上の方がすっきり
      </Title>
    </Center>
  );
};

/* ---------- 5. 引数を増やす ---------- */

const Ch5 = () => <ChapterCard no="5" title="引数を増やす" sub="can_hold(&self, other: &Rectangle)" />;

const HoldWant = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70}>
        <Rect d={at(0.04)} name="rect1" w={30} h={50} color={C.fire} />
        <Rect d={at(0.12)} name="rect2" w={10} h={40} />
        <Rect d={at(0.2)} name="rect3" w={60} h={45} />
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.HOLD_CALL} highlight={[15, 16]} at={at(0.5)} fontSize={38} width={1400} />
    </Center>
  );
};

const CanHold = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.CAN_HOLD}
        steps={[
          { lines: [13], at: at(0.05) },
          { lines: [14], at: at(0.6) },
        ]}
        fontSize={34}
        width={1500}
      />
      <Gap h={36} />
      <Row gap={24}>
        <Box d={at(0.1)} size={36}>
          <Code>self</Code> の後ろに足す
        </Box>
        <Box d={at(0.3)} hot size={36}>
          <Code>other: &Rectangle</Code>
        </Box>
        <Box d={at(0.62)} size={36}>
          幅も高さも大きい → <Code>true</Code>
        </Box>
      </Row>
    </Center>
  );
};

const HoldRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={pick(L("hold_run"), [0, 1, 12, 13, 14, 15])} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1400} hot={/^Can rect1/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={38}>
          rect2（10 × 40）は入る
        </Box>
        <Box d={at(0.6)} size={38} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>rect3 は幅 60 ではみ出す</span>
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 6. 関連関数 ---------- */

const Ch6 = () => <ChapterCard no="6" title="関連関数" sub="self を取らない関数" />;

const Assoc = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={60}>
        impl の中の関数 ＝ すべて<span style={{ color: C.fire }}>関連関数</span>
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          <Code>self</Code> を取らない
        </Box>
        <Arrow d={at(0.34)} />
        <Box d={at(0.38)} size={40}>
          メソッドではない
        </Box>
      </Row>
      <Gap h={36} />
      <Box d={at(0.7)} hot size={44} style={mono0}>
        String::from
      </Box>
    </Center>
  );
};

const Square = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.SQUARE}
        steps={[
          { lines: [9], at: at(0.05) },
          { lines: [11, 12], at: at(0.55) },
        ]}
        fontSize={40}
        width={1000}
      />
      <Col>
        <Box d={at(0.1)} size={40}>
          新しいインスタンスを作る
        </Box>
        <Box d={at(0.3)} size={40}>
          <Code>Self</Code> ＝ <Code>Rectangle</Code>
        </Box>
        <Box d={at(0.58)} hot size={40}>
          幅と高さに同じ <Code>size</Code>
        </Box>
      </Col>
    </Center>
  );
};

const SquareCall = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SQ_CALL} highlight={[19]} at={at(0.05)} fontSize={52} width={1200} />
      <Gap h={50} />
      <Row gap={40}>
        <Box d={at(0.2)} hot size={48}>
          型の名前 ＋ <Code>::</Code>
        </Box>
        <Rect d={at(0.5)} name="sq" w={36} h={36} size="3 × 3" />
      </Row>
    </Center>
  );
};

const MultiImpl = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.MULTI}
        steps={[
          { lines: [8, 12], at: at(0.05) },
          { lines: [14, 18], at: at(0.3) },
        ]}
        fontSize={34}
        width={1080}
      />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          impl は何個でもいい
        </Box>
        <Terminal lines={pick(L("multi_run"), [0, 14, 15])} at={at(0.55)} perLine={at(0.04)} fontSize={28} width={620} hot={/^Can rect1/} />
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["impl", "型にメソッドを結び付ける", 0.04],
    ["self", "&self・&mut self・self の 3 通り", 0.22],
    ["rect1.area()", "参照は自動で付く", 0.5],
    ["Rectangle::square", "self なしは関連関数", 0.72],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 460, textAlign: "center" }}>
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
        impl ブロックにメソッドとして書く
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          <Code>rect1.area()</Code>
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44}>
          型と処理が結び付く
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
        次回：列挙型（enum）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  implBlock: ImplBlock,
  methodIs: MethodIs,
  selfShort: SelfShort,
  callSyntax: CallSyntax,
  areaRun: AreaRun,
  ch2: Ch2,
  receivers: Receivers,
  whyMethod: WhyMethod,
  ch3: Ch3,
  fieldSame: FieldSame,
  fieldRun: FieldRun,
  getter: Getter,
  ch4: Ch4,
  arrowC: ArrowC,
  autoRef: AutoRef,
  autoRefSame: AutoRefSame,
  ch5: Ch5,
  holdWant: HoldWant,
  canHold: CanHold,
  holdRun: HoldRun,
  ch6: Ch6,
  assoc: Assoc,
  square: Square,
  squareCall: SquareCall,
  multiImpl: MultiImpl,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
