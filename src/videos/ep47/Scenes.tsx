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

const P = (k: keyof typeof LOGS, i: number, idx: number[]) => idx.map((j) => LOGS[k][i][j]);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row>
      <Box d={at(0.02)} size={52} style={mono0}>
        lib.rs
      </Box>
      <Arrow d={at(0.3)} />
      <Col gap={24} center>
        <Box d={at(0.5)} hot size={40} style={mono0}>
          crate A
        </Box>
        <Box d={at(0.56)} hot size={40} style={mono0}>
          crate B
        </Box>
        <Box d={at(0.62)} hot size={40} style={mono0}>
          crate C
        </Box>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        関係するいくつものパッケージを
        <br />
        <span style={{ color: C.fire }}>まとめて扱う</span>には？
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
        第 14 章 Cargo Workspaces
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

/* ---------- 1. ワークスペースを作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="ワークスペースを作る" sub="[workspace]" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="ワークスペース">
        <Row gap={30}>
          <File d={at(0.08)} size={36}>package</File>
          <File d={at(0.12)} size={36}>package</File>
          <File d={at(0.16)} size={36}>package</File>
        </Row>
      </Frame>
      <Gap h={50} />
      <Row gap={24}>
        <Label d={at(0.4)}>共有する：</Label>
        <File d={at(0.45)} hot>Cargo.lock</File>
        <File d={at(0.6)} hot>target/</File>
      </Row>
    </Center>
  );
};

const Plan = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="add">
        <Row gap={30}>
          <Col gap={12} center>
            <File d={at(0.2)} size={40}>adder</File>
            <Label d={at(0.22)}>バイナリ</Label>
          </Col>
          <Arrow d={at(0.5)} />
          <Col gap={12} center>
            <File d={at(0.4)} hot size={40}>add_one</File>
            <Label d={at(0.42)}>ライブラリ</Label>
          </Col>
        </Row>
      </Frame>
      <Gap h={30} />
      <Label d={at(0.6)}>adder が add_one を使う</Label>
    </Center>
  );
};

const WsToml = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.WSTOML} steps={[{ lines: [1], at: at(0.2) }, { lines: [2], at: at(0.55) }]} fontSize={52} width={1000} />
      <Gap h={50} />
      <Row gap={24}>
        <Ok d={at(0.25)} ok={false} size={38}>
          [package] はない
        </Ok>
        <Box d={at(0.6)} size={38}>
          resolver は一番新しい <Code>"3"</Code>
        </Box>
      </Row>
    </Center>
  );
};

const CargoNew = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("ws", 2, [0, 1, 2])} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} hot={/Adding/} />
      <Gap h={24} />
      <Terminal title="手元の出力" lines={B("ws", 3)} at={at(0.45)} perLine={at(0.05)} fontSize={34} width={1500} hot={/members/} />
    </Center>
  );
};

const Tree = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <Terminal title="手元の出力（add の中身。.git などは省略）" lines={P("ws", 5, range(1, 9))} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={900} hot={/target/} />
      <Col gap={30}>
        <Box d={at(0.4)} hot size={38}>
          target は一番上に 1 つ
        </Box>
        <Ok d={at(0.65)} ok={false} size={38}>
          adder の中にはない
        </Ok>
      </Col>
    </Center>
  );
};

const Shared = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Label d={at(0.02)}>target が別々だと</Label>
        <Row gap={20}>
          <Frame d={at(0.06)} color={C.red} title="A/target">
            <File d={at(0.1)} size={32}>B をコンパイル</File>
          </Frame>
          <Frame d={at(0.14)} color={C.red} title="C/target">
            <File d={at(0.18)} size={32}>B をコンパイル</File>
          </Frame>
        </Row>
      </Col>
      <Arrow d={at(0.5)} />
      <Col gap={20} center>
        <Label d={at(0.55)}>共有すれば</Label>
        <Frame d={at(0.6)} color="#4ade80" title="target">
          <File d={at(0.65)} hot size={32}>B は 1 回だけ</File>
        </Frame>
      </Col>
    </Center>
  );
};

/* ---------- 2. クレートどうしをつなぐ ---------- */

const Ch2 = () => <ChapterCard no="2" title="クレートどうしをつなぐ" sub="path dependency" />;

const AddOne = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("ws", 6, [0, 1, 2])} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} hot={/Adding/} />
      <Gap h={24} />
      <Terminal title="手元の出力" lines={B("ws", 7)} at={at(0.35)} perLine={at(0.05)} fontSize={34} width={1500} hot={/members/} />
      <Gap h={30} />
      <Label d={at(0.65)}>手元では名前の順（本では ["adder", "add_one"]）</Label>
    </Center>
  );
};

const AddOneLib = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.ADDONE} steps={[{ lines: [1], at: at(0.15) }, { lines: [2], at: at(0.5) }]} fontSize={52} width={1200} />
    </Center>
  );
};

const PathDep = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Box d={at(0.02)} size={40}>
        同じワークスペースでも、頼り合うとは決めつけない
      </Box>
      <Gap h={50} />
      <CodePanel snippet={K.PATHDEP} steps={[{ lines: [7], at: at(0.45) }]} fontSize={48} width={1200} />
    </Center>
  );
};

const MainRs = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.MAIN} steps={[{ lines: [3], at: at(0.2) }]} fontSize={36} width={1600} />
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.45)} size={38} style={mono0}>
          add_one::
        </Box>
        <Label d={at(0.48)}>クレート</Label>
        <Box d={at(0.6)} hot size={38} style={mono0}>
          add_one(num)
        </Box>
        <Label d={at(0.63)}>関数</Label>
      </Row>
    </Center>
  );
};

