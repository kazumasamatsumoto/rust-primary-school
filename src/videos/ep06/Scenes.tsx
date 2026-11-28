import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { enter, pop } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import * as K from './code';
import { LOGS } from './logs';

const Center: React.FC<{ children: React.ReactNode; row?: boolean }> = ({ children, row }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: row ? 'row' : 'column', gap: row ? 40 : 0, padding: '60px 80px 200px', ...enter(f) }}>
      {children}
    </AbsoluteFill>
  );
};
const Gap: React.FC<{ h?: number }> = ({ h = 30 }) => <div style={{ height: h }} />;
const mono0: React.CSSProperties = { fontFamily: mono, fontVariantLigatures: 'none', fontWeight: 800 };
const Box: React.FC<{ children: React.ReactNode; d: number; hot?: boolean; size?: number; style?: React.CSSProperties }> = ({ children, d, hot, size = 44, style }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size, color: hot ? '#111' : C.text, background: hot ? C.gold : C.panel, border: `3px solid ${hot ? C.gold : C.line}`, borderRadius: 20, padding: '22px 34px', whiteSpace: 'nowrap', transform: `scale(${pop(f, d)})`, ...style }}>
      {children}
    </div>
  );
};
const Arrow: React.FC<{ d: number; down?: boolean }> = ({ d, down }) => {
  const f = useCurrentFrame();
  return <div style={{ fontSize: 60, color: C.fire, opacity: pop(f, d) }}>{down ? '↓' : '→'}</div>;
};
const Title: React.FC<{ children: React.ReactNode; d?: number; size?: number; color?: string }> = ({ children, d = 0, size = 96, color = C.text }) => {
  const f = useCurrentFrame();
  return <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size, color, textAlign: 'center', lineHeight: 1.2, transform: `scale(${pop(f, d)})` }}>{children}</div>;
};
const Col: React.FC<{ children: React.ReactNode; gap?: number; center?: boolean }> = ({ children, gap = 30, center }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, alignItems: center ? 'center' : 'flex-start' }}>{children}</div>
);
const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 30 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

/** プログラムの出力を金色に */
const OUT = /^(The value of|The measurement|Hello, world!|Another function\.)/;
const HELLO = LOGS.hello_run[0];
const PARAM = LOGS.param_run[0];
const MULTI = LOGS.multi_run[0];
const LETLET = LOGS.let_let_build[0];
const BLOCK = LOGS.block_run[0];
const FIVE = LOGS.five_run[0];
const PLUS = LOGS.plus_one_run[0];
const SEMI = LOGS.semicolon_build[0];

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={120} color={C.fire}>
        関数
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.25)} size={60} style={{ ...mono0, color: C.kw }}>
          fn
        </Box>
        <Box d={at(0.55)} hot size={60} style={mono0}>
          main()
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.65)} rotate={-3} size={50}>
        main も関数の 1 つ
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        どうやって <span style={{ color: C.fire }}>値を返す</span>？
      </Title>
      <Gap h={70} />
      <Title d={at(0.45)} size={84}>
        セミコロン <span style={{ ...mono0, color: C.gold }}>;</span> 1 つで何が変わる？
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
        第 3 章 Functions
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

const SnakeCase = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={52}>
        スネークケース
      </Box>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={64} style={mono0}>
          another_function
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Sticker delay={at(0.5)} rotate={-2} size={40}>
          すべて小文字
        </Sticker>
        <Sticker delay={at(0.65)} rotate={2} size={40} color={C.fire}>
          単語の間は _
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 1. 作って呼ぶ ---------- */

const Ch1 = () => <ChapterCard no="1" title="関数を作って呼ぶ" sub="fn another_function() { … }" />;

const HelloCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.HELLO}
        steps={[
          { lines: [7, 8, 9], at: at(0.05) },
          { lines: [4], at: at(0.6) },
        ]}
        fontSize={44}
        width={1050}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          <span style={{ ...mono0, color: C.kw }}>fn</span> 名前<span style={mono0}>()</span> で定義
        </Box>
        <Box d={at(0.3)} size={38}>
          <span style={mono0}>{'{ }'}</span> の中 ＝ 本体
        </Box>
        <Box d={at(0.62)} hot size={38}>
          呼ぶ ＝ 名前<span style={mono0}>()</span>
        </Box>
      </Col>
    </Center>
  );
};

