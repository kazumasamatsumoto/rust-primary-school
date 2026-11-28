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

/** プログラムの出力を金色に、パニックを赤に */
const OUT = /^(The value of|15 91\.2|Please enter|10$|2$)/;
const PANIC = /^(thread 'main'|index out of bounds)/;
const NTA = LOGS.no_type_annotations[0];
const NR = LOGS.numeric_run[0];
const TR = LOGS.tuples_run[0];
const BAD = LOGS.invalid_index_run[0];
const GOOD = LOGS.invalid_index_run[1];

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  const kinds: [string, string, number][] = [
    ['42', '数', 0.25],
    ["'z'", '文字', 0.4],
    ['(500, 6.4, 1)', 'まとまり', 0.55],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={110} color={C.fire}>
        データ型
      </Title>
      <Gap h={70} />
      <Row gap={40}>
        {kinds.map(([v, k, d]) => (
          <Col key={k} gap={16} center>
            <Box d={at(d)} size={52} style={mono0}>
              {v}
            </Box>
            <Title d={at(d + 0.04)} size={40} color={C.dim}>
              {k}
            </Title>
          </Col>
        ))}
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.7)} rotate={-3} size={52}>
        どの値にも型がある
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        どんな <span style={{ color: C.fire }}>型</span> がある？
      </Title>
      <Gap h={70} />
      <Title d={at(0.45)} size={84}>
        なぜ型を <span style={{ color: C.gold }}>はっきりさせる</span>？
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
        第 3 章 Data Types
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

const StaticCode = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={48}>
        静的型付け ＝ コンパイルのときに<span style={{ color: C.gold }}>すべての型</span>が分かる
      </Box>
      <Gap h={60} />
      <CodePanel snippet={K.PARSE} highlight={[16]} at={at(0.3)} fontSize={46} width={1600} />
      <Gap h={40} />
      <Sticker delay={at(0.6)} rotate={-2} size={42}>
        たいていは値から推測してくれる
      </Sticker>
    </Center>
  );
};

const StaticError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...NTA.slice(0, 7), ...NTA.slice(17, 21)]} at={at(0.03)} perLine={at(0.03)} fontSize={28} width={1500} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.2)} size={38}>
          <span style={mono0}>parse</span> はいろいろな数の型になれる
        </Box>
        <Sticker delay={at(0.55)} rotate={-2} size={42} color={C.fire}>
          型を書いて
        </Sticker>
      </Row>
    </Center>
  );
};

const TwoKinds = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={24} center>
        <Box d={at(0.05)} hot size={56}>
          スカラー型
        </Box>
        <Title d={at(0.1)} size={36} color={C.dim}>
          1 つの値
        </Title>
        <Title d={at(0.18)} size={34}>
          整数・小数・bool・char
        </Title>
      </Col>
      <Col gap={24} center>
        <Box d={at(0.5)} size={56} style={{ borderColor: C.fire }}>
          複合型
        </Box>
        <Title d={at(0.55)} size={36} color={C.dim}>
          いくつかの値をまとめる
        </Title>
        <Title d={at(0.62)} size={34}>
          タプル・配列
        </Title>
      </Col>
    </Center>
  );
};

/* ---------- 1. 整数 ---------- */

const Ch1 = () => <ChapterCard no="1" title="整数" sub="i8 … i128 / u8 … u128 / isize / usize" />;

