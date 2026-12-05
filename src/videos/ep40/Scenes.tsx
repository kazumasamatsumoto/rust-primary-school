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


/** 画面とファイルの 2 つの行き先 */
const Dest: React.FC<{ d: number; label: React.ReactNode; color: string; children: React.ReactNode }> = ({ d, label, color, children }) => (
  <Frame d={d} title={label} color={color}>
    <div style={{ minWidth: 520, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>{children}</div>
  </Frame>
);
const Line1: React.FC<{ d: number; children: React.ReactNode; hot?: boolean; bad?: boolean }> = ({ d, children, hot, bad }) => (
  <Box d={d} hot={hot} size={28} style={{ ...mono0, padding: "10px 20px", ...(bad ? { borderColor: C.red, color: C.red } : {}) }}>
    {children}
  </Box>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1223", 0)} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.55)} ok={false} size={34}>
          エラーが画面に出ない
        </Ok>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        結果はファイルへ送っても
        <br />
        <span style={{ color: C.fire }}>エラーだけは画面に残すには？</span>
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
        第 12 章 Redirecting Errors to Standard Error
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

/* ---------- 1. 2 つの出力 ---------- */

const Ch1 = () => <ChapterCard no="1" title="2 つの出力" sub="stdout / stderr" />;

const Streams = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.1)} hot size={44}>
            標準出力
          </Box>
          <Title d={at(0.12)} size={40} color={C.fn}>
            <span style={mono0}>stdout</span>
          </Title>
          <Label d={at(0.2)}>ふつうの情報</Label>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.45)} size={44} style={{ borderColor: C.red }}>
            標準エラー
          </Box>
          <Title d={at(0.47)} size={40} color={C.red}>
            <span style={mono0}>stderr</span>
          </Title>
          <Label d={at(0.55)}>エラーメッセージ</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Dest d={at(0.05)} label="📄 ファイル" color={C.gold}>
          <Line1 d={at(0.1)} hot>
            うまくいった結果
          </Line1>
        </Dest>
        <Dest d={at(0.4)} label="🖥 画面" color={C.red}>
          <Line1 d={at(0.45)} bad>
            エラーメッセージ
          </Line1>
        </Dest>
      </Row>
      <Gap h={40} />
      <Label d={at(0.65)}>分かれているから、行き先を分けられる</Label>
    </Center>
  );
};

const Redirect = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={52} style={mono0}>
        $ cargo run <span style={{ color: C.fire }}>&gt; output.txt</span>
      </Box>
      <Gap h={50} />
      <Col gap={26}>
        <Row gap={30}>
          <Box d={at(0.25)} hot size={36} style={{ minWidth: 300, textAlign: "center" }}>
            標準出力
          </Box>
          <Arrow d={at(0.28)} />
          <Box d={at(0.31)} size={36} style={mono0}>
            output.txt
          </Box>
        </Row>
        <Row gap={30}>
          <Box d={at(0.7)} size={36} style={{ minWidth: 300, textAlign: "center", borderColor: C.red }}>
            標準エラー
          </Box>
          <Arrow d={at(0.73)} />
          <Box d={at(0.76)} size={36}>
            画面のまま
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 2. いまの minigrep ---------- */

const Ch2 = () => <ChapterCard no="2" title="いまの minigrep" sub="cargo run > output.txt" />;

const Before = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [12, 17], at: at(0.1) }]} fontSize={28} width={1150} maxLines={13} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={34} style={mono0}>
          println!
        </Box>
        <Label d={at(0.15)}>エラーを 2 か所で</Label>
        <Arrow d={at(0.6)} down />
        <Box d={at(0.65)} size={32}>
          標準出力にしか出せない
        </Box>
      </Col>
    </Center>
  );
};

const Run = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1223", 0)} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={34}>
          引数なし
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={34}>
          エラーになるはず
        </Box>
      </Row>
    </Center>
  );
};

const Cat = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={[...B("l1223", 0), ...B("l1223", 1)]} at={at(0.04)} perLine={at(0.06)} fontSize={36} width={1300} hot={/^Problem/} />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={34}>
        エラーメッセージがファイルに入っていた
      </Box>
    </Center>
  );
};

