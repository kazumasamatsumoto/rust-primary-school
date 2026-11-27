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

/** 記録したコマンドの塊をつないで 1 つのターミナルに流す */
const term = (...blocks: readonly (readonly string[])[]) => blocks.flatMap((b) => [...b]);
const NP = LOGS.new_project;
const FP = LOGS.first_part;
const WE = LOGS.without_expect;
const PH = LOGS.placeholder;
const RB = LOGS.rand_build;
const RR = LOGS.rand_run;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={110} color={C.fire}>
        数当てゲーム
      </Title>
      <Gap h={60} />
      <Row>
        <Box d={at(0.15)}>1〜100 の秘密の数</Box>
        <Arrow d={at(0.22)} />
        <Box d={at(0.28)} hot>
          当てる
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={40}>
        <Sticker delay={at(0.6)} rotate={-3} size={48}>
          前半：入力
        </Sticker>
        <Sticker delay={at(0.7)} rotate={3} size={48}>
          前半：乱数
        </Sticker>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.05)} size={56}>
          標準ライブラリ
        </Box>
        <Title d={at(0.2)} size={56} color={C.dim}>
          に乱数は まだ無い
        </Title>
      </Row>
      <Gap h={70} />
      <Title d={at(0.5)} size={84}>
        どうやって <span style={{ color: C.fire }}>秘密の数</span> を作る？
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
        第 2 章 Programming a Guessing Game
      </Sticker>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={34} style={mono0}>
          rustc 1.95.0
        </Box>
        <Box d={at(0.56)} size={34} style={mono0}>
          cargo 1.95.0
        </Box>
        <Box d={at(0.62)} size={34}>
          手元の Mac で録った出力
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 1. プロジェクト ---------- */

const Ch1 = () => <ChapterCard no="1" title="プロジェクトを作る" sub="cargo new guessing_game" />;

const NewProject = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(NP[0], NP[1])} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1720} />
      <Gap h={40} />
      <Row gap={40}>
        <CodePanel snippet={K.CARGO_TOML} highlight={[6]} at={at(0.6)} fontSize={32} width={700} />
        <Sticker delay={at(0.7)} rotate={-2} size={44}>
          まだ空っぽ
        </Sticker>
      </Row>
    </Center>
  );
};

const HelloRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(NP[2])} at={at(0.05)} perLine={at(0.1)} fontSize={44} width={1600} />
      <Gap h={60} />
      <Sticker delay={at(0.4)} size={48}>
        コンパイル ＋ 実行を 1 回で
      </Sticker>
    </Center>
  );
};

/* ---------- 2. 入力 ---------- */

const Ch2 = () => <ChapterCard no="2" title="入力を受け取る" sub="std::io" />;

const Listing = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1} at={at(0.05)} fontSize={27} width={1050} maxLines={15} />
      <Col>
        <Box d={at(0.25)} size={40}>
          入力を受け取る
        </Box>
        <Box d={at(0.4)} size={40}>
          そのまま表示
        </Box>
        <Sticker delay={at(0.65)} rotate={-2} size={40}>
          上から順に
        </Sticker>
      </Col>
    </Center>
  );
};

const UseIo = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.USE_IO} highlight={[3]} at={at(0.06)} fontSize={72} width={900} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.35)} size={40}>
          <span style={mono0}>prelude</span> ＝ 最初から使える一式
        </Box>
        <Box d={at(0.65)} size={40} hot>
          無いものは <span style={mono0}>use</span> で持ち込む
        </Box>
      </Row>
    </Center>
  );
};

const LetMut = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.APPLES}
        steps={[
          { lines: [145], at: at(0.15) },
          { lines: [146], at: at(0.6) },
        ]}
        fontSize={56}
        width={1300}
      />
      <Gap h={60} />
      <Row>
        <Box d={at(0.25)} size={40}>
          ふつうは変えられない
        </Box>
        <Box d={at(0.62)} size={40} hot>
          <span style={mono0}>mut</span> で変えられる
        </Box>
      </Row>
    </Center>
  );
};

const StringNew = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.STRING} highlight={[16]} at={at(0.06)} fontSize={60} width={1300} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.2)} size={40}>
          <span style={mono0}>String::new</span> ＝ 空の文字列
        </Box>
        <Box d={at(0.55)} size={40} hot>
          <span style={mono0}>::</span> ＝ 型に付いた関数（関連関数）
        </Box>
      </Row>
    </Center>
  );
};

const ReadLine = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.READ}
        steps={[
          { lines: [10], at: at(0.08) },
          { lines: [11], at: at(0.4) },
        ]}
        fontSize={56}
        width={1200}
      />
      <Gap h={50} />
      <Row>
        <Box d={at(0.15)} size={38}>
          <span style={mono0}>io::stdin</span> ＝ 標準入力
        </Box>
        <Box d={at(0.45)} size={38}>
          <span style={mono0}>read_line</span> ＝ 1 行読む
        </Box>
        <Box d={at(0.7)} size={38} hot>
          <span style={mono0}>guess</span> の後ろに足す
        </Box>
      </Row>
    </Center>
  );
};