const IntTable = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const rows: [string, string, string][] = [
    ['8-bit', 'i8', 'u8'],
    ['16-bit', 'i16', 'u16'],
    ['32-bit', 'i32', 'u32'],
    ['64-bit', 'i64', 'u64'],
    ['128-bit', 'i128', 'u128'],
    ['arch', 'isize', 'usize'],
  ];
  const cell: React.CSSProperties = { ...mono0, fontSize: 38, padding: '8px 36px', textAlign: 'center' };
  return (
    <Center row>
      <div style={{ background: C.panel, border: `2px solid ${C.line}`, borderRadius: 22, padding: '20px 20px', opacity: pop(f, at(0.02)) }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'auto auto auto', rowGap: 6 }}>
          <div style={{ ...cell, fontFamily: sans, color: C.dim, fontSize: 32 }}>長さ</div>
          <div style={{ ...cell, fontFamily: sans, color: C.fire, fontSize: 32, opacity: pop(f, at(0.2)) }}>符号あり</div>
          <div style={{ ...cell, fontFamily: sans, color: C.gold, fontSize: 32, opacity: pop(f, at(0.35)) }}>符号なし</div>
          {rows.flatMap(([n, i, u], k) => [
            <div key={n} style={{ ...cell, color: C.dim, opacity: pop(f, at(0.05 + k * 0.03)) }}>{n}</div>,
            <div key={i} style={{ ...cell, color: C.fire, opacity: pop(f, at(0.2)) }}>{i}</div>,
            <div key={u} style={{ ...cell, color: C.gold, opacity: pop(f, at(0.35)) }}>{u}</div>,
          ])}
        </div>
      </div>
      <Col gap={26}>
        <Box d={at(0.2)} size={38}>
          <span style={{ ...mono0, color: C.fire }}>i</span> ＝ 符号あり（マイナスもある）
        </Box>
        <Box d={at(0.35)} size={38}>
          <span style={{ ...mono0, color: C.gold }}>u</span> ＝ 符号なし（0 以上だけ）
        </Box>
        <Sticker delay={at(0.65)} rotate={-2} size={38}>
          数字 ＝ 使うビットの数
        </Sticker>
      </Col>
    </Center>
  );
};

const IntRange = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={48} style={{ ...mono0, color: C.fire }}>
          i8
        </Box>
        <Box d={at(0.1)} size={48} style={mono0}>
          −128 〜 127
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.25)} size={48} style={{ ...mono0, color: C.gold }}>
          u8
        </Box>
        <Box d={at(0.3)} size={48} style={mono0}>
          0 〜 255
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.55)} hot size={40}>
          <span style={mono0}>isize</span> ・ <span style={mono0}>usize</span>
        </Box>
        <Arrow d={at(0.62)} />
        <Title d={at(0.66)} size={40}>
          64 ビットの機械なら 64、32 なら 32
        </Title>
      </Row>
    </Center>
  );
};

const IntLiterals = () => {
  const at = useAt();
  const lits: [string, string, number][] = [
    ['98_222', '10 進数', 0.04],
    ['0xff', '16 進数', 0.25],
    ['0o77', '8 進数', 0.33],
    ['0b1111_0000', '2 進数', 0.41],
    ["b'A'", 'バイト（u8 だけ）', 0.49],
  ];
  return (
    <Center>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', columnGap: 40, rowGap: 10, alignItems: 'center' }}>
        {lits.flatMap(([v, k, d]) => [
          <Box key={v} d={at(d)} size={34} style={{ ...mono0, color: C.num, textAlign: 'center' }}>
            {v}
          </Box>,
          <Title key={k} d={at(d + 0.02)} size={34} color={C.dim}>
            {k}
          </Title>,
        ])}
      </div>
      <Gap h={30} />
      <Row gap={30}>
        <Title d={at(0.7)} size={44}>
          迷ったら
        </Title>
        <Box d={at(0.74)} hot size={44} style={mono0}>
          i32
        </Box>
        <Title d={at(0.78)} size={36} color={C.dim}>
          （既定）
        </Title>
      </Row>
    </Center>
  );
};

const Overflow = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52} style={mono0}>
          u8 の最大 255
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.18)} size={52} style={{ ...mono0, color: C.red, borderColor: C.red }}>
          256 ？
        </Box>
        <Sticker delay={at(0.3)} rotate={-3} size={44} color={C.fire}>
          オーバーフロー
        </Sticker>
      </Row>
      <Gap h={70} />
      <Row gap={50}>
        <Col gap={20} center>
          <Title d={at(0.45)} size={38} color={C.dim}>
            デバッグ（ふつうの cargo run）
          </Title>
          <Box d={at(0.5)} size={46} style={{ borderColor: C.red, color: C.red }}>
            パニックで止まる
          </Box>
        </Col>
        <Col gap={20} center>
          <Title d={at(0.7)} size={38} color={C.dim}>
            <span style={mono0}>--release</span>
          </Title>
          <Box d={at(0.75)} size={46}>
            256 → <span style={mono0}>0</span>、257 → <span style={mono0}>1</span>
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const OverflowMethods = () => {
  const at = useAt();
  const fams: [string, string, number][] = [
    ['wrapping_*', '回って戻る', 0.25],
    ['checked_*', 'あふれたら None', 0.35],
    ['overflowing_*', '値と、あふれたかの bool', 0.45],
    ['saturating_*', '最大・最小で止まる', 0.55],
  ];
  return (
    <Center>
      <Box d={at(0.03)} size={44} style={{ borderColor: C.red }}>
        戻ることに頼る ＝ <span style={{ color: C.red }}>誤り</span>
      </Box>
      <Gap h={50} />
      <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', columnGap: 40, rowGap: 18, alignItems: 'center' }}>
        {fams.flatMap(([m, k, d]) => [
          <Box key={m} d={at(d)} hot size={38} style={mono0}>
            {m}
          </Box>,
          <Title key={k} d={at(d + 0.02)} size={36}>
            {k}
          </Title>,
        ])}
      </div>
    </Center>
  );
};

