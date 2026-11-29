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

/** プログラムの出力を金色に */
const OUT = /^(one|\/\/ four|block)$/;
const EOL = LOGS.eol_run[0];
const ABOVE = LOGS.above_run[0];
const FORGET = LOGS.forget_build[0];
const IGNORED = LOGS.ignored_run[0];
const BLOCK = LOGS.block_run[0];
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);
const cm: React.CSSProperties = { ...mono0, color: C.comment };

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={120} color={C.fire}>
        コメント
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.2)} size={50}>
          読みやすいコード
        </Box>
        <Title d={at(0.45)} size={50}>
          ＋
        </Title>
        <Box d={at(0.5)} hot size={50}>
          ひとことの説明
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.6)} rotate={-3} size={46}>
        コードだけでは伝わらないことも
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        コメントで <span style={{ color: C.fire }}>動き</span> は変わる？
      </Title>
      <Gap h={70} />
      <Title d={at(0.45)} size={84}>
        Rust らしい <span style={{ color: C.gold }}>書き方</span> は？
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
      <Sticker delay={at(0.2)} size={48}>
        第 3 章 Comments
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

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={56}>
        コメント ＝ ソースコードに残すメモ
      </Box>
      <Gap h={70} />
      <Row gap={60}>
        <Col gap={20} center>
          <Title d={at(0.4)} size={44} color={C.dim}>
            コンパイラ
          </Title>
          <Box
            d={at(0.45)}
            size={48}
            style={{ color: C.red, borderColor: C.red }}
          >
            無視する
          </Box>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.65)} size={44} color={C.dim}>
            読む人
          </Title>
          <Box d={at(0.7)} size={48} style={{ borderColor: C.gold }}>
            のために書く
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 1. // で書く ---------- */

const Ch1 = () => (
  <ChapterCard no="1" title="// で書く" sub="// hello, world" />
);

const SimpleCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.SIMPLE}
        highlight={[11]}
        at={at(0.06)}
        fontSize={80}
        width={1100}
      />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={56} style={mono0}>
          //
        </Box>
        <Title d={at(0.34)} size={46}>
          スラッシュ 2 つで始める
        </Title>
      </Row>
    </Center>
  );
};

const ToEol = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const w = Math.min(1, Math.max(0, (f - at(0.5)) / 20));
  return (
    <Center>
      <Sticker delay={at(0.04)} rotate={-2} size={46}>
        Rust でふつうに使う形
      </Sticker>
      <Gap h={60} />
      <div
        style={{
          position: "relative",
          fontFamily: mono,
          fontSize: 64,
          fontWeight: 800,
          background: C.panel,
          border: `3px solid ${C.line}`,
          borderRadius: 20,
          padding: "26px 40px",
          transform: `scale(${pop(f, at(0.15))})`,
        }}
      >
        <span style={{ color: C.comment }}>// ここから行の終わりまで</span>
        <div
          style={{
            position: "absolute",
            left: 40,
            bottom: 12,
            height: 8,
            width: `calc(${w * 100}% - ${w * 80}px)`,
            background: C.gold,
            borderRadius: 4,
          }}
        />
      </div>
      <Gap h={50} />
      <Title d={at(0.55)} size={44}>
        <span style={mono0}>//</span> から{" "}
        <span style={{ color: C.gold }}>その行の終わり</span> までがコメント
      </Title>
    </Center>
  );
};

const MultiCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MULTI}
        highlight={[19, 20, 21]}
        at={at(0.3)}
        fontSize={40}
        width={1700}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.1)} size={42}>
          何行にもわたるとき
        </Box>
        <Arrow d={at(0.25)} />
        <Box d={at(0.3)} hot size={42}>
          どの行にも頭に <span style={mono0}>//</span>
        </Box>
      </Row>
    </Center>
  );
};

const ForgetCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.FORGET}
        highlight={[3]}
        at={at(0.1)}
        fontSize={36}
        width={1700}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.12)} size={42} style={{ borderColor: C.red }}>
          コメントの 2 行目の <span style={mono0}>//</span> を付け忘れたら？
        </Box>
        <Sticker delay={at(0.55)} rotate={-2} size={38}>
          1 か所だけ消して試した
        </Sticker>
      </Row>
    </Center>
  );
};

const ForgetError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={[...FORGET]}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={30}
        width={1700}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          コメントのつもりの英語が、コードとして読まれた
        </Box>
        <Box d={at(0.6)} hot size={40} style={mono0}>
          found `lines`
        </Box>
      </Row>
    </Center>
  );
};

const ForgetLesson = () => {
  const at = useAt();
  const rows: [string, boolean, number][] = [
    ["// 1 行目", true, 0.08],
    ["// 2 行目", true, 0.45],
    ["// 3 行目", true, 0.55],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={50}>
        <span style={mono0}>//</span> が効くのは{" "}
        <span style={{ color: C.gold }}>その 1 行だけ</span>
      </Title>
      <Gap h={50} />
      <Col gap={18}>
        {rows.map(([t, , d]) => (
          <Box key={t} d={at(d)} size={46} style={cm}>
            {t}
          </Box>
        ))}
      </Col>
      <Gap h={40} />
      <Sticker delay={at(0.65)} rotate={-2} size={40}>
        次の行も、また // から
      </Sticker>
    </Center>
  );
};

