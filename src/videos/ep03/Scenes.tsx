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

/** プログラムの出力（ゲームの文）を金色にする */
const GAME = /^(Guess the number!|The secret number|You guessed|Too small!|Too big!|You win!)/;
const CE = LOGS.compare_error[0];
const CR = LOGS.convert_run[0];
const LR = LOGS.loop_run[0];
const QR = LOGS.quit_run[0];
const IR = LOGS.invalid_run[0];
const FR = LOGS.final_run[0];

/** 長い記録を、左（cargo の行を含む広い窓）と右（続き）の 2 つの窓に分けて流す */
const Split: React.FC<{ lines: readonly string[]; cut: number; at: number; at2: number; perLine: number; size2?: number }> = ({ lines, cut, at, at2, perLine, size2 = 30 }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 30 }}>
    <Terminal lines={[...lines.slice(0, cut)]} at={at} perLine={perLine} fontSize={26} width={1100} hot={GAME} />
    <Terminal lines={[...lines.slice(cut)]} at={at2} perLine={perLine} fontSize={size2} width={600} title="Terminal（続き）" hot={GAME} />
  </div>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={110} color={C.fire}>
        数当てゲーム 後半
      </Title>
      <Gap h={60} />
      <Row>
        <Box d={at(0.15)}>入力</Box>
        <Box d={at(0.2)}>秘密の数</Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} hot>
          比べる
        </Box>
        <Box d={at(0.55)} hot>
          何度でも
        </Box>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.75)} rotate={-3} size={52}>
        完成まで
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.05)} size={52}>
          打った答え ＝ <span style={{ ...mono0, color: C.str }}>String</span>
        </Box>
        <Title d={at(0.15)} size={60} color={C.dim}>
          ×
        </Title>
        <Box d={at(0.25)} size={52}>
          秘密の数 ＝ <span style={{ ...mono0, color: C.gold }}>数</span>
        </Box>
      </Row>
      <Gap h={80} />
      <Title d={at(0.55)} size={84}>
        どうやって <span style={{ color: C.fire }}>比べる</span>？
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

/* ---------- 1. 比べる ---------- */

const Ch1 = () => <ChapterCard no="1" title="比べる" sub="cmp と match" />;

const OrderingScene = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.USES} highlight={[2]} at={at(0.04)} fontSize={60} width={1100} />
      <Gap h={50} />
      <Box d={at(0.3)} size={40}>
        <span style={mono0}>enum</span> ＝ 決まった値のどれか 1 つ
      </Box>
      <Gap h={40} />
      <Row gap={30}>
        {['Less', 'Greater', 'Equal'].map((v, i) => (
          <Box key={v} d={at(0.6 + i * 0.08)} hot size={44} style={mono0}>
            {v}
          </Box>
        ))}
      </Row>
    </Center>
  );
};

const CmpMatch = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MATCH}
        steps={[
          { lines: [27], at: at(0.05) },
          { lines: [28, 29, 30], at: at(0.45) },
        ]}
        fontSize={44}
        width={1300}
      />
      <Gap h={50} />
      <Row>
        <Box d={at(0.15)} size={38}>
          <span style={mono0}>cmp</span> → <span style={{ ...mono0, color: C.gold }}>Ordering</span>
        </Box>
        <Box d={at(0.5)} size={38} hot>
          腕 ＝ パターン <span style={mono0}>=&gt;</span> コード
        </Box>
      </Row>
    </Center>
  );
};

const Example = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.MATCH}
        steps={[
          { lines: [28], at: at(0.25) },
          { lines: [29], at: at(0.45) },
        ]}
        fontSize={36}
        width={1080}
      />
      <Col gap={24}>
        <Box d={at(0.03)} size={36}>
          打った数 <span style={mono0}>50</span> ・ 秘密 <span style={mono0}>38</span>
        </Box>
        <Box d={at(0.12)} size={36} style={{ ...mono0, color: C.gold }}>
          → Greater
        </Box>
        <Box d={at(0.28)} size={34}>
          <span style={mono0}>Less</span> … 合わない
        </Box>
        <Box d={at(0.48)} size={34} hot>
          <span style={mono0}>Greater</span> … 合う → Too big!
        </Box>
        <Sticker delay={at(0.75)} rotate={-2} size={34}>
          残りは見ない
        </Sticker>
      </Col>
    </Center>
  );
};

