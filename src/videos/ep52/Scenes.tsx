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
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

/** 矢印で指す絵（参照・Box・MyBox が値を指す） */
const Points: React.FC<{ from: string; to: string; d: number; hot?: boolean }> = ({ from, to, d, hot }) => (
  <Row gap={24}>
    <Box d={d} hot={hot} size={48} style={mono0}>{from}</Box>
    <Arrow d={d + 0.05} />
    <Box d={d + 0.1} size={44}>{to}</Box>
  </Row>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={48}>ファイル</Box>
        <Box d={at(0.1)} size={48}>ネットワークの接続</Box>
        <Box d={at(0.18)} size={48}>ロック</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.35)} size={60}>
        使い終わったら <span style={{ color: C.gold }}>片づけ</span> が要る
      </Title>
      <Gap h={40} />
      <Ok d={at(0.65)} ok={false} size={44}>忘れると、システムが落ちることも</Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        後片づけのコードを
        <br />
        <span style={{ color: C.fire }}>呼び忘れずに</span>、確実に
        <br />
        動かすには？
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
        第 15 章 Running Code on Cleanup with the Drop Trait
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

/* ---------- 1. 後片づけを自動に ---------- */

const Ch1 = () => <ChapterCard no="1" title="後片づけを自動に" sub="cleanup" />;

const ManualFree = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>言語によっては</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.06)} size={44}>使い終わる</Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.16)} hot size={44}>片づけを自分で呼ぶ</Box>
      </Row>
      <Gap h={50} />
      <Seq items={["ファイル", "ソケット", "ロック"]} d={at(0.55)} size={40} />
    </Center>
  );
};

const Auto = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44}>値がスコープを出る</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} hot size={44}>決めておいたコードが動く</Box>
      </Row>
      <Gap h={60} />
      <Title d={at(0.6)} size={56}>
        コンパイラが <span style={{ color: C.fire }}>自動で</span> 差し込む
      </Title>
    </Center>
  );
};

const BoxDrop = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={80}>
        <span style={{ ...mono0, color: C.fire }}>Drop</span> トレイト
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.3)} size={44} style={mono0}>Box&lt;T&gt; が片づく</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} hot size={44}>ヒープの場所を解放</Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. Drop トレイトを実装する ---------- */

const Ch2 = () => <ChapterCard no="2" title="Drop トレイトを実装する" sub="impl Drop" />;

const L1514A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1514A} steps={[{ lines: [1, 2, 3], at: at(0.02) }, { lines: [5], at: at(0.25) }, { lines: [6], at: at(0.5) }]} fontSize={38} width={1500} />
    </Center>
  );
};

const Prelude = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L1514A} highlight={[7]} at={at(0.02)} fontSize={32} width={1500} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={36}>Drop はプレリュードにある</Box>
        <Label d={at(0.15)}>＝ use は要らない</Label>
      </Row>
    </Center>
  );
};

const L1514B = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L1514B} steps={[{ lines: [12, 13, 14], at: at(0.02) }, { lines: [15, 16, 17], at: at(0.15) }, { lines: [18], at: at(0.35) }]} fontSize={40} width={1100} />
      <Gap h={30} />
      <Label d={at(0.65)}>drop はどこにも書いていない</Label>
    </Center>
  );
};

const Created = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-14・一部）" lines={pick("created", [0, 1, 2, 9, 15, 16, 17, 18, 19])} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={/^Dropping/} />
    </Center>
  );
};

const Reverse = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Label d={at(0.02)}>作った順</Label>
          <Seq items={["c", "d"]} d={at(0.05)} size={56} />
        </Col>
        <Arrow d={at(0.3)} />
        <Col gap={20} center>
          <Label d={at(0.3)}>片づく順</Label>
          <Row gap={20}>
            <Box d={at(0.35)} hot size={56} style={{ ...mono0, padding: "16px 26px" }}>d</Box>
            <Box d={at(0.4)} size={56} style={{ ...mono0, padding: "16px 26px" }}>c</Box>
          </Row>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.6)} size={60}>
        作った順の <span style={{ color: C.fire }}>逆</span>
      </Title>
    </Center>
  );
};

const Purpose = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={42} style={mono0}>println!</Box>
        <Label d={at(0.06)}>＝ 見えるようにしただけ</Label>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} hot size={42}>その型に要る片づけ</Box>
        <Label d={at(0.5)}>＝ ふだん書くもの</Label>
      </Row>
    </Center>
  );
};

/* ---------- 3. drop メソッドは自分で呼べない ---------- */

const Ch3 = () => <ChapterCard no="3" title="drop メソッドは自分で呼べない" sub="E0040" />;

const NoDisable = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={46}>自動の drop を止めるのは、簡単ではない</Ok>
      <Gap h={30} />
      <Label d={at(0.3)}>ふつうは、止める必要もない</Label>
      <Gap h={60} />
      <Title d={at(0.6)} size={60}>
        <span style={{ color: C.fire }}>自動で</span>やってくれるのが <span style={mono0}>Drop</span> の要点
      </Title>
    </Center>
  );
};

