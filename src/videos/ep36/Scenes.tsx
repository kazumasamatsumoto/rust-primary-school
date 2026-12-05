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



/** ファイルの並び（フォルダは字下げ） */
const Tree: React.FC<{ items: [string, number, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.05, size = 36 }) => (
  <Col gap={14}>
    {items.map(([name, depth, hot], i) => (
      <div key={name + depth} style={{ marginLeft: depth * 60 }}>
        <File d={d + i * step} hot={hot} size={size}>
          {name}
        </File>
      </div>
    ))}
  </Col>
);


/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={14} center>
          <File d={at(0.04)} size={48}>
            poem.txt
          </File>
          <Label d={at(0.08)}>名前は受け取れた</Label>
        </Col>
        <Arrow d={at(0.4)} />
        <Col gap={14} center>
          <Box d={at(0.45)} hot size={44} style={{ ...mono0, textAlign: "left", lineHeight: 1.4 }}>
            I'm nobody! Who are you?
            <br />
            Are you nobody, too?
            <br />…
          </Box>
          <Label d={at(0.5)}>欲しいのは中身</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        ファイルの中身は
        <br />
        <span style={{ color: C.fire }}>どうやって読む？</span>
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
        第 12 章 Reading a File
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

/* ---------- 1. 試すファイル ---------- */

const Ch1 = () => <ChapterCard no="1" title="試すファイルを用意する" sub="poem.txt" />;

const Minigrep = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Box d={at(0.05)} size={36}>
            探す文字列
          </Box>
          <Box d={at(0.1)} size={36}>
            ファイルのパス
          </Box>
        </Col>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} hot size={52} style={mono0}>
          minigrep
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} size={36}>
          文字列を含む行を出す
        </Box>
      </Row>
    </Center>
  );
};

const Sample = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={60}>
        試すファイルの条件
      </Title>
      <Gap h={50} />
      <Col gap={24}>
        <Ok d={at(0.3)} ok size={44}>
          何行かある
        </Ok>
        <Ok d={at(0.55)} ok size={44}>
          同じ言葉がくり返し出てくる
        </Ok>
      </Col>
    </Center>
  );
};

const Poem = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1203} steps={[{ lines: [], at: at(0.05) }, { lines: [1, 2], at: at(0.6) }]} fontSize={34} width={1000} />
      <Col gap={20}>
        <Box d={at(0.15)} size={34}>
          エミリー・ディキンソンの詩
        </Box>
        <Box d={at(0.6)} hot size={34} style={mono0}>
          nobody・you
        </Box>
        <Label d={at(0.65)}>何度も出てくる</Label>
      </Col>
    </Center>
  );
};

const Root = () => {
  const at = useAt();
  return (
    <Center row>
      <Frame d={at(0.04)} title="minigrep/">
        <Tree
          d={at(0.1)}
          step={0.08}
          items={[
            ["Cargo.toml", 0],
            ["poem.txt", 0, true],
            ["src/", 0],
            ["main.rs", 1],
          ]}
        />
      </Frame>
      <Col gap={24}>
        <Ok d={at(0.45)} ok size={36}>
          いちばん上（Cargo.toml の隣）
        </Ok>
        <Ok d={at(0.6)} ok={false} size={36}>
          src の中
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 2. 読むコード ---------- */

const Ch2 = () => <ChapterCard no="2" title="ファイルを読むコード" sub="Listing 12-4" />;

/** Listing 12-4 の、本文が見せる 2 つの部分（2〜6 行目と 15〜21 行目） */
const Listing = ({ a = [], b = [], d }: { a?: number[]; b?: number[]; d: number }) => (
  <Col gap={12}>
    <CodePanel snippet={K.L1204A} highlight={a} at={d} fontSize={26} width={1000} />
    <CodePanel snippet={K.L1204B} highlight={b} at={d} fontSize={26} width={1000} />
  </Col>
);

const L1204 = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <Listing d={at(0.55)} a={[6]} />
      <Col gap={20}>
        <Box d={at(0.6)} hot size={34} style={mono0}>
          // --snip--
        </Box>
        <Label d={at(0.65)}>途中を省いた印</Label>
      </Col>
    </Center>
  );
};

