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
    <Center>
      <Seq items={["cargo build", "cargo run", "cargo test"]} d={at(0.02)} step={0.1} size={48} />
      <Gap h={70} />
      <Title d={at(0.55)} size={64}>
        最初から <span style={{ color: C.fire }}>決まったものだけ</span>？
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        Cargo に
        <br />
        <span style={{ color: C.fire }}>自分のコマンド</span>を足すには？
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
        第 14 章 Extending Cargo with Custom Commands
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

/* ---------- 1. Cargo は広げられる ---------- */

const Ch1 = () => <ChapterCard no="1" title="Cargo は広げられる" sub="subcommand" />;

const SubCmd = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={0}>
        <Box d={at(0.02)} size={64} style={mono0}>
          cargo
        </Box>
        <div style={{ width: 24 }} />
        <Box d={at(0.15)} hot size={64} style={mono0}>
          build
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={44}>
          サブコマンド
        </Box>
        <Label d={at(0.4)}>＝ Cargo の中の小さなコマンド</Label>
      </Row>
      <Gap h={30} />
      <Seq items={["build", "run", "test", "new", "install"]} d={at(0.6)} step={0.05} size={36} />
    </Center>
  );
};

const Design = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={48}>
        Cargo 自身に手を入れる
      </Ok>
      <Gap h={40} />
      <Ok d={at(0.4)} ok size={48}>
        外から新しいサブコマンドを足せる
      </Ok>
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>PATH の中にこの名前のバイナリがあれば</Label>
      <Gap h={20} />
      <Box d={at(0.08)} hot size={72} style={mono0}>
        cargo-something
      </Box>
      <Gap h={20} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <Box d={at(0.6)} size={72} style={mono0}>
        cargo something
      </Box>
      <Gap h={20} />
      <Label d={at(0.65)}>で動く</Label>
    </Center>
  );
};

const BookText = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.BOOKTEXT} steps={[{ lines: [4, 5], at: at(0.05) }, { lines: [5, 6], at: at(0.45) }]} fontSize={36} width={1700} maxLines={8} />
    </Center>
  );
};

/* ---------- 2. 身近な例：clippy と fmt ---------- */

const Ch2 = () => <ChapterCard no="2" title="身近な例：clippy と fmt" sub="cargo-clippy・cargo-fmt" />;

const BinLs = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("builtin", 0)} at={at(0.04)} perLine={at(0.08)} fontSize={48} width={1200} hot={/^cargo-/} />
      <Gap h={40} />
      <Label d={at(0.6)}>rustup が入れた、cargo- で始まるバイナリ</Label>
    </Center>
  );
};

const Listed = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("builtin", 1)} at={at(0.04)} perLine={at(0.1)} fontSize={36} width={1750} hot={/^\s+(clippy|fmt) /} />
      <Gap h={50} />
      <Row gap={24}>
        <File d={at(0.45)}>cargo-clippy</File>
        <Arrow d={at(0.5)} />
        <File d={at(0.55)} hot>cargo clippy</File>
        <div style={{ width: 30 }} />
        <File d={at(0.6)}>cargo-fmt</File>
        <Arrow d={at(0.65)} />
        <File d={at(0.7)} hot>cargo fmt</File>
      </Row>
    </Center>
  );
};

const Versions = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={[...B("builtin", 2), ...B("builtin", 3)]} at={at(0.04)} perLine={at(0.08)} fontSize={44} width={1400} hot={/^(rustfmt|clippy) /} />
      <Gap h={50} />
      <Box d={at(0.6)} hot size={44}>
        どちらも Cargo とは別のプログラム
      </Box>
    </Center>
  );
};

/* ---------- 3. 自分で作ってみる ---------- */

const Ch3 = () => <ChapterCard no="3" title="自分で作ってみる" sub="cargo-hello" />;

const NoSuch = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("make", 0)} at={at(0.04)} perLine={at(0.06)} fontSize={38} width={1650} bad={/^error/} hot={/cargo search/} />
    </Center>
  );
};

const New = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={[...B("make", 1).slice(0, 2), ...B("make", 2)]} at={at(0.04)} perLine={at(0.06)} fontSize={40} width={1500} hot={/cargo-hello|println/} />
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.4)}>名前を</Label>
        <Box d={at(0.45)} hot size={44} style={mono0}>
          cargo-
        </Box>
        <Label d={at(0.5)}>で始める</Label>
      </Row>
    </Center>
  );
};

const Install = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（入れる先は一時フォルダ）" lines={wrap(B("make", 3).slice(0, 6), 80)} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1700} hot={/Installed/} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok={false} size={34}>
          ふだんの ~/.cargo/bin
        </Ok>
        <Arrow d={at(0.55)} />
        <Ok d={at(0.6)} ok size={34}>
          一時フォルダ（画面では &lt;work&gt;）
        </Ok>
      </Row>
    </Center>
  );
};

const PathScene = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={[...B("make", 4), ...B("run", 0)]} at={at(0.04)} perLine={at(0.12)} fontSize={44} width={1400} hot={/bin\/cargo-hello$/} />
    </Center>
  );
};

const Direct = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("run", 1)} at={at(0.04)} perLine={at(0.12)} fontSize={60} width={1100} />
      <Gap h={50} />
      <Label d={at(0.5)}>ふつうのコマンドとして動く</Label>
    </Center>
  );
};