const RefMut = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.READ} highlight={[11]} at={at(0.06)} fontSize={56} width={1200} />
      <Gap h={50} />
      <Row>
        <Box d={at(0.12)} size={40} hot style={mono0}>
          &amp;
        </Box>
        <Title d={at(0.2)} size={44}>
          ＝ 参照（写さずに渡す）
        </Title>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.65)} rotate={-2} size={42}>
        参照もふつうは変えられない → mut
      </Sticker>
    </Center>
  );
};

const ResultScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={44} style={mono0}>
          read_line
        </Box>
        <Arrow d={at(0.12)} />
        <Title d={at(0.18)} size={110} color={C.gold}>
          <span style={mono0}>Result</span>
        </Title>
      </Row>
      <Gap h={70} />
      <Row gap={50}>
        <Box d={at(0.55)} size={44} style={{ borderColor: '#4ade80' }}>
          <span style={{ ...mono0, color: '#4ade80' }}>Ok</span> ＝ 成功
        </Box>
        <Box d={at(0.75)} size={44} style={{ borderColor: C.red }}>
          <span style={{ ...mono0, color: C.red }}>Err</span> ＝ 失敗
        </Box>
      </Row>
    </Center>
  );
};

const Expect = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.READ} highlight={[12]} at={at(0.06)} fontSize={56} width={1200} />
      <Gap h={50} />
      <Row>
        <Box d={at(0.15)} size={38}>
          <span style={{ ...mono0, color: C.red }}>Err</span> → 文を出して止まる
        </Box>
        <Box d={at(0.45)} size={38} hot>
          <span style={mono0}>Ok</span> → 中の値を取り出す
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.75)} rotate={2} size={38}>
        ここでは バイト数
      </Sticker>
    </Center>
  );
};

const Warning = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={term(WE[0])} at={at(0.04)} perLine={at(0.025)} fontSize={26} width={1300} />
      <Col>
        <Sticker delay={at(0.35)} rotate={-3} size={40}>
          通るけど警告
        </Sticker>
        <Box d={at(0.6)} size={34}>
          失敗に備えていない
        </Box>
      </Col>
    </Center>
  );
};

const Placeholder = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PRINT_GUESS} highlight={[28]} at={at(0.04)} fontSize={50} width={1100} />
      <Gap h={40} />
      <Row gap={30}>
        <CodePanel snippet={K.PH} highlight={[291]} at={at(0.4)} fontSize={32} width={820} />
        <Terminal lines={term(PH[0])} at={at(0.6)} perLine={at(0.04)} fontSize={30} width={880} />
      </Row>
    </Center>
  );
};

const FirstRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(FP[0])} at={at(0.04)} perLine={at(0.06)} fontSize={40} width={1600} />
      <Gap h={40} />
      <Row gap={30}>
        <Sticker delay={at(0.45)} rotate={-2} size={42}>
          6 と打つ
        </Sticker>
        <Sticker delay={at(0.6)} rotate={2} size={42} color={C.fire}>
          そのまま表示された
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. rand ---------- */

const Ch3 = () => <ChapterCard no="3" title="rand クレートを足す" sub="[dependencies]" />;

const Crate = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={72}>
        クレート ＝ コードのまとまり
      </Title>
      <Gap h={70} />
      <Row gap={60}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.3)} hot size={44}>
            バイナリクレート
          </Box>
          <Title d={at(0.35)} size={36} color={C.dim}>
            動かせる（このゲーム）
          </Title>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.6)} size={44}>
            ライブラリクレート
          </Box>
          <Title d={at(0.65)} size={36} color={C.dim}>
            ほかから使う（<span style={mono0}>rand</span>）
          </Title>
        </div>
      </Row>
    </Center>
  );
};

const Deps = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.DEPS} highlight={[9]} at={at(0.1)} fontSize={64} width={1000} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.55)} size={42} style={mono0}>
          0.10.1 以上
        </Box>
        <Box d={at(0.65)} size={42} style={mono0}>
          0.11.0 未満
        </Box>
      </Row>
    </Center>
  );
};

const Build = () => {
  const at = useAt();
  const all = term(RB[0]);
  return (
    <Center row>
      <Terminal lines={all.slice(0, 12)} at={at(0.03)} perLine={at(0.03)} fontSize={28} width={820} />
      <Terminal lines={all.slice(12)} at={at(0.35)} perLine={at(0.03)} fontSize={28} width={820} title="Terminal（続き）" />
    </Center>
  );
};

