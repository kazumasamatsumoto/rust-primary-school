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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <File d={at(0.04)} size={52}>
        main.rs
      </File>
      <Gap h={30} />
      <Row gap={16}>
        {["fn", "fn", "struct", "fn", "enum", "fn", "fn", "const"].map((s, i) => (
          <Box key={i} d={at(0.12 + i * 0.04)} size={30} style={mono0}>
            {s}
          </Box>
        ))}
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={64} color={C.fire}>
        全部 1 つのファイル…つらい
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        モジュールは
        <br />
        <span style={{ color: C.fire }}>何のため</span>にある？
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
      <Sticker delay={at(0.2)} size={40}>
        第 7 章 Control Scope and Privacy with Modules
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

/* ---------- 1. 早見表 ---------- */

const Ch1 = () => <ChapterCard no="1" title="モジュールの早見表" sub="mod・パス・pub・use" />;

const Root = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44}>
          コンパイラ
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} hot size={48}>
          まずクレートルートを読む
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={60}>
        <Col gap={14} center>
          <Label d={at(0.4)}>ライブラリクレート</Label>
          <File d={at(0.42)} size={44}>
            src/lib.rs
          </File>
        </Col>
        <Col gap={14} center>
          <Label d={at(0.6)}>バイナリクレート</Label>
          <File d={at(0.62)} size={44}>
            src/main.rs
          </File>
        </Col>
      </Row>
    </Center>
  );
};

const Declare = () => {
  const at = useAt();
  const places: [string, number][] = [
    ["mod garden { … }", 0.45],
    ["src/garden.rs", 0.58],
    ["src/garden/mod.rs", 0.7],
  ];
  return (
    <Center>
      <Row gap={30}>
        <Label d={at(0.02)}>クレートルートで</Label>
        <Box d={at(0.05)} hot size={52} style={mono0}>
          mod garden;
        </Box>
        <Label d={at(0.15)}>＝ モジュールの宣言</Label>
      </Row>
      <Gap h={50} />
      <Title d={at(0.32)} size={40} color={C.dim}>
        中身を探す 3 か所
      </Title>
      <Gap h={24} />
      <Row gap={24}>
        {places.map(([s, d], i) => (
          <Row key={s} gap={14}>
            <Title d={at(d)} size={36} color={C.fire}>
              {i + 1}
            </Title>
            <File d={at(d)} size={36}>
              {s}
            </File>
          </Row>
        ))}
      </Row>
    </Center>
  );
};

const Sub = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <File d={at(0.04)} size={44}>
          src/garden.rs
        </File>
        <Label d={at(0.08)}>の中で</Label>
        <Box d={at(0.12)} hot size={48} style={mono0}>
          mod vegetables;
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.45)} size={40} color={C.dim}>
        親の名前のフォルダ src/garden/ の中を探す
      </Title>
      <Gap h={24} />
      <Row gap={24}>
        <File d={at(0.6)} size={36}>
          {"mod vegetables { … }"}
        </File>
        <File d={at(0.66)} size={36}>
          src/garden/vegetables.rs
        </File>
        <File d={at(0.72)} size={36}>
          src/garden/vegetables/mod.rs
        </File>
      </Row>
    </Center>
  );
};

const Paths = () => {
  const at = useAt();
  const parts = ["crate", "garden", "vegetables", "Asparagus"];
  return (
    <Center>
      <Title d={at(0.02)} size={48}>
        パス ＝ コードの場所を表す名前
      </Title>
      <Gap h={60} />
      <Row gap={10}>
        {parts.map((p, i) => (
          <Row key={p} gap={10}>
            {i > 0 && (
              <Title d={at(0.4 + i * 0.08)} size={52} color={C.fire}>
                <span style={mono0}>::</span>
              </Title>
            )}
            <Box d={at(0.4 + i * 0.08)} hot={i === parts.length - 1} size={44} style={mono0}>
              {p}
            </Box>
          </Row>
        ))}
      </Row>
    </Center>
  );
};