/* ---------- 2. コードと並べる ---------- */

const Ch2 = () => (
  <ChapterCard no="2" title="コードと並べる" sub="行の終わり / 上の行" />
);

const EolCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.EOL}
        highlight={[2]}
        at={at(0.08)}
        fontSize={50}
        width={1600}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.12)} size={42}>
          コードのある行の <span style={{ color: C.gold }}>終わり</span>{" "}
          にも置ける
        </Box>
        <Sticker delay={at(0.6)} rotate={-2} size={38}>
          今日はついてる
        </Sticker>
      </Row>
    </Center>
  );
};

const EolRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(EOL, [0, 1, 2, 3, 4, 5, 6, 10, 11])}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={30}
        width={1700}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          警告が 1 つ
        </Box>
        <Box d={at(0.45)} hot size={40}>
          <span style={mono0}>lucky_number</span> が使われていない
        </Box>
      </Row>
    </Center>
  );
};

const WarnWhy = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.03)} size={44} color={C.dim}>
        コンパイラに見えているのは
      </Title>
      <Gap h={40} />
      <Row gap={0}>
        <Box
          d={at(0.35)}
          hot
          size={52}
          style={{
            ...mono0,
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
          }}
        >
          let lucky_number = 7;
        </Box>
        <Box
          d={at(0.5)}
          size={52}
          style={{
            ...cm,
            opacity: 0.35,
            textDecoration: "line-through",
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          }}
        >
          // I'm feeling lucky today
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.55)} rotate={-2} size={44}>
        // から後ろは、無いのと同じ
      </Sticker>
    </Center>
  );
};

const AboveCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.ABOVE}
        steps={[
          { lines: [2], at: at(0.3) },
          { lines: [3], at: at(0.7) },
        ]}
        fontSize={50}
        width={1100}
      />
      <Col>
        <Sticker delay={at(0.05)} rotate={-2} size={40}>
          よく見るのはこちら
        </Sticker>
        <Box d={at(0.3)} hot size={40}>
          説明するコードの <span style={{ color: "#111" }}>1 つ上の行</span>
        </Box>
      </Col>
    </Center>
  );
};

const AboveRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(ABOVE, [0, 2, 3, 4, 5, 6])}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={26}
        width={1600}
        title="上の行に置いたとき"
      />
      <Gap h={20} />
      <Terminal
        lines={pick(EOL, [3, 5])}
        at={at(0.25)}
        perLine={at(0.03)}
        fontSize={26}
        width={1600}
        title="行の終わりに置いたとき"
      />
      <Gap h={24} />
      <Row gap={30}>
        <Box d={at(0.3)} size={38}>
          違うのは行の番号だけ（<span style={mono0}>2:9</span> と{" "}
          <span style={mono0}>3:9</span>）
        </Box>
        <Box d={at(0.6)} hot size={38}>
          プログラムは変わらない
        </Box>
      </Row>
    </Center>
  );
};

const Which = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={16}>
        <Row gap={30}>
          <div style={{ width: 230 }}>
            <Title d={at(0.04)} size={38} color={C.dim}>
              行の終わり
            </Title>
          </div>
          <CodePanel
            snippet={K.EOL}
            highlight={[2]}
            at={at(0.06)}
            fontSize={30}
            width={1300}
          />
        </Row>
        <Row gap={30}>
          <div style={{ width: 230 }}>
            <Title d={at(0.1)} size={38} color={C.dim}>
              上の行
            </Title>
          </div>
          <CodePanel
            snippet={K.ABOVE}
            highlight={[2]}
            at={at(0.12)}
            fontSize={30}
            width={1300}
          />
        </Row>
      </Col>
      <Gap h={30} />
      <Sticker delay={at(0.45)} rotate={-2} size={40}>
        本文：上の行に置く形を、よく見かける
      </Sticker>
    </Center>
  );
};

/* ---------- 3. 本当に無視される？ ---------- */

const Ch3 = () => (
  <ChapterCard no="3" title="本当に無視される？" sub='// println!("two");' />
);

const IgnoredCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.IGNORED}
        steps={[
          { lines: [2], at: at(0.1) },
          { lines: [3], at: at(0.3) },
          { lines: [4], at: at(0.6) },
        ]}
        fontSize={44}
        width={1150}
      />
      <Col>
        <Box d={at(0.12)} size={36}>
          2 行目の後ろ：コメント
        </Box>
        <Box d={at(0.32)} size={36}>
          3 行目：まるごとコメント
        </Box>
        <Box d={at(0.62)} hot size={36}>
          4 行目：文字列の中に <span style={mono0}>//</span>
        </Box>
      </Col>
    </Center>
  );
};

const IgnoredRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={[...IGNORED]}
        at={at(0.03)}
        perLine={at(0.04)}
        fontSize={40}
        width={1500}
        hot={OUT}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} hot size={40} style={mono0}>
          one
        </Box>
        <Box d={at(0.25)} hot size={40} style={mono0}>
          // four
        </Box>
        <Arrow d={at(0.5)} />
        <Box
          d={at(0.55)}
          size={40}
          style={{ ...mono0, color: C.dim, textDecoration: "line-through" }}
        >
          two
        </Box>
        <Box
          d={at(0.6)}
          size={40}
          style={{ ...mono0, color: C.dim, textDecoration: "line-through" }}
        >
          three
        </Box>
        <Title d={at(0.65)} size={38}>
          は動かない
        </Title>
      </Row>
    </Center>
  );
};

const CommentOut = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.IGNORED}
        highlight={[3]}
        at={at(0.06)}
        fontSize={36}
        width={1100}
      />
      <Gap h={50} />
      <Title d={at(0.3)} size={44}>
        頭に <span style={mono0}>//</span> を付けて、一時的に止める
      </Title>
      <Gap h={40} />
      <Box d={at(0.7)} hot size={56}>
        コメントアウト
      </Box>
    </Center>
  );
};

const InString = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={56} style={mono0}>
        println!(<span style={{ color: C.str }}>"// four"</span>);
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={42} style={{ borderColor: C.str }}>
          文字列の中の <span style={mono0}>//</span> はコメントではない
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Title d={at(0.55)} size={42}>
          ただの文字として表示
        </Title>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={44} style={mono0}>
          // four
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. ほかのコメント ---------- */

const Ch4 = () => (
  <ChapterCard
    no="4"
    title="ほかのコメント"
    sub="/* … */・ドキュメントコメント"
  />
);

const BlockCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.BLOCK}
        highlight={[2, 3]}
        at={at(0.1)}
        fontSize={50}
        width={1000}
      />
      <Col>
        <Sticker delay={at(0.04)} rotate={-2} size={36}>
          本文には出てこない
        </Sticker>
        <Box d={at(0.15)} size={40}>
          <span style={mono0}>/*</span> と <span style={mono0}>*/</span> で囲む
        </Box>
        <Box d={at(0.6)} hot size={40}>
          2 行にまたがってもコメント
        </Box>
      </Col>
    </Center>
  );
};

const BlockRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={[...BLOCK]}
        at={at(0.03)}
        perLine={at(0.04)}
        fontSize={40}
        width={1500}
        hot={OUT}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={40}>
          <span style={mono0}>block</span> とだけ出る
        </Box>
        <Box d={at(0.5)} hot size={40}>
          本文が Rust らしいとするのは <span style={mono0}>//</span>
        </Box>
      </Row>
    </Center>
  );
};

const DocComment = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={60}>
        ドキュメントコメント
      </Box>
      <Gap h={40} />
      <Title d={at(0.15)} size={42} color={C.dim}>
        もう 1 つの種類のコメント
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={42}>
          第 14 章「クレートを crates.io に公開する」
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["//", "行の終わりまで", 0.04],
    ["// …\n// …", "どの行にも //", 0.35],
    ["上の行", "に置くことが多い", 0.7],
  ];
  return (
    <Center>
      <Row gap={50}>
        {parts.map(([c, k, d]) => (
          <Col key={c} gap={20} center>
            <Box
              d={at(d)}
              hot
              size={48}
              style={{ ...mono0, whiteSpace: "pre", textAlign: "center" }}
            >
              {c}
            </Box>
            <Title d={at(d + 0.04)} size={38}>
              {k}
            </Title>
          </Col>
        ))}
      </Row>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52} style={cm}>
          // コメント
        </Box>
        <Arrow d={at(0.1)} />
        <Title d={at(0.14)} size={52}>
          コンパイラは <span style={{ color: C.red }}>無視</span>
        </Title>
      </Row>
      <Gap h={50} />
      <Title d={at(0.35)} size={60} color={C.gold}>
        プログラムの動きは変わらない
      </Title>
      <Gap h={50} />
      <Sticker delay={at(0.7)} rotate={-2} size={46}>
        読む人のためのメモ
      </Sticker>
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
        The Rust Programming Language 第 3 章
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
        次回：第 3 章 制御フロー
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  what: What,
  ch1: Ch1,
  simpleCode: SimpleCode,
  toEol: ToEol,
  multiCode: MultiCode,
  forgetCode: ForgetCode,
  forgetError: ForgetError,
  forgetLesson: ForgetLesson,
  ch2: Ch2,
  eolCode: EolCode,
  eolRun: EolRun,
  warnWhy: WarnWhy,
  aboveCode: AboveCode,
  aboveRun: AboveRun,
  which: Which,
  ch3: Ch3,
  ignoredCode: IgnoredCode,
  ignoredRun: IgnoredRun,
  commentOut: CommentOut,
  inString: InString,
  ch4: Ch4,
  blockCode: BlockCode,
  blockRun: BlockRun,
  docComment: DocComment,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
