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

/** 記録したコマンドの塊をつないで 1 つのターミナルに流す */
const term = (...blocks: readonly (readonly string[])[]) => blocks.flatMap((b) => [...b]);
const HW = LOGS.hello_world;
const HC = LOGS.hello_cargo;
const CM = LOGS.cargo_more;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Box d={at(0.05)}>書く</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.22)}>コンパイル</Box>
        <Arrow d={at(0.32)} />
        <Box d={at(0.4)} hot>
          動かす
        </Box>
      </div>
      <Gap h={70} />
      <div style={{ display: 'flex', gap: 40 }}>
        <Sticker delay={at(0.62)} rotate={-3} size={52}>
          rustc で
        </Sticker>
        <Sticker delay={at(0.7)} rotate={3} size={52} color={C.fire}>
          Cargo で
        </Sticker>
      </div>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Box d={at(0.05)} size={64} style={mono0}>
          rustc
        </Box>
        <Title d={at(0.2)} size={60} color={C.dim}>
          でも動く
        </Title>
      </div>
      <Gap h={60} />
      <Title d={at(0.45)} size={88}>
        なのに、なぜ <span style={{ color: C.fire, ...mono0 }}>Cargo</span>？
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
        第 1 章 Getting Started
      </Sticker>
      <Gap h={60} />
      <div style={{ display: 'flex', gap: 24 }}>
        <Box d={at(0.5)} size={34} style={mono0}>
          rustc 1.95.0
        </Box>
        <Box d={at(0.56)} size={34} style={mono0}>
          cargo 1.95.0
        </Box>
        <Box d={at(0.62)} size={34}>
          手元の Mac で録った出力
        </Box>
      </div>
    </Center>
  );
};

/* ---------- 1. インストール ---------- */

const Ch1 = () => <ChapterCard no="1" title="インストール" sub="rustup" />;

const Rustup = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.INSTALL} highlight={[31]} at={at(0.15)} fontSize={36} width={1700} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.35)} size={38}>
          Mac・Linux：この 1 行
        </Box>
        <Box d={at(0.6)} size={38}>
          Windows：公式サイトのインストーラー
        </Box>
      </div>
    </Center>
  );
};

const Version = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HW[0], HW[1])} at={at(0.05)} perLine={at(0.12)} fontSize={44} width={1300} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 24 }}>
        <Sticker delay={at(0.45)} rotate={-2} size={38}>
          版の番号
        </Sticker>
        <Sticker delay={at(0.52)} rotate={2} size={38}>
          コミット
        </Sticker>
        <Sticker delay={at(0.59)} rotate={-2} size={38}>
          日付
        </Sticker>
      </div>
    </Center>
  );
};

/* ---------- 2. Hello, world! ---------- */

const Ch2 = () => <ChapterCard no="2" title="Hello, world!" sub="rustc main.rs" />;

const MainRs = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HELLO} at={at(0.1)} fontSize={60} width={1200} />
      <Gap h={50} />
      <Sticker delay={at(0.6)} size={48}>
        拡張子は .rs
      </Sticker>
    </Center>
  );
};

const FnMain = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HELLO} highlight={[61, 63]} at={at(0.08)} fontSize={60} width={1200} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.2)} size={40}>
          <span style={mono0}>fn main</span> ＝ 最初に動く関数
        </Box>
        <Box d={at(0.6)} size={40}>
          中身は <span style={mono0}>{'{ }'}</span> で囲む
        </Box>
      </div>
    </Center>
  );
};

const Macro = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HELLO} highlight={[62]} at={at(0.08)} fontSize={60} width={1200} />
      <Gap h={50} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Box d={at(0.25)} size={46} hot style={mono0}>
          println!
        </Box>
        <Title d={at(0.35)} size={48}>
          ＝ マクロ
        </Title>
        <Box d={at(0.55)} size={46} style={{ ...mono0, opacity: 0.6 }}>
          println
        </Box>
        <Title d={at(0.6)} size={48} color={C.dim}>
          ＝ 関数
        </Title>
      </div>
    </Center>
  );
};