/* ---------- 2. 小数・bool・char ---------- */

const Ch2 = () => <ChapterCard no="2" title="小数・bool・文字" sub="f64 / f32 / bool / char" />;

const FloatCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FLOAT}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [4], at: at(0.3) },
        ]}
        fontSize={48}
        width={1000}
      />
      <Col>
        <Box d={at(0.1)} hot size={40}>
          既定は <span style={mono0}>f64</span>
        </Box>
        <Box d={at(0.5)} size={36}>
          速さはほぼ同じ、より細かい
        </Box>
      </Col>
    </Center>
  );
};

const NumRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel snippet={K.NUM_RUN} highlight={[6]} at={at(0.55)} fontSize={26} width={1100} />
        <Col>
          <Box d={at(0.6)} hot size={40}>
            <span style={mono0}>-5 / 3</span> → <span style={mono0}>-1</span>
          </Box>
          <Sticker delay={at(0.72)} rotate={-2} size={36}>
            整数の割り算は切り捨て
          </Sticker>
        </Col>
      </Row>
      <Gap h={20} />
      <Terminal lines={[...NR]} at={at(0.25)} perLine={at(0.04)} fontSize={28} width={1500} hot={OUT} />
    </Center>
  );
};

const BoolCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.BOOL} highlight={[2, 4]} at={at(0.06)} fontSize={44} width={1150} />
      <Col>
        <Box d={at(0.12)} hot size={40}>
          <span style={mono0}>true</span> か <span style={mono0}>false</span>
        </Box>
        <Box d={at(0.4)} size={38}>
          大きさは 1 バイト
        </Box>
        <Sticker delay={at(0.65)} rotate={-2} size={38}>
          主に if の条件で使う
        </Sticker>
      </Col>
    </Center>
  );
};

const CharCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CHAR} highlight={[2, 3, 4]} at={at(0.06)} fontSize={36} width={1200} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.15)} size={32}>
          <span style={{ ...mono0, color: C.str }}>'z'</span> ＝ char
        </Box>
        <Box d={at(0.25)} size={32}>
          <span style={{ ...mono0, color: C.str }}>"z"</span> ＝ 文字列
        </Box>
        <Box d={at(0.55)} hot size={32}>
          4 バイト（Unicode）
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Sticker delay={at(0.7)} rotate={-2} size={36}>
          日本語も絵文字も 1 つの char
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. タプル ---------- */

const Ch3 = () => <ChapterCard no="3" title="タプル" sub="(500, 6.4, 1)" />;

const TupleCode = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ['500', 'i32', 0.3],
    ['6.4', 'f64', 0.38],
    ['1', 'u8', 0.46],
  ];
  return (
    <Center>
      <CodePanel snippet={K.TUPLE} highlight={[2]} at={at(0.06)} fontSize={48} width={1300} />
      <Gap h={50} />
      <Row gap={30}>
        {parts.map(([v, t, d]) => (
          <Col key={v} gap={12} center>
            <Box d={at(d)} size={44} style={mono0}>
              {v}
            </Box>
            <Title d={at(d + 0.03)} size={34} color={C.fire}>
              <span style={mono0}>{t}</span>
            </Title>
          </Col>
        ))}
        <Sticker delay={at(0.65)} rotate={-2} size={40}>
          長さは決まっている
        </Sticker>
      </Row>
    </Center>
  );
};