const Useful = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40}>
        エラーメッセージは <span style={{ color: C.red }}>標準エラー</span> へ
      </Box>
      <Gap h={30} />
      <Arrow d={at(0.4)} down />
      <Gap h={30} />
      <Frame d={at(0.45)} title="📄 output.txt" color={C.gold}>
        <Box d={at(0.55)} hot size={36}>
          うまくいったときのデータだけ
        </Box>
      </Frame>
    </Center>
  );
};

const CargoLines = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1223", 0)} at={at(0.02)} perLine={at(0.02)} fontSize={36} width={1300} hot={/^\s+(Compiling|Finished|Running)/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.2)} size={34}>
          <span style={mono0}>cargo</span> 自身の表示
        </Box>
        <Box d={at(0.55)} hot size={34}>
          ファイルに送っても画面に残った
        </Box>
      </Row>
    </Center>
  );
};

const Bad = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        コマンドラインのプログラムは
      </Title>
      <Gap h={30} />
      <Box d={at(0.08)} hot size={48}>
        エラーを標準エラーに出すもの
      </Box>
      <Gap h={60} />
      <Ok d={at(0.6)} ok={false} size={38}>
        いまの minigrep は、行儀がよくない
      </Ok>
    </Center>
  );
};

/* ---------- 3. eprintln! ---------- */

const Ch3 = () => <ChapterCard no="3" title="eprintln!" sub="standard error" />;

const EPrintln = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={34}>
        <Row gap={30}>
          <Box d={at(0.4)} size={40} style={{ ...mono0, minWidth: 320, textAlign: "center" }}>
            println!
          </Box>
          <Arrow d={at(0.43)} />
          <Box d={at(0.46)} size={36}>
            標準出力
          </Box>
        </Row>
        <Row gap={30}>
          <Box d={at(0.02)} hot size={40} style={{ ...mono0, minWidth: 320, textAlign: "center" }}>
            eprintln!
          </Box>
          <Arrow d={at(0.7)} />
          <Box d={at(0.73)} size={36} style={{ borderColor: C.red }}>
            標準エラー
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const L1224 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1224} steps={[{ lines: [9], at: at(0.05) }, { lines: [13, 18], at: at(0.55) }]} fontSize={28} width={1150} maxLines={13} />
      <Col gap={20}>
        <Box d={at(0.2)} size={32}>
          エラーを出すのは <span style={mono0}>main</span> だけ
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} hot size={34} style={mono0}>
          println! → eprintln!
        </Box>
        <Label d={at(0.6)}>直すのは 2 か所</Label>
      </Col>
    </Center>
  );
};

const Same = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={26}>
        <Box d={at(0.02)} size={36} style={mono0}>
          println!("Problem parsing arguments: {"{err}"}");
        </Box>
        <Box d={at(0.08)} hot size={36} style={mono0}>
          eprintln!("Problem parsing arguments: {"{err}"}");
        </Box>
      </Col>
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={34}>
          書き方は同じ
        </Ok>
        <Ok d={at(0.45)} ok size={34}>
          <span style={mono0}>{"{err}"}</span> も使える
        </Ok>
        <Box d={at(0.7)} hot size={34}>
          違うのは出る先だけ
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 動かしてみる ---------- */

const Ch4 = () => <ChapterCard no="4" title="動かしてみる" sub="cargo run -- to poem.txt > output.txt" />;

const Run2 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1224", 0)} at={at(0.04)} perLine={at(0.06)} fontSize={36} width={1300} bad={/^Problem/} />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={36}>
        今度は、エラーが画面に出た
      </Box>
    </Center>
  );
};

const Cat2 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={[...B("l1224", 0), ...B("l1224", 1)]} at={at(0.02)} perLine={at(0.03)} fontSize={36} width={1300} bad={/^Problem/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={36}>
          <span style={mono0}>output.txt</span> は空っぽ
        </Box>
        <Ok d={at(0.6)} ok size={34}>
          期待される動き
        </Ok>
      </Row>
    </Center>
  );
};