const Semicolon = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HELLO} highlight={[62]} at={at(0.08)} fontSize={60} width={1200} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.15)} size={40}>
          <span style={{ ...mono0, color: C.str }}>"Hello, world!"</span> を渡す
        </Box>
        <Box d={at(0.4)} size={40} hot>
          最後に <span style={mono0}>;</span>
        </Box>
      </div>
    </Center>
  );
};

const Compile = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HW[2], HW[3])} at={at(0.05)} perLine={at(0.12)} fontSize={50} width={1100} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Sticker delay={at(0.3)} rotate={-2} size={40} color={C.fire}>
          何も出ない ＝ 成功
        </Sticker>
        <Sticker delay={at(0.7)} rotate={2} size={40}>
          実行ファイル main
        </Sticker>
      </div>
    </Center>
  );
};

const Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HW[4])} at={at(0.05)} perLine={at(0.15)} fontSize={60} width={1100} />
      <Gap h={60} />
      <Sticker delay={at(0.55)} size={56}>
        Rust のプログラマー！
      </Sticker>
    </Center>
  );
};

const Aot = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Box d={at(0.05)} style={mono0}>
          rustc main.rs
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.18)} style={mono0}>
          ./main
        </Box>
      </div>
      <Title d={at(0.25)} size={40} color={C.dim}>
        コンパイルと実行は別の手順
      </Title>
      <Gap h={70} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Box d={at(0.5)} hot style={mono0}>
          main
        </Box>
        <Arrow d={at(0.58)} />
        <Box d={at(0.64)}>Rust が入っていない PC でも動く</Box>
      </div>
    </Center>
  );
};

/* ---------- 3. Cargo ---------- */

const Ch3 = () => <ChapterCard no="3" title="Cargo でプロジェクト" sub="cargo new" />;

const CargoIs = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={120} color={C.fire}>
        <span style={mono0}>Cargo</span>
      </Title>
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.15)}>ビルドツール</Box>
        <Box d={at(0.25)}>パッケージマネージャー</Box>
      </div>
      <Gap h={40} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Sticker delay={at(0.55)} rotate={-2} size={40}>
          コードのビルド
        </Sticker>
        <Sticker delay={at(0.7)} rotate={2} size={40}>
          ライブラリの取り寄せ
        </Sticker>
      </div>
    </Center>
  );
};

const CargoNew = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={term(HC[0], HC[1], HC[2])} at={at(0.04)} perLine={at(0.045)} fontSize={30} width={1500} />
    </Center>
  );
};

const Toml = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.CARGO_TOML}
        steps={[
          { lines: [64, 65, 66, 67], at: at(0.15) },
          { lines: [69], at: at(0.65) },
        ]}
        fontSize={50}
        width={900}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <Box d={at(0.2)} size={38}>
          名前・版・エディション
        </Box>
        <Box d={at(0.68)} size={38} hot>
          使うライブラリはここ
        </Box>
      </div>
    </Center>
  );
};

const SrcMain = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CARGO_MAIN} at={at(0.05)} fontSize={50} width={1000} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <Box d={at(0.55)} size={40}>
          コード → <span style={mono0}>src/</span>
        </Box>
        <Box d={at(0.7)} size={40}>
          設定 → 一番上
        </Box>
      </div>
    </Center>
  );
};

/* ---------- 4. build・run・check ---------- */

const Ch4 = () => <ChapterCard no="4" title="build・run・check" sub="cargo build / run / check" />;

const Build = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HC[3], HC[4])} at={at(0.04)} perLine={at(0.08)} fontSize={36} width={1600} />
      <Gap h={50} />
      <Sticker delay={at(0.55)} size={46}>
        実行ファイルは target/debug の中
      </Sticker>
    </Center>
  );
};