const TypeErr = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...CE.slice(0, 12)]} at={at(0.03)} perLine={at(0.025)} fontSize={30} width={1500} />
      <Gap h={40} />
      <Row gap={30}>
        <Sticker delay={at(0.4)} rotate={-2} size={42}>
          型が合わない
        </Sticker>
        <Box d={at(0.6)} size={36}>
          欲しい <span style={mono0}>&amp;String</span> ・ 来た <span style={mono0}>&amp;{'{integer}'}</span>
        </Box>
      </Row>
    </Center>
  );
};

const StaticType = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>
        型に厳しい ＋ 型を推し量る
      </Title>
      <Gap h={60} />
      <Row gap={50}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.25)} size={42} style={mono0}>
            guess
          </Box>
          <Title d={at(0.3)} size={40} color={C.str}>
            String
          </Title>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Box d={at(0.4)} size={42} style={mono0}>
            secret_number
          </Box>
          <Title d={at(0.48)} size={40} color={C.gold}>
            <span style={mono0}>i32</span>（何も言わなければ）
          </Title>
        </div>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.75)} rotate={2} size={44} color={C.fire}>
        文字列と数は比べられない
      </Sticker>
    </Center>
  );
};

/* ---------- 2. 数に変える ---------- */

const Ch2 = () => <ChapterCard no="2" title="文字列を数に変える" sub="trim と parse" />;

const Convert = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONVERT} highlight={[24]} at={at(0.05)} fontSize={44} width={1760} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.3)} size={40}>
          文字列
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.48)} hot size={40}>
          <span style={mono0}>u32</span>（数）
        </Box>
        <Arrow d={at(0.58)} />
        <Box d={at(0.65)} size={40}>
          <span style={mono0}>guess</span> に入れ直す
        </Box>
      </Row>
    </Center>
  );
};

const Shadow = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={40}>
          <span style={mono0}>let mut guess = String::new();</span>
        </Box>
      </Row>
      <Arrow d={at(0.2)} down />
      <Box d={at(0.25)} size={40} hot>
        <span style={mono0}>let guess: u32 = …</span>
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Sticker delay={at(0.45)} rotate={-2} size={44}>
          シャドーイング ＝ 同じ名前で前の値を隠す
        </Sticker>
      </Row>
      <Gap h={30} />
      <Box d={at(0.75)} size={36}>
        型を変えるときによく使う
      </Box>
    </Center>
  );
};

const Trim = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.05)} size={44}>
          <span style={mono0}>5</span> ＋ Enter
        </Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={56} style={mono0}>
          "5<span style={{ color: C.fire }}>\n</span>"
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={56} style={mono0}>
          "5"
        </Box>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.5)} rotate={-2} size={46}>
        trim ＝ 前後の空白と改行を取る
      </Sticker>
      <Gap h={30} />
      <Title d={at(0.7)} size={34} color={C.dim}>
        Windows は <span style={mono0}>\r\n</span>（これも取る）
      </Title>
    </Center>
  );
};

const Parse = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CONVERT} highlight={[24]} at={at(0.05)} fontSize={44} width={1760} />
      <Gap h={60} />
      <Row>
        <Box d={at(0.12)} size={38}>
          <span style={mono0}>parse</span> ＝ 文字列を別の型に
        </Box>
        <Box d={at(0.35)} size={38} hot>
          <span style={mono0}>: u32</span> で型を教える
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.6)} rotate={2} size={40}>
        u32 ＝ 0 以上の 32 ビット整数
      </Sticker>
    </Center>
  );
};

const Infer = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} hot size={48}>
          <span style={mono0}>guess: u32</span>
        </Box>
        <Title d={at(0.12)} size={48} color={C.dim}>
          と比べる
        </Title>
        <Arrow d={at(0.2)} />
        <Box d={at(0.28)} hot size={48}>
          <span style={mono0}>secret_number: u32</span>
        </Box>
      </Row>
      <Gap h={70} />
      <Sticker delay={at(0.6)} size={50} color={C.fire}>
        同じ型どうしで比べられる
      </Sticker>
    </Center>
  );
};