const Lock = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>
        ときには <span style={{ color: C.fire }}>早めに</span> 片づけたい
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={42}>ロックを早く手放す</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={42}>同じスコープのほかのコードが使える</Box>
      </Row>
    </Center>
  );
};

const L1515 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1515} highlight={[17]} at={at(0.04)} fontSize={44} width={1400} />
    </Center>
  );
};

const ManualErr = () => {
  const at = useAt();
  return (
    <Center pb={300}>
      <Terminal title="手元の出力" lines={L("manual")} at={at(0.04)} perLine={at(0.03)} fontSize={26} width={1500} bad={/^error|not allowed/} />
    </Center>
  );
};

const Destructor = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={44}>デストラクタ</Box>
        <Label d={at(0.06)}>＝ 値を片づける関数</Label>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} size={44}>コンストラクタ</Box>
        <Label d={at(0.34)}>＝ 値を作る関数（反対）</Label>
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={52}>
        Rust の <span style={{ ...mono0, color: C.fire }}>drop</span> も、デストラクタの 1 つ
      </Title>
    </Center>
  );
};

const DoubleFree = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42} style={mono0}>c.drop()</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={42}>main の終わりでまた drop</Box>
      </Row>
      <Gap h={60} />
      <Ok d={at(0.6)} ok={false} size={52}>同じ値を 2 回片づける ＝ 二重解放</Ok>
    </Center>
  );
};

/* ---------- 4. std::mem::drop で早めに ---------- */

const Ch4 = () => <ChapterCard no="4" title="std::mem::drop で早めに" sub="drop(c)" />;

const MemDrop = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={20} center>
          <Label d={at(0.02)}>関数（早めに片づける）</Label>
          <Box d={at(0.05)} hot size={52} style={mono0}>std::mem::drop</Box>
        </Col>
        <Col gap={20} center>
          <Label d={at(0.3)}>Drop トレイトのメソッド</Label>
          <Box d={at(0.33)} size={52} style={mono0}>fn drop(&amp;mut self)</Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.65)} size={52}>
        片づけたい値を <span style={{ color: C.fire }}>引数で渡す</span>
      </Title>
    </Center>
  );
};

const L1516 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L1516} highlight={[17]} at={at(0.04)} fontSize={44} width={1400} />
      <Gap h={30} />
      <Label d={at(0.5)}>drop 関数もプレリュードにある</Label>
    </Center>
  );
};

const Early = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-16）" lines={L("early")} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1500} hot={/^Dropping/} />
      <Gap h={40} />
      <Ok d={at(0.55)} ok size={40}>c は drop(c) の場所で片づいた</Ok>
    </Center>
  );
};

const Uses = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>
        <span style={mono0}>Drop</span> の使い道は広い
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Label d={at(0.3)}>たとえば</Label>
        <Box d={at(0.35)} hot size={46}>メモリアロケータ</Box>
        <Label d={at(0.4)}>＝ メモリを配るしくみ</Label>
      </Row>
      <Gap h={30} />
      <Label d={at(0.7)}>自分で作ることもできる</Label>
    </Center>
  );
};

const Once = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok size={44}>片づけを覚えておかなくていい</Ok>
      <Gap h={30} />
      <Ok d={at(0.3)} ok size={44}>使っている値を片づけてしまう心配もない</Ok>
      <Gap h={60} />
      <Title d={at(0.65)} size={56}>
        所有権が <span style={{ ...mono0, color: C.fire }}>drop</span> を <span style={{ color: C.fire }}>1 回だけ</span> にする
      </Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["impl Drop", "スコープを出ると Rust が drop を呼ぶ", 0.02],
    ["d → c", "片づく順は、作った逆", 0.25],
    ["drop(c)", "早めに片づける", 0.5],
    ["c.drop()", "メソッドは自分で呼べない", 0.7],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 360, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={56}>
        <Code>Drop</Code> トレイトを実装する
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={44}>スコープを出る</Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={44}>Rust が自動で <Code>drop</Code></Box>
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
        The Rust Programming Language 第 15 章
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
        次回：参照を数えるスマートポインタ Rc&lt;T&gt;
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  manualfree: ManualFree,
  auto: Auto,
  boxdrop: BoxDrop,
  ch2: Ch2,
  l1514a: L1514A,
  prelude: Prelude,
  l1514b: L1514B,
  created: Created,
  reverse: Reverse,
  purpose: Purpose,
  ch3: Ch3,
  nodisable: NoDisable,
  lock: Lock,
  l1515: L1515,
  manualerr: ManualErr,
  destructor: Destructor,
  doublefree: DoubleFree,
  ch4: Ch4,
  memdrop: MemDrop,
  l1516: L1516,
  early: Early,
  uses: Uses,
  once: Once,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