const Privacy = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44}>
          モジュールの中
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={44} style={{ borderColor: C.red }}>
          親から見て、はじめは<span style={{ color: C.red }}>非公開</span>
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.4)} hot size={44} style={mono0}>
            pub mod garden
          </Box>
          <Label d={at(0.44)}>モジュールを公開</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.7)} hot size={44} style={mono0}>
            pub struct …
          </Box>
          <Label d={at(0.74)}>中のものも、それぞれ pub</Label>
        </Col>
      </Row>
    </Center>
  );
};

const UseKw = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={40} style={mono0}>
        use crate::garden::vegetables::Asparagus;
      </Box>
      <Gap h={40} />
      <Arrow d={at(0.4)} down />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.6)} hot size={52} style={mono0}>
          Asparagus
        </Box>
        <Title d={at(0.65)} size={44}>
          だけで使える
        </Title>
      </Row>
    </Center>
  );
};

/* ---------- 2. backyard ---------- */

const Ch2 = () => <ChapterCard no="2" title="backyard で確かめる" sub="3 つのファイル、1 つのクレート" />;

const Files = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.TREE_FILES} highlight={[61, 62, 63, 64, 65]} at={at(0.35)} fontSize={36} width={760} />
      <Terminal lines={B("backyard", 1)} at={at(0.1)} perLine={at(0.05)} fontSize={34} width={640} hot={/\.rs$/} />
    </Center>
  );
};

const MainRs = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MAIN}
        steps={[
          { lines: [3], at: at(0.2) },
          { lines: [1], at: at(0.5) },
          { lines: [6, 7], at: at(0.75) },
        ]}
        fontSize={42}
        width={1300}
      />
    </Center>
  );
};

const GardenVeg = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.GARDEN} highlight={[1]} at={at(0.1)} fontSize={42} width={1200} />
      <Gap h={40} />
      <CodePanel snippet={K.VEG} highlight={[2]} at={at(0.55)} fontSize={42} width={1200} />
    </Center>
  );
};

const Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("backyard", 2)} at={at(0.04)} perLine={at(0.06)} fontSize={38} width={1500} hot={/^I'm growing/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.45)} size={40}>
          3 つのファイル
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>
          1 つのクレート
        </Box>
      </Row>
    </Center>
  );
};

const Private = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.VEG_PRIV} highlight={[2]} at={at(0.04)} fontSize={34} width={1500} />
      <Gap h={24} />
      <Terminal lines={B("private", 0).slice(0, 7)} at={at(0.25)} perLine={at(0.03)} fontSize={30} width={1500} bad={/^error/} />
    </Center>
  );
};

/* ---------- 3. restaurant ---------- */

const Ch3 = () => <ChapterCard no="3" title="レストランを分ける" sub="mod の中に mod" />;

const Foh = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        レストラン
      </Title>
      <Gap h={40} />
      <Row gap={60}>
        <Frame d={at(0.1)} color={C.gold} title="front of house（表）">
          <Col gap={16} center>
            <Box d={at(0.2)} size={36}>
              お客さんのいるところ
            </Box>
            <Box d={at(0.28)} size={36}>
              席に案内・注文を受ける
            </Box>
          </Col>
        </Frame>
        <Frame d={at(0.55)} color={C.fire} title="back of house（裏）">
          <Col gap={16} center>
            <Box d={at(0.62)} size={36}>
              厨房
            </Box>
            <Box d={at(0.7)} size={36}>
              料理・皿洗い・事務
            </Box>
          </Col>
        </Frame>
      </Row>
    </Center>
  );
};

const L701 = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={B("restaurant", 0).slice(0, 2)} at={at(0.04)} perLine={at(0.05)} fontSize={28} width={640} hot={/library/} />
      <CodePanel snippet={K.L701} highlight={[3, 5, 9, 11, 13]} at={at(0.6)} fontSize={28} width={820} maxLines={15} />
    </Center>
  );
};

const ModBody = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L701}
        steps={[
          { lines: [1, 15], at: at(0.08) },
          { lines: [2, 8], at: at(0.35) },
        ]}
        fontSize={28}
        width={820}
        maxLines={15}
      />
      <Col gap={20}>
        <Label d={at(0.45)}>モジュールに置けるもの</Label>
        {["関数", "構造体", "列挙型", "定数", "トレイト", "モジュール"].map((s, i) => (
          <Box key={s} d={at(0.5 + i * 0.03)} size={30} style={{ padding: "14px 28px" }}>
            {s}
          </Box>
        ))}
      </Col>
    </Center>
  );
};

