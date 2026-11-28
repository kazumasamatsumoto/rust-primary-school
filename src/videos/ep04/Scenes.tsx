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
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 30 }) => <div style={{ display: 'flex', flexDirection: 'column', gap, alignItems: 'flex-start' }}>{children}</div>;
const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 30 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

/** プログラムの出力を金色にする */
const OUT = /^(The value of x|spaces: |10800)/;
const IE = LOGS.immutable_error[0];
const AM = LOGS.adding_mut[0];
const SH = LOGS.shadowing[0];
const MC = LOGS.mut_cant_change_types[0];
const SR = LOGS.spaces_run[0];
const CR = LOGS.constant_run[0];

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={110} color={C.fire}>
        変数と、変えられるかどうか
      </Title>
      <Gap h={70} />
      <Row>
        <Box d={at(0.2)} size={56} style={mono0}>
          x = 5
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.5)} size={56} style={{ ...mono0, color: C.red, borderColor: C.red }}>
          x = 6 ×
        </Box>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.7)} rotate={-3} size={52}>
        ふつうは変えられない
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        なぜ <span style={{ color: C.fire }}>最初は変えられない</span>？
      </Title>
      <Gap h={70} />
      <Title d={at(0.5)} size={84}>
        変えたいときは <span style={{ color: C.gold }}>どうする</span>？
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
        第 3 章 Variables and Mutability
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

/* ---------- 1. 変えられない変数 ---------- */

const Ch1 = () => <ChapterCard no="1" title="変えられない変数" sub="let" />;

const ImmCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.IMM}
        steps={[
          { lines: [2, 3], at: at(0.05) },
          { lines: [4, 5], at: at(0.5) },
        ]}
        fontSize={44}
        width={1100}
      />
      <Col>
        <Box d={at(0.1)} size={40}>
          <span style={mono0}>let x = 5;</span>
        </Box>
        <Box d={at(0.52)} size={40} hot>
          <span style={mono0}>x = 6;</span> で入れ直す
        </Box>
      </Col>
    </Center>
  );
};

const ImmError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...IE.slice(0, 10)]} at={at(0.03)} perLine={at(0.03)} fontSize={30} width={1500} />
      <Gap h={40} />
      <Sticker delay={at(0.45)} rotate={-2} size={44} color={C.fire}>
        変えられない変数に 2 回入れた
      </Sticker>
    </Center>
  );
};

const ImmHelp = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...IE.slice(11, 15)]} at={at(0.03)} perLine={at(0.04)} fontSize={44} width={1300} title="Terminal（続き）" />
      <Gap h={50} />
      <Row>
        <Box d={at(0.3)} size={40}>
          help ＝ 直し方
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.48)} hot size={44}>
          <span style={mono0}>let mut x</span>
        </Box>
      </Row>
    </Center>
  );
};

const ErrorsOk = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={48} style={{ borderColor: C.red }}>
        <span style={{ color: C.red }}>エラー</span> ＝ まだ安全にできていない、の知らせ
      </Box>
      <Gap h={60} />
      <Title d={at(0.4)} size={44} color={C.dim}>
        あなたがダメ、ではない
      </Title>
      <Gap h={40} />
      <Sticker delay={at(0.65)} rotate={-2} size={44}>
        慣れた人でもエラーは出る
      </Sticker>
    </Center>
  );
};

const WhyImm = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.08)} size={40}>
            ある所
          </Box>
          <Title d={at(0.14)} size={36} color={C.dim}>
            「x は変わらない」と思って動く
          </Title>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.4)} size={40} style={{ borderColor: C.red }}>
            別の所
          </Box>
          <Title d={at(0.46)} size={36} color={C.red}>
            x を書き換える
          </Title>
        </div>
      </Row>
      <Gap h={70} />
      <Sticker delay={at(0.7)} rotate={-2} size={48} color={C.fire}>
        思った通りに動かない ＝ バグ
      </Sticker>
    </Center>
  );
};

const Guarantee = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={44}>
        ときどきしか変えない → 原因が見つけにくい
      </Box>
      <Gap h={50} />
      <Arrow d={at(0.4)} down />
      <Gap h={20} />
      <Box d={at(0.5)} hot size={50}>
        変わらないと書けば、コンパイラが守る
      </Box>
      <Gap h={40} />
      <Title d={at(0.75)} size={36} color={C.dim}>
        自分で見張らなくていい
      </Title>
    </Center>
  );
};

/* ---------- 2. mut ---------- */

const Ch2 = () => <ChapterCard no="2" title="mut で変えられるようにする" sub="let mut" />;

const MutCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.MUT} highlight={[2]} at={at(0.06)} fontSize={50} width={1200} />
      <Gap h={50} />
      <Row>
        <Box d={at(0.3)} hot size={44} style={mono0}>
          mut
        </Box>
        <Title d={at(0.36)} size={44}>
          ＝ mutable（変えられる）
        </Title>
      </Row>
    </Center>
  );
};

const MutRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...AM]} at={at(0.03)} perLine={at(0.06)} fontSize={38} width={1500} hot={OUT} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={48} style={mono0}>
          5
        </Box>
        <Arrow d={at(0.52)} />
        <Box d={at(0.58)} hot size={48} style={mono0}>
          6
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={42}>
          今度は通る
        </Sticker>
      </Row>
    </Center>
  );
};

const MutIntent = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} hot size={44}>
          <span style={mono0}>mut</span>
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.18)} size={44}>
          読む人への合図「あとで変わる」
        </Box>
      </Row>
      <Gap h={70} />
      <Row gap={30}>
        <Box d={at(0.55)} size={40} style={mono0}>
          let
        </Box>
        <Title d={at(0.58)} size={40} color={C.dim}>
          か
        </Title>
        <Box d={at(0.61)} size={40} style={mono0}>
          let mut
        </Box>
        <Sticker delay={at(0.72)} rotate={2} size={40}>
          分かりやすい方を選ぶ
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. const ---------- */

const Ch3 = () => <ChapterCard no="3" title="定数 const" sub="const NAME: 型 = 値;" />;

const ConstCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONST} highlight={[99]} at={at(0.06)} fontSize={50} width={1700} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.3)} size={44} style={mono0}>
          let
        </Box>
        <Title d={at(0.35)} size={44} color={C.dim}>
          の代わりに
        </Title>
        <Box d={at(0.42)} hot size={44} style={mono0}>
          const
        </Box>
      </Row>
    </Center>
  );
};

const ConstRules = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONST} highlight={[99]} at={at(0.5)} fontSize={50} width={1700} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.05)} size={40} style={{ borderColor: C.red }}>
          <span style={{ ...mono0, color: C.red }}>mut</span> は付けられない
        </Box>
        <Box d={at(0.25)} size={40}>
          いつでも変えられない
        </Box>
        <Box d={at(0.55)} hot size={40}>
          型 <span style={mono0}>: u32</span> は必ず書く
        </Box>
      </Row>
    </Center>
  );
};

const ConstScope = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CONST_RUN} highlight={[1]} at={at(0.06)} fontSize={40} width={1150} />
      <Col>
        <Box d={at(0.15)} hot size={38}>
          関数の外にも置ける
        </Box>
        <Sticker delay={at(0.5)} rotate={-2} size={38}>
          いろいろな所から使う値に
        </Sticker>
      </Col>
    </Center>
  );
};

const ConstExpr = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52} style={mono0}>
          60 * 60 * 3
        </Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.36)} hot size={52} style={mono0}>
          10800
        </Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.12)} size={40} color={C.dim}>
        コンパイルのときに計算できる式だけ
      </Title>
      <Gap h={40} />
      <Terminal lines={[...CR]} at={at(0.45)} perLine={at(0.05)} fontSize={34} width={1200} hot={OUT} />
    </Center>
  );
};

const ConstName = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={56} style={mono0}>
        THREE<span style={{ color: C.fire }}>_</span>HOURS<span style={{ color: C.fire }}>_</span>IN<span style={{ color: C.fire }}>_</span>SECONDS
      </Box>
      <Gap h={20} />
      <Title d={at(0.1)} size={40} color={C.dim}>
        大文字と _ でつなぐ
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.4)} size={40}>
          ゲームの最高点
        </Box>
        <Box d={at(0.46)} size={40}>
          意味が伝わる
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={40} color={C.fire}>
          直す所は 1 か所
        </Sticker>
      </Row>
    </Center>
  );
};

const ConstLife = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={48}>
        プログラムが動いている間ずっと使える
      </Box>
      <Gap h={30} />
      <Title d={at(0.2)} size={38} color={C.dim}>
        （置いた範囲の中で）
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Sticker delay={at(0.55)} rotate={-2} size={44}>
          光の速さ
        </Sticker>
        <Title d={at(0.62)} size={40}>
          のような、ずっと同じ値に
        </Title>
      </Row>
    </Center>
  );
};

/* ---------- 4. シャドーイング ---------- */

const Ch4 = () => <ChapterCard no="4" title="シャドーイング" sub="同じ名前で let をもう一度" />;

const ShadowCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.SHADOW}
        steps={[
          { lines: [2], at: at(0.05) },
          { lines: [4], at: at(0.3) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col>
        <Box d={at(0.32)} hot size={38}>
          <span style={mono0}>let x = x + 1;</span>
        </Box>
        <Box d={at(0.45)} size={36}>
          新しい x が前の x を隠す
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={38}>
          シャドーイング
        </Sticker>
      </Col>
    </Center>
  );
};

const ShadowScope = () => {
  const at = useAt();
  const step: [string, number, boolean][] = [
    ['5', 0.08, false],
    ['6', 0.2, false],
    ['12（{ } の中）', 0.35, true],
    ['6 に戻る', 0.7, false],
  ];
  return (
    <Center row>
      <CodePanel
        snippet={K.SHADOW}
        steps={[
          { lines: [2], at: at(0.06) },
          { lines: [4], at: at(0.18) },
          { lines: [6, 7, 8, 9], at: at(0.33) },
          { lines: [11], at: at(0.68) },
        ]}
        fontSize={36}
        width={1150}
      />
      <Col gap={22}>
        {step.map(([t, d, hot]) => (
          <Box key={t} d={at(d)} hot={hot} size={38}>
            x ＝ <span style={mono0}>{t}</span>
          </Box>
        ))}
      </Col>
    </Center>
  );
};

const ShadowRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...SH]} at={at(0.03)} perLine={at(0.07)} fontSize={38} width={1500} hot={OUT} />
      <Gap h={50} />
      <Row gap={30}>
        <Sticker delay={at(0.55)} rotate={-2} size={42}>
          中では 12
        </Sticker>
        <Sticker delay={at(0.7)} rotate={2} size={42} color={C.fire}>
          外では 6
        </Sticker>
      </Row>
    </Center>
  );
};

const ShadowVsMut = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        シャドーイング と <span style={mono0}>mut</span> の違い
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.2)} size={40}>
          ① <span style={mono0}>let</span> なしで入れる → エラー
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.6)} rotate={-2} size={42} color={C.fire}>
        作り直したあとは、また変えられない
      </Sticker>
    </Center>
  );
};

const TypesCode = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40}>
        ② 型を変えられる
      </Box>
      <Gap h={40} />
      <CodePanel
        snippet={K.SPACES}
        steps={[
          { lines: [3], at: at(0.25) },
          { lines: [4], at: at(0.55) },
        ]}
        fontSize={50}
        width={1300}
      />
      <Gap h={40} />
      <Row>
        <Box d={at(0.3)} size={38}>
          文字列 <span style={{ ...mono0, color: C.str }}>"   "</span>
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.58)} hot size={38}>
          長さの数
        </Box>
      </Row>
    </Center>
  );
};

const SpacesRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel snippet={K.SPACES_RUN} highlight={[4]} at={at(0.04)} fontSize={30} width={950} />
        <Col>
          <Box d={at(0.55)} size={34} style={{ textDecoration: 'line-through', color: C.dim }}>
            <span style={mono0}>spaces_str</span> ・ <span style={mono0}>spaces_num</span>
          </Box>
          <Sticker delay={at(0.75)} rotate={-2} size={36}>
            別の名前は要らない
          </Sticker>
        </Col>
      </Row>
      <Gap h={30} />
      <Terminal lines={[...SR]} at={at(0.15)} perLine={at(0.05)} fontSize={28} width={1500} hot={OUT} />
    </Center>
  );
};

const MutTypes = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...MC.slice(0, 9)]} at={at(0.04)} perLine={at(0.03)} fontSize={34} width={1500} />
      <Gap h={40} />
      <Sticker delay={at(0.6)} rotate={-2} size={40} color={C.fire}>
        mut でも型は変えられない
      </Sticker>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const cmds = ['let', 'let mut', 'const', 'let を再び'];
  const jobs = ['変えられない', '変えられる', 'いつでも変えられない', 'シャドーイング'];
  return (
    <Center>
      <Row gap={30}>
        {cmds.map((c, i) => (
          <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <Box d={at(0.05 + i * 0.18)} hot size={42} style={mono0}>
              {c}
            </Box>
            <Title d={at(0.08 + i * 0.18)} size={34}>
              {jobs[i]}
            </Title>
          </div>
        ))}
      </Row>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Title d={at(0.04)} size={52}>
          最初は変えられない
        </Title>
        <Arrow d={at(0.12)} />
        <Box d={at(0.18)} size={48}>
          思わぬ書き換えのバグを防ぐ
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Title d={at(0.55)} size={52}>
          変えたいとき
        </Title>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={52} style={mono0}>
          let mut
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
        The Rust Programming Language 第 3 章
      </Title>
      <Gap h={20} />
      <div style={{ fontFamily: mono, fontSize: 36, color: C.fn, opacity: pop(useCurrentFrame(), at(0.1)) }}>doc.rust-lang.org/book</div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：第 3 章 データ型
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  immCode: ImmCode,
  immError: ImmError,
  immHelp: ImmHelp,
  errorsOk: ErrorsOk,
  whyImm: WhyImm,
  guarantee: Guarantee,
  ch2: Ch2,
  mutCode: MutCode,
  mutRun: MutRun,
  mutIntent: MutIntent,
  ch3: Ch3,
  constCode: ConstCode,
  constRules: ConstRules,
  constScope: ConstScope,
  constExpr: ConstExpr,
  constName: ConstName,
  constLife: ConstLife,
  ch4: Ch4,
  shadowCode: ShadowCode,
  shadowScope: ShadowScope,
  shadowRun: ShadowRun,
  shadowVsMut: ShadowVsMut,
  typesCode: TypesCode,
  spacesRun: SpacesRun,
  mutTypes: MutTypes,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