const Lock = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={term(CM[0])} at={at(0.04)} perLine={at(0.06)} fontSize={50} width={700} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <Box d={at(0.15)} hot size={50} style={mono0}>
          Cargo.lock
        </Box>
        <Box d={at(0.4)} size={38}>
          ライブラリの正確な版の記録
        </Box>
        <Box d={at(0.7)} size={38}>
          手では直さない
        </Box>
      </div>
    </Center>
  );
};

const CargoRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HC[5])} at={at(0.04)} perLine={at(0.08)} fontSize={38} width={1600} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Sticker delay={at(0.3)} rotate={-2} size={42}>
          ビルド＋実行を 1 回で
        </Sticker>
        <Sticker delay={at(0.65)} rotate={2} size={42} color={C.fire}>
          Compiling が無い
        </Sticker>
      </div>
    </Center>
  );
};

const Rebuild = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.EDITED} highlight={[2]} at={at(0.06)} fontSize={44} width={1100} />
      <Gap h={40} />
      <Terminal lines={term(CM[3])} at={at(0.35)} perLine={at(0.08)} fontSize={34} width={1600} />
    </Center>
  );
};

const Check = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HC[6])} at={at(0.04)} perLine={at(0.08)} fontSize={38} width={1600} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.3)} size={40}>
          コンパイルが通るかだけ
        </Box>
        <Box d={at(0.6)} size={40} hot>
          実行ファイルを作らない → 速い
        </Box>
      </div>
    </Center>
  );
};

const Release = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={term(HC[7])} at={at(0.04)} perLine={at(0.08)} fontSize={38} width={1600} />
      <Gap h={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Box d={at(0.3)} size={38}>
          最適化で速く動く
        </Box>
        <Box d={at(0.48)} size={38}>
          ビルドは時間がかかる
        </Box>
        <Box d={at(0.7)} size={38} hot style={mono0}>
          target/release
        </Box>
      </div>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const cmds = ['cargo new', 'cargo build', 'cargo run', 'cargo check'];
  const jobs = ['作成', 'ビルド', '実行', '確認'];
  return (
    <Center>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Box d={at(0.04)} style={mono0}>
          rustc
        </Box>
        <Title d={at(0.1)} size={44} color={C.dim}>
          1 つのファイルをコンパイル
        </Title>
      </div>
      <Gap h={60} />
      <div style={{ display: 'flex', gap: 24 }}>
        {cmds.map((c, i) => (
          <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <Box d={at(0.35 + i * 0.08)} hot size={36} style={mono0}>
              {c}
            </Box>
            <Title d={at(0.38 + i * 0.08)} size={36}>
              {jobs[i]}
            </Title>
          </div>
        ))}
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ display: 'flex', gap: 30 }}>
        <Sticker delay={at(0.04)} rotate={-3} size={44}>
          ファイルが増えても
        </Sticker>
        <Sticker delay={at(0.18)} rotate={2} size={44}>
          ライブラリを足しても
        </Sticker>
        <Sticker delay={at(0.32)} rotate={-2} size={44}>
          OS が違っても
        </Sticker>
      </div>
      <Gap h={80} />
      <Title d={at(0.55)} size={84}>
        コマンドは同じ。だから <span style={{ color: C.fire, ...mono0 }}>Cargo</span>
      </Title>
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
        The Rust Programming Language 第 1 章
      </Title>
      <Gap h={20} />
      <div style={{ fontFamily: mono, fontSize: 36, color: C.fn, opacity: pop(useCurrentFrame(), at(0.1)) }}>doc.rust-lang.org/book</div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：第 2 章 数当てゲーム
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  rustup: Rustup,
  version: Version,
  ch2: Ch2,
  mainrs: MainRs,
  fnMain: FnMain,
  macro: Macro,
  semicolon: Semicolon,
  compile: Compile,
  run: Run,
  aot: Aot,
  ch3: Ch3,
  cargoIs: CargoIs,
  cargoNew: CargoNew,
  toml: Toml,
  srcMain: SrcMain,
  ch4: Ch4,
  build: Build,
  lock: Lock,
  cargoRun: CargoRun,
  rebuild: Rebuild,
  check: Check,
  release: Release,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