const Run3 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1224", 2)} at={at(0.04)} perLine={at(0.06)} fontSize={36} width={1400} />
      <Gap h={40} />
      <Box d={at(0.6)} hot size={36}>
        画面には <span style={mono0}>cargo</span> の行だけ
      </Box>
    </Center>
  );
};

const Cat3 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={[...B("l1224", 2), ...B("l1224", 3)]} at={at(0.02)} perLine={at(0.04)} fontSize={36} width={1400} hot={/^(Are|How)/} />
      <Gap h={40} />
      <Box d={at(0.55)} hot size={36}>
        見つかった 2 行はファイルに
      </Box>
    </Center>
  );
};

const Split = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Dest d={at(0.05)} label="📄 output.txt（標準出力）" color={C.gold}>
          <Line1 d={at(0.1)} hot>
            Are you nobody, too?
          </Line1>
          <Line1 d={at(0.14)} hot>
            How dreary to be somebody!
          </Line1>
        </Dest>
        <Dest d={at(0.4)} label="🖥 画面（標準エラー）" color={C.red}>
          <Line1 d={at(0.45)} bad>
            Problem parsing arguments: …
          </Line1>
        </Dest>
      </Row>
      <Gap h={40} />
      <Label d={at(0.7)}>それぞれ、正しい先に出る</Label>
    </Center>
  );
};

/* ---------- 5. 第 12 章をふりかえる ---------- */

const Ch5 = () => <ChapterCard no="5" title="第 12 章をふりかえる" sub="minigrep" />;

const Tools = () => {
  const at = useAt();
  const items: [string, number][] = [
    ["コマンドライン引数", 0.02],
    ["ファイル", 0.12],
    ["環境変数", 0.22],
    ["eprintln!", 0.35],
  ];
  return (
    <Center>
      <Row gap={24}>
        {items.map(([k, d]) => (
          <Box key={k} d={at(d)} hot={k === "eprintln!"} size={36} style={k === "eprintln!" ? mono0 : {}}>
            {k}
          </Box>
        ))}
      </Row>
      <Gap h={50} />
      <Arrow d={at(0.6)} down />
      <Gap h={20} />
      <Title d={at(0.65)} size={52}>
        コマンドラインのアプリが書ける
      </Title>
    </Center>
  );
};

const Whole = () => {
  const at = useAt();
  const items: [string, number][] = [
    ["コードは整理され", 0.02],
    ["データは合った構造に", 0.15],
    ["エラーはきちんと扱われ", 0.28],
    ["テストもある", 0.4],
  ];
  return (
    <Center>
      <Col gap={20}>
        {items.map(([k, d]) => (
          <Ok key={k} d={at(d)} ok size={38}>
            {k}
          </Ok>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.65)}>これまでの章の考え方が、ひとつに</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["stdout / stderr", "出力は 2 つ", 0.02],
    ["> output.txt", "送れるのは標準出力だけ", 0.25],
    ["println!", "標準出力へ", 0.5],
    ["eprintln!", "標準エラーへ", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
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
  const rows: [string, React.ReactNode, number][] = [
    ["① 出す", <>エラーは <Code>eprintln!</Code> で標準エラーへ</>, 0.08],
    ["② 残る", "ファイルに送っても、画面に残る", 0.5],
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
            <Box d={at(d)} hot size={36} style={{ minWidth: 240, textAlign: "left", padding: "14px 24px" }}>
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
      <Sticker delay={at(0.5)} size={44} color={C.fire}>
        次回：クロージャ（第 13 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  streams: Streams,
  why: Why,
  redirect: Redirect,
  ch2: Ch2,
  before: Before,
  run: Run,
  cat: Cat,
  useful: Useful,
  cargolines: CargoLines,
  bad: Bad,
  ch3: Ch3,
  eprintln: EPrintln,
  l1224: L1224,
  same: Same,
  ch4: Ch4,
  run2: Run2,
  cat2: Cat2,
  run3: Run3,
  cat3: Cat3,
  split: Split,
  ch5: Ch5,
  tools: Tools,
  whole: Whole,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
