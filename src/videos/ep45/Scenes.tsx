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

/** cargo test の記録から、コマンドと「running 1 test」からの 2 行だけを出す（字は変えない） */
const testPart = (k: keyof typeof LOGS) => {
  const log = L(k);
  const i = log.findIndex((l) => /^running 1 test/.test(l));
  return [log[0], log[i], log[i + 1]];
};
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

const PROF = /`(dev|release)` profile/;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={40} center>
        <Box d={at(0.02)} size={56} style={mono0}>
          cargo build
        </Box>
        <Box d={at(0.25)} hot size={56} style={mono0}>
          cargo build --release
        </Box>
      </Col>
      <Gap h={60} />
      <Title d={at(0.55)} size={56}>
        同じコードを、<span style={{ color: C.fire }}>2 通り</span>にビルド
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        <span style={mono0}>cargo build</span> と <span style={mono0}>--release</span>
        <br />
        <span style={{ color: C.fire }}>何が違う？</span>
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
        第 14 章 Customizing Builds with Release Profiles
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

/* ---------- 1. 2 つのプロファイル ---------- */

const Ch1 = () => <ChapterCard no="1" title="2 つのプロファイル" sub="dev and release" />;

const Profile = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={72} color={C.gold}>
        リリースプロファイル
      </Title>
      <Gap h={16} />
      <Label d={at(0.05)}>release profiles</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.25)} size={38}>
          コンパイルの設定をまとめた、用意済みの組
        </Box>
      </Row>
      <Gap h={30} />
      <Ok d={at(0.65)} ok size={38}>
        組ごとに、別々に変えられる
      </Ok>
    </Center>
  );
};

const Two = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={40}>
        <Row gap={30}>
          <Box d={at(0.15)} size={44} style={{ ...mono0, minWidth: 620, textAlign: "center" }}>
            cargo build
          </Box>
          <Arrow d={at(0.2)} />
          <Box d={at(0.24)} hot size={52} style={mono0}>
            dev
          </Box>
        </Row>
        <Row gap={30}>
          <Box d={at(0.5)} size={44} style={{ ...mono0, minWidth: 620, textAlign: "center" }}>
            cargo build --release
          </Box>
          <Arrow d={at(0.55)} />
          <Box d={at(0.6)} hot size={52} style={mono0}>
            release
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const Defaults = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Box d={at(0.02)} hot size={56} style={mono0}>
          dev
        </Box>
        <Box d={at(0.08)} size={38}>
          開発中に向いた初期値
        </Box>
      </Col>
      <Col gap={20} center>
        <Box d={at(0.35)} hot size={56} style={mono0}>
          release
        </Box>
        <Box d={at(0.42)} size={38}>
          配るときに向いた初期値
        </Box>
      </Col>
    </Center>
  );
};

const BookOut = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.BOOKOUT} steps={[{ lines: [24], at: at(0.4) }, { lines: [26], at: at(0.65) }]} fontSize={36} width={1500} />
    </Center>
  );
};

const MyOut = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力" lines={[...B("build", 0), ...B("build", 1), ...B("build", 2)].filter((l) => !/^note:/.test(l))} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={PROF} />
      <Gap h={20} />
      <Label d={at(0.1)}>cargo new の note の行は省略</Label>
    </Center>
  );
};

const Brackets = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["dev", "[unoptimized + debuginfo]", "最適化なし（＋デバッグ用の情報）", 0.1],
    ["release", "[optimized]", "最適化あり", 0.5],
  ];
  return (
    <Center>
      <Col gap={50}>
        {rows.map(([p, b, ja, d]) => (
          <Row key={p} gap={24}>
            <Box d={at(d)} hot size={40} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>
              {p}
            </Box>
            <Box d={at(d + 0.05)} size={38} style={mono0}>
              {b}
            </Box>
            <Arrow d={at(d + 0.1)} />
            <Title d={at(d + 0.12)} size={40}>
              {ja}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Target = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal title="手元の出力" lines={B("build", 3)} at={at(0.04)} perLine={at(0.04)} fontSize={40} width={520} hot={/^(debug|release)$/} />
      <Col gap={24}>
        <Row gap={20}>
          <File d={at(0.3)}>target/debug</File>
          <Label d={at(0.32)}>← cargo build</Label>
        </Row>
        <Row gap={20}>
          <File d={at(0.5)} hot>
            target/release
          </File>
          <Label d={at(0.52)}>← --release</Label>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 2. opt-level ---------- */

const Ch2 = () => <ChapterCard no="2" title="opt-level" sub="optimization level" />;

const NoSection = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <File d={at(0.02)}>Cargo.toml</File>
        <Title d={at(0.06)} size={44}>
          に
        </Title>
        <Box d={at(0.1)} size={40} style={mono0}>
          [profile.*]
        </Box>
        <Title d={at(0.14)} size={44}>
          の節がない
        </Title>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <Box d={at(0.55)} hot size={44}>
        どのプロファイルも初期値で動く
      </Box>
    </Center>
  );
};

const DefaultVals = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.DEFAULTS} steps={[{ lines: [41], at: at(0.3) }, { lines: [44], at: at(0.6) }]} fontSize={44} width={1000} />
    </Center>
  );
};

const OptLevel = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={44} style={mono0}>
          opt-level
        </Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={40}>
          最適化をどれだけかけるか
        </Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.3)}>最適化 ＝ 速く動くようにコードを作り変えること</Label>
      <Gap h={40} />
      <Seq items={["0", "1", "2", "3"]} d={at(0.6)} step={0.05} size={48} />
    </Center>
  );
};

