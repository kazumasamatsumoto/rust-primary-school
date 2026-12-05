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


/** cargo install ripgrep の記録（ダウンロード・コンパイルの行の数を数えるのに使う。字は変えない） */
const INSTALL = B("install", 1);
const compiled = INSTALL.filter((l) => /^\s+Compiling /.test(l));

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Box d={at(0.02)} size={52} style={mono0}>
          crates.io
        </Box>
        <Label d={at(0.06)}>だれかが作った道具</Label>
      </Col>
      <Arrow d={at(0.4)} />
      <Col gap={20} center>
        <Box d={at(0.5)} hot size={52}>
          自分のパソコン
        </Box>
        <Label d={at(0.54)}>で使いたい</Label>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        crates.io の道具を
        <br />
        <span style={{ color: C.fire }}>手元で使う</span>には？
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
        第 14 章 Installing Binaries with cargo install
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

/* ---------- 1. cargo install とは ---------- */

const Ch1 = () => <ChapterCard no="1" title="cargo install とは" sub="binary target" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={64} style={mono0}>
        cargo install &lt;クレート&gt;
      </Box>
      <Gap h={50} />
      <Row gap={24}>
        <File d={at(0.3)}>crates.io</File>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={40}>ダウンロード・コンパイル</Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={40}>手元で使える</Box>
      </Row>
    </Center>
  );
};

const NotSystem = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={48}>
        OS のパッケージ管理の代わり
      </Ok>
      <Gap h={40} />
      <Ok d={at(0.45)} ok size={48}>
        Rust の開発者が、共有された道具を手軽に入れる
      </Ok>
    </Center>
  );
};

const BinTarget = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>
        入れられるのは <span style={{ color: C.gold }}>バイナリターゲット</span> があるものだけ
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <File d={at(0.4)}>src/main.rs</File>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} hot size={44}>
          動くプログラム
        </Box>
      </Row>
    </Center>
  );
};

const LibTarget = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <File d={at(0.02)}>src/lib.rs</File>
        <Arrow d={at(0.06)} />
        <Col gap={16}>
          <Ok d={at(0.1)} ok={false} size={40}>
            それだけでは動かない
          </Ok>
          <Ok d={at(0.3)} ok size={40}>
            ほかのプログラムに組み込む
          </Ok>
        </Col>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Label d={at(0.6)}>どちらがあるかは</Label>
        <File d={at(0.65)} hot>README</File>
        <Label d={at(0.68)}>にたいてい書いてある</Label>
      </Row>
    </Center>
  );
};

const BinRoot = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Label d={at(0.02)}>インストール先</Label>
        <Box d={at(0.05)} size={44} style={mono0}>
          &lt;root&gt;/bin
        </Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.4)}>rustup で入れて、設定を変えていなければ</Label>
      <Gap h={20} />
      <Box d={at(0.5)} hot size={64} style={mono0}>
        $HOME/.cargo/bin
      </Box>
    </Center>
  );
};

/* ---------- 2. ripgrep を入れる ---------- */

const Ch2 = () => <ChapterCard no="2" title="ripgrep を入れる" sub="cargo install ripgrep" />;

const Ripgrep = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <File d={at(0.02)} size={48}>grep</File>
        <Arrow d={at(0.08)} />
        <Col gap={10} center>
          <File d={at(0.12)} hot size={48}>ripgrep</File>
          <Label d={at(0.16)}>Rust で作った grep</Label>
        </Col>
      </Row>
      <Gap h={30} />
      <Label d={at(0.3)}>ファイルの中から、合う行を探す道具</Label>
      <Gap h={50} />
      <Terminal title="Terminal" lines={[B("install", 1)[0]]} at={at(0.6)} perLine={at(0.02)} fontSize={48} width={1100} />
    </Center>
  );
};

const BookOut = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.BOOKOUT} steps={[{ lines: [35, 37], at: at(0.15) }, { lines: [40], at: at(0.4) }, { lines: [41], at: at(0.7) }]} fontSize={34} width={1500} maxLines={10} />
    </Center>
  );
};