const Snip = () => {
  const at = useAt();
  const rows = ["let args: Vec<String> = env::args().collect();", "let query = &args[1];", "let file_path = &args[2];"];
  return (
    <Center>
      <Box d={at(0.02)} hot size={40} style={mono0}>
        // --snip--
      </Box>
      <Gap h={20} />
      <Arrow d={at(0.1)} down />
      <Gap h={20} />
      <Col gap={16}>
        {rows.map((r, i) => (
          <Box key={r} d={at(0.15 + i * 0.12)} size={36} style={{ ...mono0, padding: "14px 28px" }}>
            {r}
          </Box>
        ))}
      </Col>
      <Gap h={30} />
      <Label d={at(0.7)}>引数を読むコードは、そのまま使う</Label>
    </Center>
  );
};

const UseFs = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <Listing d={at(0.05)} a={[3]} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={40} style={mono0}>
          std::fs
        </Box>
        <Label d={at(0.3)}>ファイルを扱う</Label>
        <Label d={at(0.5)}>標準ライブラリの一部</Label>
      </Col>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={40} style={mono0}>
          file_path
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} hot size={44} style={mono0}>
          fs::read_to_string
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={40}>
          中身
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.3)}>ファイルを開いて</Label>
        <Label d={at(0.5)}>→ 中身を返す</Label>
      </Row>
    </Center>
  );
};

const ResultScene = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={48} style={mono0}>
        std::io::Result&lt;String&gt;
      </Box>
      <Gap h={50} />
      <Row gap={60}>
        <Col gap={16} center>
          <Ok d={at(0.3)} ok size={36}>
            <span style={mono0}>Ok</span>
          </Ok>
          <Label d={at(0.34)}>中身の String</Label>
        </Col>
        <Col gap={16} center>
          <Ok d={at(0.55)} ok={false} size={36}>
            <span style={mono0}>Err</span>
          </Ok>
          <Label d={at(0.59)}>エラー</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Expect = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <Listing d={at(0.05)} b={[17, 18]} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          .expect(…)
        </Box>
        <Ok d={at(0.3)} ok size={30}>
          Ok → 中身を取り出す
        </Ok>
        <Ok d={at(0.55)} ok={false} size={30}>
          Err → パニック
        </Ok>
      </Col>
    </Center>
  );
};

const Print = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <Listing d={at(0.05)} b={[20]} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          println!
        </Box>
        <Label d={at(0.2)}>確かめるための仮のもの</Label>
        <Box d={at(0.5)} size={36} style={mono0}>
          {"{contents}"}
        </Box>
        <Label d={at(0.55)}>読んだ中身をそのまま出す</Label>
      </Col>
    </Center>
  );
};

/* ---------- 3. 動かしてみる ---------- */

const Ch3 = () => <ChapterCard no="3" title="動かしてみる" sub="cargo run -- the poem.txt" />;

const RunCmd = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1204", 0).slice(0, 6)} at={at(0.45)} perLine={at(0.04)} fontSize={34} width={1600} hot={/^(Searching|In file)/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.05)} size={34}>
          探す処理は、まだ無い
        </Box>
        <Box d={at(0.2)} hot size={34}>
          1 つ目の引数は何でもいい
        </Box>
      </Row>
    </Center>
  );
};

const Run = () => {
  const at = useAt();
  const log = B("l1204", 0);
  return (
    <Center row pb={240}>
      <Terminal lines={[log[0], ...log.slice(4)]} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1200} hot={/^(?!\$|Searching|In file|With text)/} />
      <Box d={at(0.5)} hot size={34}>
        詩がまるごと出た
      </Box>
    </Center>
  );
};