const Tradeoff = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40}>
          最適化を増やす
        </Box>
        <Arrow d={at(0.1)} />
        <Col gap={20}>
          <Ok d={at(0.15)} ok size={38}>
            できたものは速く動く
          </Ok>
          <Ok d={at(0.3)} ok={false} size={38}>
            コンパイルに時間がかかる
          </Ok>
        </Col>
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={56} color={C.gold}>
        速さと待ち時間の取り引き
      </Title>
    </Center>
  );
};

const Dev0 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={38}>
          開発中
        </Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={38}>
          何度もコンパイルする
        </Box>
      </Row>
      <Gap h={30} />
      <Box d={at(0.3)} size={38}>
        遅く動いてもいい、早くコンパイルしたい
      </Box>
      <Gap h={50} />
      <Box d={at(0.7)} hot size={52} style={mono0}>
        dev: opt-level = 0
      </Box>
    </Center>
  );
};

const Release3 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={38}>
          コンパイルは 1 回
        </Box>
        <Title d={at(0.2)} size={44}>
          でも
        </Title>
        <Box d={at(0.25)} size={38}>
          プログラムは何度も動かす
        </Box>
      </Row>
      <Gap h={50} />
      <Box d={at(0.7)} hot size={52} style={mono0}>
        release: opt-level = 3
      </Box>
    </Center>
  );
};

/* ---------- 3. 初期値を上書きする ---------- */

const Ch3 = () => <ChapterCard no="3" title="初期値を上書きする" sub="overriding defaults" />;

const Override = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.OVERRIDE} steps={[{ lines: [65], at: at(0.3) }, { lines: [66], at: at(0.6) }]} fontSize={52} width={900} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} size={38} style={mono0}>
          0
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={38} style={mono0}>
          1
        </Box>
      </Row>
    </Center>
  );
};

const Subset = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok size={40}>
        書いたところだけ上書き（opt-level）
      </Ok>
      <Gap h={40} />
      <Box d={at(0.5)} size={40}>
        ほかの設定は dev の初期値のまま
      </Box>
    </Center>
  );
};

const Tried = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力" lines={B("override", 0)} at={at(0.04)} perLine={at(0.03)} fontSize={34} width={900} hot={/^\[profile\.dev\]|^opt-level/} />
    </Center>
  );
};

const Rebuilt = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（足す前）" lines={B("build", 1)} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1500} hot={PROF} />
      <Gap h={30} />
      <Terminal title="手元の出力（足した後）" lines={B("override", 1)} at={at(0.35)} perLine={at(0.04)} fontSize={30} width={1500} hot={PROF} />
    </Center>
  );
};

const Keep = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={44} style={mono0}>
          [optimized + <span style={{ color: C.gold }}>debuginfo</span>]
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} size={38}>
          書かなかった設定
        </Box>
        <Arrow d={at(0.4)} />
        <Ok d={at(0.45)} ok size={38}>
          dev の初期値のまま
        </Ok>
      </Row>
    </Center>
  );
};

const Level1 = () => {
  const at = useAt();
  const items: [string, string, boolean, number][] = [
    ["0", "dev の初期値", false, 0.02],
    ["1", "上書きした値", true, 0.2],
    ["3", "release の初期値", false, 0.38],
  ];
  return (
    <Center>
      <Row gap={50}>
        {items.map(([v, ja, hot, d]) => (
          <Col key={v} gap={16} center>
            <Box d={at(d)} hot={hot} size={64} style={mono0}>
              {v}
            </Box>
            <Label d={at(d + 0.03)}>{ja}</Label>
          </Col>
        ))}
      </Row>
      <Gap h={50} />
      <Title d={at(0.65)} size={52}>
        その<span style={{ color: C.fire }}>間</span>を取った最適化
      </Title>
    </Center>
  );
};

const Independent = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（足した後）" lines={B("override", 2)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={PROF} />
      <Gap h={50} />
      <Ok d={at(0.5)} ok size={40}>
        プロファイルは、それぞれ別々に設定される
      </Ok>
    </Center>
  );
};

const Run = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（足した後）" lines={B("override", 3)} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1500} hot={/`dev` profile|^Hello/} />
    </Center>
  );
};

const Docs = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        設定できる項目と初期値の一覧
      </Title>
      <Gap h={50} />
      <Box d={at(0.4)} size={36} style={mono0}>
        doc.rust-lang.org/cargo/reference/profiles.html
      </Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["cargo build", "dev", 0.02],
    ["--release", "release", 0.2],
    ["opt-level", "0（dev）と 3（release）", 0.4],
    ["[profile.*]", "Cargo.toml で上書き", 0.6],
  ];
  return (
    <Center>
      <Col gap={24}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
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
      <Title d={at(0.06)} size={80}>
        使うプロファイルが違う
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={38}>
          <Code>dev</Code>：早くコンパイル
        </Box>
        <Box d={at(0.55)} hot size={38}>
          <Code>release</Code>：速く動く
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
        The Rust Programming Language 第 14 章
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
        次回：クレートを crates.io に公開する（第 14 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  profile: Profile,
  two: Two,
  defaults: Defaults,
  bookout: BookOut,
  myout: MyOut,
  brackets: Brackets,
  target: Target,
  ch2: Ch2,
  nosection: NoSection,
  defaultvals: DefaultVals,
  optlevel: OptLevel,
  tradeoff: Tradeoff,
  dev0: Dev0,
  release3: Release3,
  ch3: Ch3,
  override: Override,
  subset: Subset,
  tried: Tried,
  rebuilt: Rebuilt,
  keep: Keep,
  level1: Level1,
  independent: Independent,
  run: Run,
  docs: Docs,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