const Group = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        関係あるものをまとめて、名前を付ける
      </Box>
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={14} center>
          <Label d={at(0.35)}>読む人</Label>
          <Box d={at(0.38)} size={40}>
            まとまりごとに探せる
          </Box>
        </Col>
        <Col gap={14} center>
          <Label d={at(0.65)}>足す人</Label>
          <Box d={at(0.68)} size={40}>
            どこに書けばいいかわかる
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const Build = () => {
  const at = useAt();
  const log = B("restaurant", 1);
  const lines = [...log.slice(0, 7), "  …", ...log.slice(-2)];
  return (
    <Center>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1400} hot={/generated 5 warnings|Finished/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.6)} size={40}>
          ビルドは通る
        </Box>
        <Box d={at(0.7)} hot size={40}>
          警告 5 つ：関数がどこからも使われていない
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. モジュールツリー ---------- */

const Ch4 = () => <ChapterCard no="4" title="モジュールツリー" sub="根っこは crate" />;

const CrateMod = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16}>
          <File d={at(0.04)} size={40}>
            src/main.rs
          </File>
          <File d={at(0.08)} size={40}>
            src/lib.rs
          </File>
        </Col>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={40}>
          中身が、モジュール
        </Box>
        <Box d={at(0.45)} hot size={52} style={mono0}>
          crate
        </Box>
      </Row>
      <Gap h={60} />
      <Title d={at(0.7)} size={44}>
        モジュールの木の<span style={{ color: C.fire }}>根っこ</span> ＝ クレートルート
      </Title>
    </Center>
  );
};

const Tree = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.TREE}
        steps={[
          { lines: [156], at: at(0.25) },
          { lines: [157, 158], at: at(0.55) },
        ]}
        fontSize={34}
        width={1000}
      />
    </Center>
  );
};

const Family = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.fire} title="front_of_house">
        <Row gap={40}>
          <Box d={at(0.08)} hot size={40} style={mono0}>
            hosting
          </Box>
          <Title d={at(0.15)} size={40} color={C.gold}>
            兄弟
          </Title>
          <Box d={at(0.1)} hot size={40} style={mono0}>
            serving
          </Box>
        </Row>
      </Frame>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={40}>
          A が B の中
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={40}>
          A は B の子
        </Box>
        <Box d={at(0.7)} hot size={40}>
          B は A の親
        </Box>
      </Row>
    </Center>
  );
};

const Fs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={14} center>
          <Label d={at(0.04)}>パソコン</Label>
          <Box d={at(0.06)} size={44}>
            フォルダ → ファイル
          </Box>
        </Col>
        <Title d={at(0.2)} size={60} color={C.fire}>
          ≒
        </Title>
        <Col gap={14} center>
          <Label d={at(0.25)}>Rust</Label>
          <Box d={at(0.28)} hot size={44}>
            モジュール → コード
          </Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.6)} size={44}>
        モジュールでコードを整理する
      </Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["mod", "宣言。中身は { } か別のファイル", 0.04],
    ["pub", "はじめは非公開、pub で公開", 0.4],
    ["use", "長いパスの近道", 0.75],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={44} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={46}>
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
      <Box d={at(0.04)} hot size={52}>
        関係あるコードをまとめて、名前を付ける
      </Box>
      <Gap h={40} />
      <Box d={at(0.45)} hot size={52}>
        外に見せるか（pub）、隠すかを決める
      </Box>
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
        The Rust Programming Language 第 7 章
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
        次回：パスでモジュールの中のものを呼ぶ
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  root: Root,
  declare: Declare,
  sub: Sub,
  paths: Paths,
  privacy: Privacy,
  useKw: UseKw,
  ch2: Ch2,
  files: Files,
  mainRs: MainRs,
  gardenVeg: GardenVeg,
  run: Run,
  private: Private,
  ch3: Ch3,
  foh: Foh,
  l701: L701,
  modBody: ModBody,
  group: Group,
  build: Build,
  ch4: Ch4,
  crateMod: CrateMod,
  tree: Tree,
  family: Family,
  fs: Fs,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