const Order = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.HELLO}
        steps={[
          { lines: [1, 2, 3, 4, 5], at: at(0.05) },
          { lines: [7, 8, 9], at: at(0.2) },
        ]}
        fontSize={44}
        width={1000}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          <span style={mono0}>main</span> が先
        </Box>
        <Box d={at(0.22)} size={38}>
          <span style={mono0}>another_function</span> が後
        </Box>
        <Sticker delay={at(0.45)} rotate={-2} size={38}>
          前でも後ろでもいい
        </Sticker>
        <Box d={at(0.65)} hot size={34}>
          呼ぶ側から見えればいい
        </Box>
      </Col>
    </Center>
  );
};

const HelloRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...HELLO]} at={at(0.05)} perLine={at(0.06)} fontSize={36} width={1500} hot={OUT} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} size={40}>
          <span style={mono0}>main</span> の中を上から順に
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={36} style={mono0}>
          Hello, world!
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={36} style={mono0}>
          Another function.
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. パラメータ ---------- */

const Ch2 = () => <ChapterCard no="2" title="パラメータ" sub="fn another_function(x: i32)" />;

const ParamCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.PARAM} highlight={[5]} at={at(0.06)} fontSize={44} width={1100} />
      <Col>
        <Box d={at(0.1)} hot size={44} style={mono0}>
          x: i32
        </Box>
        <Box d={at(0.4)} size={38}>
          パラメータ ＝ 関数が受け取る変数
        </Box>
      </Col>
    </Center>
  );
};

const ParamRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.PARAM}
          steps={[
            { lines: [2], at: at(0.04) },
            { lines: [6], at: at(0.2) },
          ]}
          fontSize={34}
          width={900}
        />
        <Col>
          <Box d={at(0.06)} size={36}>
            <span style={mono0}>5</span> を渡す
          </Box>
          <Box d={at(0.22)} size={36}>
            <span style={mono0}>{'{x}'}</span> の所に 5
          </Box>
          <Box d={at(0.6)} hot size={36}>
            渡す値 ＝ 引数（argument）
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      <Terminal lines={[0, 3, 4].map((i) => PARAM[i])} at={at(0.25)} perLine={at(0.04)} fontSize={30} width={1300} hot={OUT} />
    </Center>
  );
};

const ArgWord = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={16} center>
          <Title d={at(0.05)} size={36} color={C.dim}>
            定義の側
          </Title>
          <Box d={at(0.08)} size={46}>
            パラメータ <span style={{ ...mono0, color: C.dim }}>x</span>
          </Box>
        </Col>
        <Col gap={16} center>
          <Title d={at(0.15)} size={36} color={C.dim}>
            呼ぶ側
          </Title>
          <Box d={at(0.18)} size={46}>
            引数 <span style={{ ...mono0, color: C.dim }}>5</span>
          </Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.5)} rotate={-2} size={46}>
        ふだんは、ほぼ同じ意味で使う
      </Sticker>
    </Center>
  );
};

const MustType = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        パラメータの型は <span style={{ color: C.red }}>必ず</span> 書く
      </Box>
      <Gap h={30} />
      <Title d={at(0.2)} size={40} color={C.dim}>
        わざと、そう決めてある
      </Title>
      <Gap h={30} />
      <Arrow d={at(0.4)} down />
      <Gap h={20} />
      <Row gap={30}>
        <Box d={at(0.45)} size={38}>
          ほかの所では型をほとんど書かずに済む
        </Box>
        <Box d={at(0.7)} size={38}>
          エラーが分かりやすい
        </Box>
      </Row>
    </Center>
  );
};

const MultiCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.MULTI} highlight={[5]} at={at(0.06)} fontSize={40} width={1600} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} size={38}>
          カンマ <span style={mono0}>,</span> で区切る
        </Box>
        <Box d={at(0.4)} size={38}>
          <span style={mono0}>value: i32</span>
        </Box>
        <Box d={at(0.6)} size={38}>
          <span style={mono0}>unit_label: char</span>
        </Box>
      </Row>
    </Center>
  );
};

const MultiRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...MULTI]} at={at(0.3)} perLine={at(0.06)} fontSize={34} width={1500} hot={OUT} />
      <Gap h={60} />
      <Row gap={20}>
        <Box d={at(0.15)} size={48} style={mono0}>
          5
        </Box>
        <Title d={at(0.15)} size={48}>
          ＋
        </Title>
        <Box d={at(0.2)} size={48} style={{ ...mono0, color: C.str }}>
          'h'
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={48} style={mono0}>
          5h
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. 文と式 ---------- */

const Ch3 = () => <ChapterCard no="3" title="文と式" sub="statement / expression" />;