const ParseErr = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} size={56} style={mono0}>
          "A👍%"
        </Box>
        <Arrow d={at(0.12)} />
        <Title d={at(0.18)} size={56} color={C.red}>
          数にできない
        </Title>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.35)} size={44} style={mono0}>
          parse
        </Box>
        <Arrow d={at(0.42)} />
        <Title d={at(0.48)} size={80} color={C.gold}>
          <span style={mono0}>Result</span>
        </Title>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.7)} rotate={-2} size={40}>
        ここでは expect（失敗なら止める）
      </Sticker>
    </Center>
  );
};

const ConvertRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...CR]} at={at(0.03)} perLine={at(0.045)} fontSize={36} width={1600} hot={GAME} />
      <Gap h={40} />
      <Row gap={30}>
        <Sticker delay={at(0.4)} rotate={-2} size={42}>
          前に空白でも 76
        </Sticker>
        <Sticker delay={at(0.6)} rotate={2} size={42} color={C.fire}>
          81 より小さい
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. loop ---------- */

const Ch3 = () => <ChapterCard no="3" title="loop で何度でも" sub="loop・break" />;

const LoopCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.LOOP}
        steps={[
          { lines: [15], at: at(0.06) },
          { lines: [36], at: at(0.45) },
        ]}
        fontSize={30}
        width={1150}
        maxLines={14}
      />
      <Col>
        <Box d={at(0.12)} size={36} hot>
          <span style={mono0}>loop</span> ＝ 終わらない繰り返し
        </Box>
        <Box d={at(0.4)} size={36}>
          入力から下を中へ
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={36}>
          中は 4 文字下げる
        </Sticker>
      </Col>
    </Center>
  );
};

const LoopRun = () => {
  const at = useAt();
  return (
    <Center>
      <Split lines={LR.slice(0, 19)} cut={10} at={at(0.03)} at2={at(0.3)} perLine={at(0.025)} />
      <Gap h={30} />
      <Sticker delay={at(0.7)} rotate={-2} size={42} color={C.fire}>
        当たっても まだ聞いてくる
      </Sticker>
    </Center>
  );
};

const QuitCrash = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...LR.slice(14)]} at={at(0.03)} perLine={at(0.04)} fontSize={32} width={1600} title="Terminal（続き）" hot={GAME} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.08)} size={36}>
          <span style={mono0}>Ctrl-C</span> でも止まる
        </Box>
        <Sticker delay={at(0.4)} rotate={-2} size={40}>
          quit → 数にできずに落ちる
        </Sticker>
        <Sticker delay={at(0.7)} rotate={2} size={40} color={C.fire}>
          何を打っても落ちる
        </Sticker>
      </Row>
    </Center>
  );
};

const BreakCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BREAK} highlight={[34]} at={at(0.1)} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row>
        <Box d={at(0.2)} size={38} hot>
          <span style={mono0}>break</span> ＝ loop を抜ける
        </Box>
        <Box d={at(0.55)} size={38}>
          loop は <span style={mono0}>main</span> の最後 → 終わる
        </Box>
      </Row>
    </Center>
  );
};

const BreakRun = () => {
  const at = useAt();
  return (
    <Center>
      <Split lines={QR} cut={10} at={at(0.03)} at2={at(0.3)} perLine={at(0.03)} />
      <Gap h={30} />
      <Sticker delay={at(0.65)} rotate={2} size={42} color={C.fire}>
        You win! で終わる
      </Sticker>
    </Center>
  );
};

/* ---------- 4. 数でない入力 ---------- */

const Ch4 = () => <ChapterCard no="4" title="数でない入力を飛ばす" sub="match と continue" />;

const MatchParse = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} at={at(0.05)} fontSize={40} width={1760} />
      <Arrow d={at(0.25)} down />
      <CodePanel snippet={K.INVALID} highlight={[26]} at={at(0.3)} fontSize={40} width={1300} />
      <Gap h={30} />
      <Sticker delay={at(0.6)} rotate={-2} size={40}>
        expect → match
      </Sticker>
    </Center>
  );
};