const NoFile = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <Terminal lines={wrap(B("nofile", 0), 80)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1720} bad={/panicked|Should have|NotFound|No such file/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.45)} size={34} style={mono0}>
          expect のメッセージ
        </Box>
        <Box d={at(0.65)} hot size={34} style={mono0}>
          NotFound
        </Box>
      </Row>
    </Center>
  );
};

const SubDir = () => {
  const at = useAt();
  const lines = [...B("subdir", 0), ...B("subdir", 1)];
  return (
    <Center pb={270}>
      <Terminal lines={wrap(lines, 80)} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1720} bad={/panicked|NotFound|No such file/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34}>
          動かした場所から探す
        </Box>
        <Box d={at(0.65)} hot size={34}>
          だから、いちばん上に置く
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 直したいところ ---------- */

const Ch4 = () => <ChapterCard no="4" title="直したいところ" sub="two flaws" />;

const Flaws = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.04)} ok size={48}>
        ちゃんと動いた
      </Ok>
      <Gap h={50} />
      <Sticker delay={at(0.45)} size={56} color={C.red}>
        でも、欠点が 2 つ
      </Sticker>
    </Center>
  );
};

const OneIdea = () => {
  const at = useAt();
  const jobs = ["引数を読む", "ファイルを読む", "出力する"];
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        ① <span style={{ color: C.fire }}>main</span> の仕事が多すぎる
      </Title>
      <Gap h={40} />
      <Frame d={at(0.08)} title="fn main">
        <Row gap={20}>
          {jobs.map((j, i) => (
            <Box key={j} d={at(0.12 + i * 0.06)} size={34}>
              {j}
            </Box>
          ))}
        </Row>
      </Frame>
      <Gap h={40} />
      <Box d={at(0.5)} hot size={36}>
        関数は 1 つの考えだけ → 分かりやすく、直しやすい
      </Box>
    </Center>
  );
};

const Errors = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        ② エラーの扱いが、まだ足りない
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={36}>
          うまくいかない
        </Box>
        <Arrow d={at(0.4)} />
        <Ok d={at(0.45)} ok={false} size={36}>
          そのままパニック
        </Ok>
      </Row>
    </Center>
  );
};

const Early = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={36}>
          小さいうち → 問題にならない
        </Box>
        <Box d={at(0.12)} size={36}>
          育つほど → 直しにくい
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.35)} size={52} color={C.fire}>
        早めにリファクタリング
      </Sticker>
      <Gap h={50} />
      <Label d={at(0.65)}>リファクタリング = 動きは変えずに、中身を整えること</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["poem.txt", "プロジェクトのいちばん上", 0.02],
    ["fs::read_to_string", "ファイルを読む", 0.3],
    [".expect(…)", "中身を取り出す", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 520, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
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
  const rows: [string, string, number][] = [
    ["① 持ち込む", "use std::fs;", 0.1],
    ["② 読む", "fs::read_to_string(file_path)", 0.35],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ minWidth: 300, textAlign: "left", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              <span style={mono0}>{v}</span>
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.7)}>中身が String になる</Label>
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
        The Rust Programming Language 第 12 章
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
      <Sticker delay={at(0.5)} size={48} color={C.fire}>
        次回：モジュール化とエラー処理のリファクタリング（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  minigrep: Minigrep,
  sample: Sample,
  poem: Poem,
  root: Root,
  ch2: Ch2,
  l1204: L1204,
  snip: Snip,
  usefs: UseFs,
  read: Read,
  result: ResultScene,
  expect: Expect,
  print: Print,
  ch3: Ch3,
  runcmd: RunCmd,
  run: Run,
  nofile: NoFile,
  subdir: SubDir,
  ch4: Ch4,
  flaws: Flaws,
  oneidea: OneIdea,
  errors: Errors,
  early: Early,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