const RootEnv = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元で録ったときの最初の 1 行" lines={B("install", 0)} at={at(0.4)} perLine={at(0.04)} fontSize={44} width={1300} hot={/CARGO_INSTALL_ROOT/} />
      <Gap h={50} />
      <Row gap={24}>
        <Ok d={at(0.05)} ok={false} size={36}>
          ふだんの ~/.cargo/bin
        </Ok>
        <Arrow d={at(0.2)} />
        <Ok d={at(0.25)} ok size={36}>
          一時フォルダ（画面では &lt;work&gt;）
        </Ok>
      </Row>
    </Center>
  );
};

const Download = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（はじめの部分）" lines={[...INSTALL.slice(0, 5), ...INSTALL.slice(8, 11), "..."]} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1300} hot={/ripgrep v16/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={36} style={mono0}>
          手元 v16.0.0
        </Box>
        <Box d={at(0.4)} size={36} style={mono0}>
          本 v14.1.1
        </Box>
        <Box d={at(0.7)} size={36}>
          頼っているクレートも一緒に
        </Box>
      </Row>
    </Center>
  );
};

const Compile = () => {
  const at = useAt();
  const fin = INSTALL.findIndex((l) => /Finished/.test(l));
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（コンパイルの終わり）" lines={["...", ...INSTALL.slice(fin - 5, fin + 1)]} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1500} hot={/release/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} size={38}>
          Compiling が {compiled.length} 行
        </Box>
        <Box d={at(0.55)} hot size={38} style={mono0}>
          release
        </Box>
        <Label d={at(0.58)}>最適化つき</Label>
      </Row>
    </Center>
  );
};

const Installed = () => {
  const at = useAt();
  const fin = INSTALL.findIndex((l) => /Finished/.test(l));
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（最後の部分）" lines={INSTALL.slice(fin + 1, fin + 3)} at={at(0.04)} perLine={at(0.1)} fontSize={36} width={1500} hot={/Installing/} />
      <Gap h={50} />
      <Row gap={24}>
        <Label d={at(0.4)}>コマンドの名前は</Label>
        <Box d={at(0.5)} hot size={64} style={mono0}>
          rg
        </Box>
      </Row>
    </Center>
  );
};

const Again = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（2 回目）" lines={wrap(B("install", 3).slice(0, 3), 90)} at={at(0.04)} perLine={at(0.06)} fontSize={32} width={1600} hot={/already installed/} />
      <Gap h={50} />
      <Row gap={24}>
        <Label d={at(0.55)}>入れ直すなら</Label>
        <Box d={at(0.6)} hot size={44} style={mono0}>
          --force
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. PATH を通して使う ---------- */

const Ch3 = () => <ChapterCard no="3" title="PATH を通して使う" sub="rg" />;

const PathWarn = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（cargo install ripgrep の最後の行）" lines={wrap(INSTALL.slice(-1), 64)} at={at(0.04)} perLine={at(0.06)} fontSize={40} width={1600} />
      <Gap h={50} />
      <Row gap={24}>
        <File d={at(0.45)} hot>&lt;work&gt;/root/bin</File>
        <Label d={at(0.5)}>を</Label>
        <File d={at(0.55)}>PATH</File>
        <Label d={at(0.6)}>に足してね</Label>
      </Row>
    </Center>
  );
};

const NotFound = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Box d={at(0.02)} size={44}>
        PATH ＝ コマンドを探しに行くフォルダの一覧
      </Box>
      <Gap h={50} />
      <Terminal title="手元の出力（PATH に足す前）" lines={B("run", 0)} at={at(0.4)} perLine={at(0.06)} fontSize={44} width={1200} bad={/not found/} />
    </Center>
  );
};

const AddPath = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={[...B("run", 1), ...B("run", 2), ...B("run", 3).slice(0, 2)]} at={at(0.04)} perLine={at(0.08)} fontSize={36} width={1400} hot={/root\/bin\/rg|ripgrep 16/} />
    </Center>
  );
};