const OkErr = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.INVALID}
        steps={[
          { lines: [27], at: at(0.05) },
          { lines: [28], at: at(0.45) },
        ]}
        fontSize={48}
        width={1300}
      />
      <Gap h={50} />
      <Row>
        <Box d={at(0.12)} size={36} style={{ borderColor: '#4ade80' }}>
          <span style={{ ...mono0, color: '#4ade80' }}>Ok(num)</span> → <span style={mono0}>num</span> を guess に
        </Box>
        <Box d={at(0.5)} size={36} style={{ borderColor: C.red }}>
          <span style={{ ...mono0, color: C.red }}>Err(_)</span> → 何でも合う
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.75)} rotate={2} size={38}>
        _ ＝ 中身は何でもいい
      </Sticker>
    </Center>
  );
};

const InvalidRun = () => {
  const at = useAt();
  return (
    <Center>
      <Split lines={IR} cut={10} at={at(0.03)} at2={at(0.3)} perLine={at(0.025)} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.05)} size={36}>
          <span style={mono0}>continue</span> ＝ 次の回へ
        </Box>
        <Sticker delay={at(0.6)} rotate={-2} size={40} color={C.fire}>
          foo でも落ちない
        </Sticker>
      </Row>
    </Center>
  );
};

const Final = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FINAL}
        steps={[
          { lines: [9, 10], at: at(0.08) },
          { lines: [20, 21, 22, 23], at: at(0.55) },
        ]}
        fontSize={28}
        width={1100}
        maxLines={14}
      />
      <Col>
        <Box d={at(0.15)} size={34}>
          答えの <span style={mono0}>println!</span> を消した
        </Box>
        <Sticker delay={at(0.6)} rotate={-2} size={40} color={C.fire}>
          Listing 2-6 完成
        </Sticker>
      </Col>
    </Center>
  );
};

const FinalRun = () => {
  const at = useAt();
  return (
    <Center>
      <Split lines={FR} cut={14} at={at(0.03)} at2={at(0.3)} perLine={at(0.02)} size2={24} />
      <Gap h={30} />
      <Row gap={30}>
        <Sticker delay={at(0.55)} rotate={-2} size={40}>
          答えは見えない
        </Sticker>
        <Sticker delay={at(0.7)} rotate={2} size={40} color={C.fire}>
          6 回目で当たり
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const cmds = ['cmp', 'match', 'loop', 'break', 'continue'];
  const jobs = ['比べる', '分ける', '繰り返す', '抜ける', '次の回へ'];
  return (
    <Center>
      <Row gap={24}>
        {cmds.map((c, i) => (
          <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <Box d={at(0.05 + i * 0.14)} hot size={40} style={mono0}>
              {c}
            </Box>
            <Title d={at(0.08 + i * 0.14)} size={36}>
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
          <span style={{ ...mono0, color: C.str }}>String</span> と 数
        </Box>
        <Title d={at(0.12)} size={44} color={C.dim}>
          は そのままでは比べられない
        </Title>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.4)} size={44} style={mono0}>
          trim
        </Box>
        <Box d={at(0.48)} size={44} style={mono0}>
          parse
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={44}>
          <span style={mono0}>u32</span> に変えて比べる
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
        The Rust Programming Language 第 2 章
      </Title>
      <Gap h={20} />
      <div style={{ fontFamily: mono, fontSize: 36, color: C.fn, opacity: pop(useCurrentFrame(), at(0.1)) }}>doc.rust-lang.org/book</div>
      <Gap h={70} />
      <Sticker delay={at(0.5)} size={52} color={C.fire}>
        次回：第 3 章 変数と、変えられるかどうか
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  ordering: OrderingScene,
  cmpMatch: CmpMatch,
  example: Example,
  typeError: TypeErr,
  staticType: StaticType,
  ch2: Ch2,
  convert: Convert,
  shadow: Shadow,
  trim: Trim,
  parse: Parse,
  infer: Infer,
  parseErr: ParseErr,
  convertRun: ConvertRun,
  ch3: Ch3,
  loopCode: LoopCode,
  loopRun: LoopRun,
  quitCrash: QuitCrash,
  breakCode: BreakCode,
  breakRun: BreakRun,
  ch4: Ch4,
  matchParse: MatchParse,
  okErr: OkErr,
  invalidRun: InvalidRun,
  final: Final,
  finalRun: FinalRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