const StmtVsExpr = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.03)} size={42} color={C.dim}>
        関数の本体 ＝ 文の並び ＋ 最後の式
      </Title>
      <Gap h={60} />
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.35)} size={56} style={{ borderColor: C.fire }}>
            文
          </Box>
          <Title d={at(0.4)} size={38}>
            何かをする
          </Title>
          <Title d={at(0.45)} size={38} color={C.red}>
            値を返さない
          </Title>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.65)} hot size={56}>
            式
          </Box>
          <Title d={at(0.7)} size={38}>
            計算される
          </Title>
          <Title d={at(0.75)} size={38} color={C.gold}>
            値になる
          </Title>
        </Col>
      </Row>
    </Center>
  );
};

const LetStmt = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LET_STMT} highlight={[2]} at={at(0.06)} fontSize={56} width={1100} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} size={40}>
          <span style={mono0}>let y = 6;</span> ＝ 文
        </Box>
        <Box d={at(0.5)} size={40}>
          <span style={mono0}>fn main() {'{ … }'}</span> も文
        </Box>
      </Row>
    </Center>
  );
};

const LetLet = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel snippet={K.LET_LET} highlight={[2]} at={at(0.04)} fontSize={36} width={900} />
        <Sticker delay={at(0.6)} rotate={-2} size={36} color={C.fire}>
          式が来るはずが、let 文が来た
        </Sticker>
      </Row>
      <Gap h={30} />
      <Terminal lines={LETLET.slice(0, 7)} at={at(0.25)} perLine={at(0.03)} fontSize={30} width={1500} />
    </Center>
  );
};

const NoChain = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Title d={at(0.04)} size={40} color={C.dim}>
          C・Ruby
        </Title>
        <Box d={at(0.08)} size={52} style={mono0}>
          x = y = 6
        </Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} size={40}>
          両方 6
        </Box>
      </Row>
      <Gap h={70} />
      <Row gap={40}>
        <Title d={at(0.6)} size={40} color={C.dim}>
          Rust
        </Title>
        <Box d={at(0.65)} size={52} style={{ color: C.red, borderColor: C.red }}>
          できない
        </Box>
        <Sticker delay={at(0.75)} rotate={-2} size={36}>
          let は値を返さない
        </Sticker>
      </Row>
    </Center>
  );
};

const Exprs = () => {
  const at = useAt();
  const items: [string, string, number][] = [
    ['5 + 6', '11', 0.04],
    ['let y = 6; の 6', '6', 0.3],
    ['another_function()', '関数の呼び出し', 0.55],
    ['println!(…)', 'マクロの呼び出し', 0.68],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        どれも式（値になる）
      </Title>
      <Gap h={40} />
      <div style={{ display: 'grid', gridTemplateColumns: 'auto auto auto', columnGap: 30, rowGap: 18, alignItems: 'center' }}>
        {items.flatMap(([e, v, d]) => [
          <Box key={e} d={at(d)} size={38} style={mono0}>
            {e}
          </Box>,
          <Arrow key={`a-${e}`} d={at(d + 0.03)} />,
          <Title key={`v-${e}`} d={at(d + 0.05)} size={40} color={C.gold}>
            {v}
          </Title>,
        ])}
      </div>
    </Center>
  );
};

const BlockCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.BLOCK}
        steps={[
          { lines: [2, 3, 4, 5], at: at(0.05) },
          { lines: [4], at: at(0.45) },
        ]}
        fontSize={44}
        width={1050}
      />
      <Col>
        <Box d={at(0.08)} hot size={38}>
          <span style={mono0}>{'{ … }'}</span> のブロックも式
        </Box>
        <Box d={at(0.48)} size={38}>
          <span style={mono0}>x + 1</span> にセミコロンがない
        </Box>
      </Col>
    </Center>
  );
};

const BlockRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...BLOCK]} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} hot={OUT} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} size={40}>
          ブロック → <span style={mono0}>4</span> → <span style={mono0}>y</span>
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.5)} size={40} style={mono0}>
          x + 1;
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={40} style={{ borderColor: C.red }}>
          文になる ＝ 値を返さない
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 値を返す ---------- */

const Ch4 = () => <ChapterCard no="4" title="値を返す関数" sub="fn five() -> i32" />;

const ArrowScene = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={60} style={mono0}>
        fn five() <span style={{ color: C.fire }}>-&gt;</span> <span style={{ color: C.gold }}>i32</span>
      </Box>
      <Gap h={30} />
      <Title d={at(0.12)} size={38} color={C.dim}>
        返す値に名前は付けない、型だけ書く
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={40}>
          返る値 ＝ 最後の式の値
        </Box>
        <Box d={at(0.7)} size={36}>
          <span style={{ ...mono0, color: C.kw }}>return</span> で途中で返すこともできる
        </Box>
      </Row>
    </Center>
  );
};

const FiveCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FIVE}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [1], at: at(0.6) },
        ]}
        fontSize={48}
        width={1000}
      />
      <Col>
        <Box d={at(0.08)} size={40}>
          本体は <span style={mono0}>5</span> だけ
        </Box>
        <Box d={at(0.2)} size={40}>
          セミコロンもない
        </Box>
        <Sticker delay={at(0.4)} rotate={-2} size={38}>
          それでも立派な関数
        </Sticker>
        <Box d={at(0.62)} hot size={40} style={mono0}>
          -&gt; i32
        </Box>
      </Col>
    </Center>
  );
};

const FiveRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={46} style={mono0}>
          let x = five();
        </Box>
        <Title d={at(0.12)} size={48}>
          ＝
        </Title>
        <CodePanel snippet={K.SAME} highlight={[216]} at={at(0.15)} fontSize={46} width={600} />
      </Row>
      <Gap h={50} />
      <Terminal lines={[...FIVE]} at={at(0.45)} perLine={at(0.05)} fontSize={34} width={1500} hot={OUT} />
    </Center>
  );
};

const PlusOne = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.PLUS_ONE}
          steps={[
            { lines: [7, 8], at: at(0.05) },
            { lines: [2], at: at(0.5) },
          ]}
          fontSize={34}
          width={900}
        />
        <Col>
          <Box d={at(0.1)} size={38}>
            <span style={mono0}>x + 1</span> を返す
          </Box>
          <Box d={at(0.55)} hot size={38}>
            <span style={mono0}>plus_one(5)</span> → 6
          </Box>
          <Terminal lines={[0, 4].map((i) => PLUS[i])} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={620} hot={OUT} />
        </Col>
      </Row>
    </Center>
  );
};

const SemiCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.SEMI} highlight={[8]} at={at(0.1)} fontSize={48} width={1050} />
      <Col>
        <Box d={at(0.12)} size={44} style={mono0}>
          x + 1<span style={{ color: C.red }}>;</span>
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} size={40} style={{ borderColor: C.red }}>
          式 → 文
        </Box>
      </Col>
    </Center>
  );
};

const SemiError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={SEMI.slice(0, 11)} at={at(0.03)} perLine={at(0.025)} fontSize={26} width={1500} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.25)} size={36}>
          <span style={mono0}>i32</span> のはずが <span style={mono0}>()</span>（ユニット）
        </Box>
        <Sticker delay={at(0.65)} rotate={-2} size={38}>
          このセミコロンを消して
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ['fn', '作る', 0.04],
    ['x: i32', 'パラメータには型', 0.3],
    ['-> i32', '返す型', 0.6],
  ];
  return (
    <Center>
      <Row gap={50}>
        {parts.map(([c, k, d]) => (
          <Col key={c} gap={20} center>
            <Box d={at(d)} hot size={52} style={mono0}>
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
        <Box d={at(0.04)} hot size={52} style={mono0}>
          x + 1
        </Box>
        <Arrow d={at(0.1)} />
        <Title d={at(0.14)} size={52}>
          最後の式の値を返す
        </Title>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.5)} size={52} style={{ ...mono0, borderColor: C.red }}>
          x + 1<span style={{ color: C.red }}>;</span>
        </Box>
        <Arrow d={at(0.56)} />
        <Title d={at(0.6)} size={52} color={C.red}>
          文になり、何も返さない
        </Title>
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
        The Rust Programming Language 第 3 章
      </Title>
      <Gap h={20} />
      <div style={{ fontFamily: mono, fontSize: 36, color: C.fn, opacity: pop(useCurrentFrame(), at(0.1)) }}>doc.rust-lang.org/book</div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：第 3 章 コメント
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  snakeCase: SnakeCase,
  ch1: Ch1,
  helloCode: HelloCode,
  order: Order,
  helloRun: HelloRun,
  ch2: Ch2,
  paramCode: ParamCode,
  paramRun: ParamRun,
  argWord: ArgWord,
  mustType: MustType,
  multiCode: MultiCode,
  multiRun: MultiRun,
  ch3: Ch3,
  stmtVsExpr: StmtVsExpr,
  letStmt: LetStmt,
  letLet: LetLet,
  noChain: NoChain,
  exprs: Exprs,
  blockCode: BlockCode,
  blockRun: BlockRun,
  ch4: Ch4,
  arrow: ArrowScene,
  fiveCode: FiveCode,
  fiveRun: FiveRun,
  plusOne: PlusOne,
  semiCode: SemiCode,
  semiError: SemiError,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