const CargoHello = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <Terminal title="さっき" lines={B("make", 0).slice(0, 2)} at={at(0.04)} perLine={at(0.04)} fontSize={36} width={800} bad={/^error/} />
      <Terminal title="いま" lines={B("run", 2)} at={at(0.35)} perLine={at(0.1)} fontSize={36} width={800} />
    </Center>
  );
};

const InList = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("run", 3)} at={at(0.04)} perLine={at(0.15)} fontSize={56} width={1100} hot={/^\s+hello$/} />
    </Center>
  );
};

const Uninstall = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={[...B("run", 4), ...B("run", 5).slice(0, 2)]} at={at(0.04)} perLine={at(0.08)} fontSize={38} width={1500} bad={/^error/} hot={/Removing/} />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={40}>
        Cargo が PATH から cargo-hello を探して動かす
      </Box>
    </Center>
  );
};

/* ---------- 4. cargo install と組み合わせる ---------- */

const Ch4 = () => <ChapterCard no="4" title="cargo install と組み合わせる" sub="extensions" />;

const Combo = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <File d={at(0.02)}>crates.io</File>
        <Arrow d={at(0.1)} />
        <File d={at(0.15)}>cargo install cargo-…</File>
        <Arrow d={at(0.3)} />
        <File d={at(0.35)}>.cargo/bin/cargo-…</File>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.55)} down />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={56} style={mono0}>
        cargo …
      </Box>
      <Gap h={20} />
      <Label d={at(0.65)}>Cargo の新しいコマンド</Label>
    </Center>
  );
};

const Convenient = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Label d={at(0.02)}>組み込み</Label>
          <Box d={at(0.05)} size={44} style={mono0}>cargo build</Box>
        </Col>
        <Title d={at(0.15)} size={64}>＝</Title>
        <Col gap={16} center>
          <Label d={at(0.2)}>入れたもの</Label>
          <Box d={at(0.25)} size={44} style={mono0}>cargo hello</Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.55)} size={40} color={C.fire}>
        super-convenient（とても便利）
      </Sticker>
    </Center>
  );
};

/* ---------- 5. 第 14 章のまとめ ---------- */

const Ch5 = () => <ChapterCard no="5" title="第 14 章のまとめ" sub="Summary" />;

const Chapter = () => {
  const at = useAt();
  const items: [string, number][] = [
    ["リリースプロファイル", 0.02],
    ["crates.io に公開", 0.15],
    ["ワークスペース", 0.28],
    ["cargo install", 0.41],
    ["カスタムコマンド", 0.6],
  ];
  return (
    <Center pb={260}>
      <Title d={at(0.01)} size={48} color={C.dim}>
        第 14 章で見たこと
      </Title>
      <Gap h={30} />
      <Col gap={14} center>
        {items.map(([t, d], i) => (
          <Box key={t} d={at(d)} hot={i === items.length - 1} size={36} style={{ padding: "10px 28px" }}>
            {t}
          </Box>
        ))}
      </Col>
    </Center>
  );
};

const Ecosystem = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={48}>Cargo</Box>
        <Title d={at(0.05)} size={48}>＋</Title>
        <Box d={at(0.08)} size={48} style={mono0}>crates.io</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={48}>コードを共有</Box>
      </Row>
      <Gap h={60} />
      <Title d={at(0.5)} size={56}>
        Rust のエコシステムを、<br />いろいろな仕事に役立つものに
      </Title>
    </Center>
  );
};

const StdLib = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Box d={at(0.02)} size={48}>標準ライブラリ</Box>
        <Label d={at(0.06)}>小さくて安定</Label>
      </Col>
      <div style={{ width: 60 }} />
      <Col gap={20} center>
        <Box d={at(0.3)} hot size={48}>クレート</Box>
        <Label d={at(0.34)}>言語とは別の歩みで</Label>
        <Seq items={["共有", "使う", "よくする"]} d={at(0.5)} step={0.06} size={36} />
      </Col>
    </Center>
  );
};

const Share = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>
        役立ったコードは、遠慮せず
      </Title>
      <Gap h={30} />
      <Box d={at(0.2)} hot size={64} style={mono0}>
        crates.io
      </Box>
      <Gap h={30} />
      <Title d={at(0.5)} size={52} color={C.dim}>
        きっと、だれかの役にも立つ
      </Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["cargo-名前", "PATH にあれば cargo 名前 で動く", 0.02],
    ["cargo --list", "一覧にも出る", 0.3],
    ["cargo install", "入れれば、すぐ使える", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 400, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={56}>
        <Code>cargo-名前</Code> のバイナリを PATH に置く
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.5)}>それだけで</Label>
        <Box d={at(0.55)} size={48} style={mono0}>
          cargo 名前
        </Box>
        <Label d={at(0.6)}>が動く</Label>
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
        次回：Box&lt;T&gt; でヒープにデータを置く（第 15 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  subcmd: SubCmd,
  design: Design,
  rule: Rule,
  booktext: BookText,
  ch2: Ch2,
  binls: BinLs,
  listed: Listed,
  versions: Versions,
  ch3: Ch3,
  nosuch: NoSuch,
  new: New,
  install: Install,
  path: PathScene,
  direct: Direct,
  cargohello: CargoHello,
  inlist: InList,
  uninstall: Uninstall,
  ch4: Ch4,
  combo: Combo,
  convenient: Convenient,
  ch5: Ch5,
  chapter: Chapter,
  ecosystem: Ecosystem,
  stdlib: StdLib,
  share: Share,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