const Search = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <Terminal title="poem.txt（第 12 章の詩）" lines={B("run", 4)} at={at(0.04)} perLine={at(0.02)} fontSize={30} width={780} />
      <Terminal title="手元の出力" lines={B("run", 5)} at={at(0.4)} perLine={at(0.08)} fontSize={30} width={780} hot={/body/} />
    </Center>
  );
};

const Flags = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("run", 6)} at={at(0.04)} perLine={at(0.1)} fontSize={44} width={1300} hot={/^\d+:/} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} size={40} style={mono0}>
          -i
        </Box>
        <Label d={at(0.32)}>大文字・小文字を区別しない</Label>
        <Box d={at(0.45)} size={40} style={mono0}>
          -n
        </Box>
        <Label d={at(0.47)}>行の番号</Label>
      </Row>
    </Center>
  );
};

const Help = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={B("run", 7)} at={at(0.04)} perLine={at(0.04)} fontSize={36} width={1300} hot={/USAGE/} />
      <Gap h={40} />
      <Box d={at(0.55)} hot size={40}>
        速くて Rust らしい検索の道具
      </Box>
    </Center>
  );
};

/* ---------- 4. 入れられるもの・入れられないもの ---------- */

const Ch4 = () => <ChapterCard no="4" title="入れられるもの・入れられないもの" sub="--path・--list・uninstall" />;

const Rand = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力" lines={wrap(B("target", 0), 78)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1650} bad={/^error/} />
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.6)}>ライブラリは</Label>
        <Box d={at(0.65)} hot size={40} style={mono0}>
          cargo add
        </Box>
        <Label d={at(0.68)}>で依存に足す</Label>
      </Row>
    </Center>
  );
};

const Local = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（cargo new greet --lib・cargo new hello のあと）" lines={B("target", 3)} at={at(0.04)} perLine={at(0.06)} fontSize={32} width={1500} bad={/^error/} />
      <Gap h={20} />
      <Terminal title="手元の出力（PATH は足してある）" lines={[...P("target", 4, [0, 4, 5]), ...B("target", 6)]} at={at(0.4)} perLine={at(0.06)} fontSize={32} width={1500} hot={/Installing|Hello/} />
    </Center>
  );
};

const List = () => {
  const at = useAt();
  return (
    <Center row pb={230}>
      <Terminal title="手元の出力" lines={B("target", 7)} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={800} hot={/rg$/} />
      <Terminal title="手元の出力" lines={[...B("target", 8), ...B("target", 9)]} at={at(0.45)} perLine={at(0.05)} fontSize={32} width={800} hot={/Removing/} />
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["cargo install", "crates.io の道具を入れる", 0.02],
    ["src/main.rs", "バイナリがあるものだけ入る", 0.25],
    [".cargo/bin", "入る場所。PATH に入れておく", 0.5],
    ["--list", "一覧。消すのは uninstall", 0.75],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 360, textAlign: "center", padding: "12px 24px" }}>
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
        <Code>cargo install</Code> で入れる
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38}>
          <Code>.cargo/bin</Code> を PATH に
        </Box>
        <Box d={at(0.6)} size={38}>
          ふつうのコマンドとして動く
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
        次回：Cargo を自分のコマンドで広げる（第 14 章）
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
  notsystem: NotSystem,
  bintarget: BinTarget,
  libtarget: LibTarget,
  binroot: BinRoot,
  ch2: Ch2,
  ripgrep: Ripgrep,
  bookout: BookOut,
  rootenv: RootEnv,
  download: Download,
  compile: Compile,
  installed: Installed,
  again: Again,
  ch3: Ch3,
  pathwarn: PathWarn,
  notfound: NotFound,
  addpath: AddPath,
  search: Search,
  flags: Flags,
  help: Help,
  ch4: Ch4,
  rand: Rand,
  local: Local,
  list: List,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