const Build = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（add で）" lines={B("ws", 10)} at={at(0.05)} perLine={at(0.08)} fontSize={34} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <File d={at(0.5)}>add_one</File>
        <Arrow d={at(0.55)} />
        <File d={at(0.6)}>adder</File>
      </Row>
    </Center>
  );
};

const RunP = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力" lines={B("ws", 11)} at={at(0.25)} perLine={at(0.06)} fontSize={36} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.05)} hot size={42} style={mono0}>
          -p
        </Box>
        <Label d={at(0.08)}>どのパッケージを動かすか</Label>
      </Row>
    </Center>
  );
};

const FromSub = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（cargo clean のあと）" lines={[...B("ws", 13), ...B("ws", 14)]} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok size={38}>
          出来たものは add/target へ
        </Ok>
        <Ok d={at(0.7)} ok={false} size={38}>
          add/adder/target はできない
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 3. 外のクレートを使う ---------- */

const Ch3 = () => <ChapterCard no="3" title="外のクレートを使う" sub="Cargo.lock は 1 つ" />;

const RandDep = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.RANDDEP} steps={[{ lines: [7], at: at(0.05) }]} fontSize={40} width={1100} />
      <Gap h={30} />
      <Terminal title="手元の出力（cargo build の一部）" lines={P("rand", 1, [0, 16, 17, 18, 26, 27])} at={at(0.3)} perLine={at(0.05)} fontSize={30} width={1500} hot={/rand v/} />
    </Center>
  );
};

const OneLock = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力" lines={[...B("rand", 3), ...B("rand", 2)]} at={at(0.04)} perLine={at(0.06)} fontSize={36} width={1300} hot={/\.\/Cargo\.lock/} />
      <Gap h={40} />
      <Box d={at(0.5)} hot size={40}>
        どのクレートも、同じ版の依存を使う
      </Box>
    </Center>
  );
};

const NoRand = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.USERAND} steps={[{ lines: [2], at: at(0.05) }]} fontSize={40} width={1100} />
      <Gap h={30} />
      <Terminal title="手元の出力（一部）" lines={P("rand", 4, [0, 9, 10, 11, 12, 13, 14])} at={at(0.25)} perLine={at(0.04)} fontSize={30} width={1500} bad={/no external crate/} />
    </Center>
  );
};

const FixRand = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（adder/Cargo.toml の依存）" lines={P("rand", 5, [0, 5, 6, 7])} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={1400} hot={/^rand/} />
      <Gap h={20} />
      <Terminal title="手元の出力（cargo build の最後と、Cargo.lock の rand の数）" lines={[...P("rand", 6, [0, 18]), ...B("rand", 8)]} at={at(0.3)} perLine={at(0.06)} fontSize={30} width={1400} hot={/^1$/} />
    </Center>
  );
};

/* ---------- 4. テストと公開 ---------- */

const Ch4 = () => <ChapterCard no="4" title="テストと公開" sub="cargo test -p" />;

const TestCode = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.TEST} steps={[{ lines: [9, 10, 11], at: at(0.2) }]} fontSize={30} width={1100} maxLines={13} />
    </Center>
  );
};

const CargoTest = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("test", 0, [0, 4, 5, 6, 8, 9, 11, 12])} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1700} hot={/Doc-tests|\.\.\. ok|Running unittests/} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok size={36}>
          add_one：1 つ通る
        </Ok>
        <Box d={at(0.6)} size={36}>
          adder：0 個
        </Box>
        <Box d={at(0.7)} size={36}>
          説明書の例：0 個
        </Box>
      </Row>
    </Center>
  );
};

const TestP = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("test", 1, [0, 3, 4, 6, 7])} at={at(0.04)} perLine={at(0.08)} fontSize={34} width={1300} hot={/\.\.\. ok/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={38}>
        adder のテストは動かない
      </Ok>
    </Center>
  );
};

const Publish = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={48}>
        crates.io には、クレートを 1 つずつ
      </Box>
      <Gap h={50} />
      <Box d={at(0.5)} hot size={52} style={mono0}>
        cargo publish -p add_one
      </Box>
      <Gap h={20} />
      <Label d={at(0.55)}>（本文の説明。手元では公開していない）</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["[workspace]", "members にパッケージを並べる", 0.02],
    ["Cargo.lock", "一番上に 1 つ。依存の版をそろえる", 0.2],
    ["target/", "一番上に 1 つ。むだにコンパイルしない", 0.38],
    ["path", "クレートどうしをつなぐ", 0.6],
    ["-p", "1 つを選んで run・test", 0.75],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 320, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={42}>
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
        ワークスペースにまとめる
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38}>
          依存の版と出力を共有
        </Box>
        <Box d={at(0.55)} size={38}>
          <Code>-p</Code> で 1 つを選ぶ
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
        次回：cargo install でバイナリを入れる（第 14 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  what: What,
  plan: Plan,
  wstoml: WsToml,
  cargonew: CargoNew,
  tree: Tree,
  shared: Shared,
  ch2: Ch2,
  addone: AddOne,
  addonelib: AddOneLib,
  pathdep: PathDep,
  mainrs: MainRs,
  build: Build,
  runp: RunP,
  fromsub: FromSub,
  ch3: Ch3,
  randdep: RandDep,
  onelock: OneLock,
  norand: NoRand,
  fixrand: FixRand,
  ch4: Ch4,
  testcode: TestCode,
  cargotest: CargoTest,
  testp: TestP,
  publish: Publish,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