const Rebuild = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(RB[1], RB[2])} at={at(0.04)} perLine={at(0.08)} fontSize={40} width={1600} />
      <Gap h={50} />
      <Row gap={30}>
        <Sticker delay={at(0.4)} rotate={-2} size={44}>
          2 行だけ
        </Sticker>
        <Sticker delay={at(0.6)} rotate={2} size={44} color={C.fire}>
          クレートは使い回す
        </Sticker>
      </Row>
    </Center>
  );
};

const Lock = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={64} style={mono0}>
        Cargo.lock
      </Box>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.2)} size={38}>
          初めてのビルドで版を記録
        </Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.42)} size={38}>
          次からはその版
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.7)} size={46}>
        いつ誰がビルドしても同じ
      </Sticker>
    </Center>
  );
};

const Update = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(RB[3])} at={at(0.04)} perLine={at(0.08)} fontSize={40} width={1500} />
      <Gap h={50} />
      <Row>
        <Box d={at(0.4)} size={36}>
          新しい版が無い → 変わらない
        </Box>
        <Box d={at(0.7)} size={36} hot>
          0.11 以上 → Cargo.toml を書き直す
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 乱数 ---------- */

const Ch4 = () => <ChapterCard no="4" title="秘密の数を作る" sub="random_range(1..=100)" />;

const RandCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L3}
        steps={[
          { lines: [3], at: at(0.08) },
          { lines: [8], at: at(0.55) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col>
        <Box d={at(0.15)} size={34}>
          <span style={mono0}>prelude</span> ＝ よく使う部品
        </Box>
        <Box d={at(0.6)} size={34} hot>
          <span style={mono0}>rand::rng</span> ＝ 乱数の作り手
        </Box>
      </Col>
    </Center>
  );
};

const Range = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L3}
        steps={[
          { lines: [8], at: at(0.05) },
          { lines: [10], at: at(0.65) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col>
        <Box d={at(0.15)} size={34} hot>
          <span style={mono0}>1..=100</span> ＝ 1 から 100
        </Box>
        <Box d={at(0.35)} size={34}>
          両端を含む
        </Box>
        <Box d={at(0.68)} size={34}>
          答えを表示（試す用）
        </Box>
      </Col>
    </Center>
  );
};

const RandRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Terminal lines={term(RR[0])} at={at(0.03)} perLine={at(0.03)} fontSize={28} width={820} />
        <Terminal lines={term(RR[1])} at={at(0.3)} perLine={at(0.03)} fontSize={28} width={820} />
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Sticker delay={at(0.55)} rotate={-2} size={44}>
          92
        </Sticker>
        <Sticker delay={at(0.62)} rotate={2} size={44}>
          65
        </Sticker>
        <Sticker delay={at(0.72)} rotate={-1} size={44} color={C.fire}>
          動かすたびに変わる
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const cmds = ['use', 'let mut', 'read_line', 'expect'];
  const jobs = ['持ち込む', '入れ物を作る', '1 行読む', '失敗に備える'];
  return (
    <Center>
      <Row gap={24}>
        {cmds.map((c, i) => (
          <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <Box d={at(0.05 + i * 0.18)} hot size={40} style={mono0}>
              {c}
            </Box>
            <Title d={at(0.08 + i * 0.18)} size={36}>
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
        <Box d={at(0.04)} size={44}>
          標準ライブラリに無い
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.18)} hot size={44}>
          <span style={mono0}>Cargo.toml</span> に 1 行
        </Box>
      </Row>
      <Gap h={70} />
      <Row gap={30}>
        <Sticker delay={at(0.4)} rotate={-2} size={44}>
          Cargo が取り寄せてビルド
        </Sticker>
        <Sticker delay={at(0.65)} rotate={2} size={44} color={C.fire}>
          Cargo.lock で版を固定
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
        The Rust Programming Language 第 2 章
      </Title>
      <Gap h={20} />
      <div style={{ fontFamily: mono, fontSize: 36, color: C.fn, opacity: pop(useCurrentFrame(), at(0.1)) }}>doc.rust-lang.org/book</div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：第 2 章 後半 比べる・何度でも当てる
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  newProject: NewProject,
  helloRun: HelloRun,
  ch2: Ch2,
  listing: Listing,
  useIo: UseIo,
  letMut: LetMut,
  stringNew: StringNew,
  readLine: ReadLine,
  refMut: RefMut,
  result: ResultScene,
  expect: Expect,
  warning: Warning,
  placeholder: Placeholder,
  firstRun: FirstRun,
  ch3: Ch3,
  crate: Crate,
  deps: Deps,
  build: Build,
  rebuild: Rebuild,
  lock: Lock,
  update: Update,
  ch4: Ch4,
  randCode: RandCode,
  range: Range,
  randRun: RandRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