const Destructure = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel snippet={K.DESTR} highlight={[4]} at={at(0.05)} fontSize={28} width={900} />
        <Col>
          <Box d={at(0.15)} hot size={38}>
            1 つを 3 つに分ける ＝ 分解
          </Box>
          <Sticker delay={at(0.8)} rotate={-2} size={30} color={C.fire}>
            警告：x と z を使っていない（動く）
          </Sticker>
        </Col>
      </Row>
      <Gap h={20} />
      <Terminal lines={[0, 1, 2, 9, 15, 16, 17].map((i) => TR[i])} at={at(0.45)} perLine={at(0.03)} fontSize={24} width={1500} hot={OUT} />
    </Center>
  );
};

const TupleIndex = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.TINDEX}
        steps={[
          { lines: [4], at: at(0.06) },
          { lines: [6], at: at(0.15) },
          { lines: [8], at: at(0.24) },
        ]}
        fontSize={36}
        width={1050}
      />
      <Col>
        <Box d={at(0.08)} size={38}>
          <span style={mono0}>x.0</span> → 500
        </Box>
        <Box d={at(0.17)} size={38}>
          <span style={mono0}>x.1</span> → 6.4
        </Box>
        <Box d={at(0.26)} size={38}>
          <span style={mono0}>x.2</span> → 1
        </Box>
        <Box d={at(0.55)} hot size={38}>
          <span style={mono0}>()</span> ＝ ユニット（空の値）
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 4. 配列 ---------- */

const Ch4 = () => <ChapterCard no="4" title="配列" sub="[1, 2, 3, 4, 5]" />;

const ArrayCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ARRAY} highlight={[2]} at={at(0.06)} fontSize={52} width={1200} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.35)} size={40}>
          タプル：違う型を混ぜられる
        </Box>
        <Box d={at(0.45)} hot size={40}>
          配列：すべて同じ型
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.7)} rotate={-2} size={40}>
        長さも決まっている
      </Sticker>
    </Center>
  );
};

const ArrayVsVec = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={42}>
          数が変わる → <span style={{ color: C.gold }}>ベクタ</span>（伸び縮みする）
        </Box>
        <Sticker delay={at(0.3)} rotate={-2} size={38}>
          迷ったらベクタ
        </Sticker>
      </Row>
      <Gap h={50} />
      <CodePanel snippet={K.MONTHS} highlight={[289, 290]} at={at(0.55)} fontSize={34} width={1700} />
      <Gap h={30} />
      <Box d={at(0.6)} hot size={40}>
        12 個と決まっている → 配列
      </Box>
    </Center>
  );
};

const ArrayType = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ATYPE} highlight={[297]} at={at(0.06)} fontSize={42} width={1300} />
      <Gap h={20} />
      <Row gap={20}>
        <Box d={at(0.15)} size={32}>
          <span style={mono0}>i32</span> ＝ 要素の型
        </Box>
        <Box d={at(0.22)} size={32}>
          <span style={mono0}>;</span>
        </Box>
        <Box d={at(0.29)} size={32}>
          <span style={mono0}>5</span> ＝ 個数
        </Box>
      </Row>
      <Gap h={36} />
      <CodePanel snippet={K.AREPEAT} highlight={[308]} at={at(0.55)} fontSize={42} width={1300} />
      <Gap h={20} />
      <Box d={at(0.65)} hot size={34}>
        <span style={mono0}>[3, 3, 3, 3, 3]</span> と同じ
      </Box>
    </Center>
  );
};

const ArrayIndex = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.AINDEX}
        steps={[
          { lines: [4], at: at(0.06) },
          { lines: [5], at: at(0.5) },
        ]}
        fontSize={44}
        width={1100}
      />
      <Col>
        <Box d={at(0.5)} size={40}>
          <span style={mono0}>first</span> ＝ 1
        </Box>
        <Box d={at(0.65)} size={40}>
          <span style={mono0}>second</span> ＝ 2
        </Box>
        <Sticker delay={at(0.1)} rotate={-2} size={38}>
          番号は 0 から
        </Sticker>
      </Col>
    </Center>
  );
};

const InvalidCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.INVALID}
        steps={[
          { lines: [4], at: at(0.05) },
          { lines: [14, 15, 16, 17], at: at(0.35) },
          { lines: [19], at: at(0.6) },
        ]}
        fontSize={32}
        width={1100}
        maxLines={14}
      />
      <Col>
        <Box d={at(0.05)} size={38}>
          長さ 5 の配列
        </Box>
        <Box d={at(0.38)} size={38}>
          番号を入力で受け取る
        </Box>
        <Box d={at(0.62)} hot size={38}>
          <span style={mono0}>a[index]</span> を読む
        </Box>
      </Col>
    </Center>
  );
};

const InvalidRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...[0, 3, 4, 5].map((i) => GOOD[i]), ...[0, 4, 5, 6, 7].map((i) => BAD[i])]} at={at(0.03)} perLine={at(0.035)} fontSize={30} width={1500} hot={OUT} bad={PANIC} />
      <Gap h={30} />
      <Row gap={30}>
        <Sticker delay={at(0.2)} rotate={-2} size={38}>
          2 → 3
        </Sticker>
        <Sticker delay={at(0.45)} rotate={2} size={38} color={C.red}>
          10 → パニック
        </Sticker>
        <Box d={at(0.7)} size={32}>
          最後の <span style={mono0}>println!</span> は動かない
        </Box>
      </Row>
    </Center>
  );
};

const Safety = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={46}>
        動いているときに「番号 ＜ 長さ」を確かめる
      </Box>
      <Gap h={60} />
      <Row gap={50}>
        <Col gap={16} center>
          <Title d={at(0.35)} size={38} color={C.dim}>
            確かめない言語
          </Title>
          <Box d={at(0.4)} size={40} style={{ borderColor: C.red, color: C.red }}>
            間違ったメモリを読む
          </Box>
        </Col>
        <Col gap={16} center>
          <Title d={at(0.65)} size={38} color={C.dim}>
            Rust
          </Title>
          <Box d={at(0.7)} size={40}>
            すぐに止める
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const one = ['整数', '小数', 'bool', 'char'];
  const many = ['タプル', '配列'];
  return (
    <Center>
      <Title d={at(0.02)} size={40} color={C.dim}>
        1 つの値（スカラー型）
      </Title>
      <Gap h={20} />
      <Row gap={24}>
        {one.map((c, i) => (
          <Box key={c} d={at(0.06 + i * 0.08)} hot size={44}>
            {c}
          </Box>
        ))}
      </Row>
      <Gap h={60} />
      <Title d={at(0.5)} size={40} color={C.dim}>
        まとめる（複合型）
      </Title>
      <Gap h={20} />
      <Row gap={24}>
        {many.map((c, i) => (
          <Box key={c} d={at(0.55 + i * 0.08)} size={44} style={{ borderColor: C.fire }}>
            {c}
          </Box>
        ))}
      </Row>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        型が決まっている
      </Box>
      <Gap h={30} />
      <Arrow d={at(0.15)} down />
      <Gap h={20} />
      <Title d={at(0.2)} size={48}>
        データの扱い方が分かる
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Sticker delay={at(0.5)} rotate={-2} size={40}>
          コンパイルのときに止める
        </Sticker>
        <Sticker delay={at(0.65)} rotate={2} size={40} color={C.fire}>
          実行のときに止める
        </Sticker>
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
        次回：第 3 章 関数
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  staticCode: StaticCode,
  staticError: StaticError,
  twoKinds: TwoKinds,
  ch1: Ch1,
  intTable: IntTable,
  intRange: IntRange,
  intLiterals: IntLiterals,
  overflow: Overflow,
  overflowMethods: OverflowMethods,
  ch2: Ch2,
  floatCode: FloatCode,
  numRun: NumRun,
  boolCode: BoolCode,
  charCode: CharCode,
  ch3: Ch3,
  tupleCode: TupleCode,
  destructure: Destructure,
  tupleIndex: TupleIndex,
  ch4: Ch4,
  arrayCode: ArrayCode,
  arrayVsVec: ArrayVsVec,
  arrayType: ArrayType,
  arrayIndex: ArrayIndex,
  invalidCode: InvalidCode,
  invalidRun: InvalidRun,
  safety: Safety,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
