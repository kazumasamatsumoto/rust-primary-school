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
  const jobs = ["引数を読む", "ファイルを読む", "中身を出す"];
  return (
    <Center>
      <Frame d={at(0.02)} title="fn main">
        <Row gap={20}>
          {jobs.map((j, i) => (
            <Box key={j} d={at(0.08 + i * 0.12)} size={38}>
              {j}
            </Box>
          ))}
        </Row>
      </Frame>
      <Gap h={50} />
      <Sticker delay={at(0.6)} size={48} color={C.red}>
        このまま育てると困る
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={76}>
        main に詰め込んだ仕事とエラー処理は
        <br />
        <span style={{ color: C.fire }}>どう整理する？</span>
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
        第 12 章 Refactoring to Improve Modularity and Error Handling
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

/* ---------- 1. 4 つの問題 ---------- */

const Ch1 = () => <ChapterCard no="1" title="4 つの問題" sub="four problems" />;

const Problem: React.FC<{ no: string; d: number; children: React.ReactNode; sub: React.ReactNode }> = ({ no, d, children, sub }) => (
  <Row gap={24}>
    <Box d={d} hot size={40} style={{ padding: "14px 26px" }}>
      {no}
    </Box>
    <Col gap={8}>
      <Title d={d + 3} size={46}>
        {children}
      </Title>
      <Label d={d + 6}>{sub}</Label>
    </Col>
  </Row>
);

const Prob12 = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={50}>
        <Problem no="①" d={at(0.02)} sub="引数を読む ＋ ファイルを読む">
          main が 2 つの仕事を抱えている
        </Problem>
        <Problem no="②" d={at(0.35)} sub="query・file_path（設定） と contents（処理）">
          設定と処理の変数が混ざっている
        </Problem>
      </Col>
    </Center>
  );
};

const Prob34 = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={50}>
        <Problem no="③" d={at(0.02)} sub="ファイルが無い？ 権限が無い？ どちらでも同じ">
          expect のメッセージがいつも同じ
        </Problem>
        <Problem no="④" d={at(0.5)} sub="index out of bounds">
          引数が足りないと分かりにくいエラー
        </Problem>
      </Col>
    </Center>
  );
};

const Split = () => {
  const at = useAt();
  const jobs = ["設定を作る（引数を読む）", "run を呼ぶ", "エラーを扱う"];
  return (
    <Center row>
      <Frame d={at(0.04)} title="src/main.rs">
        <Col gap={16}>
          {jobs.map((j, i) => (
            <Box key={j} d={at(0.25 + i * 0.08)} size={32} style={{ padding: "12px 24px" }}>
              {j}
            </Box>
          ))}
        </Col>
      </Frame>
      <Arrow d={at(0.5)} />
      <Frame d={at(0.12)} title="src/lib.rs" color={C.fn}>
        <Box d={at(0.16)} hot size={32} style={{ padding: "12px 24px" }}>
          処理（テストできる）
        </Box>
      </Frame>
    </Center>
  );
};

/* ---------- 2. 設定をまとめる ---------- */

const Ch2 = () => <ChapterCard no="2" title="設定をまとめる" sub="struct Config" />;

const L1205 = () => {
  const at = useAt();
  return (
    <Center row pb={260}>
      <Col gap={12}>
        <CodePanel snippet={K.L1205A} highlight={[8]} at={at(0.05)} fontSize={24} width={1000} />
        <CodePanel snippet={K.L1205B} steps={[{ lines: [], at: at(0.05) }, { lines: [24, 25], at: at(0.5) }]} fontSize={24} width={1000} />
      </Col>
      <Col gap={20}>
        <Box d={at(0.2)} hot size={36} style={mono0}>
          parse_config(&amp;args)
        </Box>
        <Label d={at(0.5)}>どの引数がどの変数か</Label>
        <Label d={at(0.55)}>→ この関数が決める</Label>
      </Col>
    </Center>
  );
};

const L1206 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1206} steps={[{ lines: [], at: at(0.05) }, { lines: [23, 24, 25, 26], at: at(0.55) }]} fontSize={30} width={1000} />
      <Col gap={20}>
        <Ok d={at(0.08)} ok={false} size={32}>
          <span style={mono0}>(&amp;str, &amp;str)</span>
        </Ok>
        <Label d={at(0.12)}>返してすぐばらす</Label>
        <Arrow d={at(0.5)} down />
        <Ok d={at(0.55)} ok size={32}>
          <span style={mono0}>struct Config</span>
        </Ok>
        <Label d={at(0.6)}>名前の付いたフィールド</Label>
      </Col>
    </Center>
  );
};

const Clone = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1206} highlight={[29, 30]} at={at(0.2)} fontSize={30} width={1000} />
      <Col gap={20}>
        <Box d={at(0.04)} size={34}>
          args の持ち主は main
        </Box>
        <Box d={at(0.2)} hot size={36} style={mono0}>
          .clone()
        </Box>
        <Label d={at(0.24)}>コピーを Config が持つ</Label>
        <Ok d={at(0.5)} ok={false} size={30}>
          少し遅い
        </Ok>
        <Ok d={at(0.65)} ok size={30}>
          ライフタイムを考えずに済む
        </Ok>
      </Col>
    </Center>
  );
};

const L1207 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1207} highlight={[32, 33]} at={at(0.3)} fontSize={32} width={1000} />
      <Col gap={20}>
        <Box d={at(0.05)} size={34} style={mono0}>
          parse_config(&amp;args)
        </Box>
        <Arrow d={at(0.2)} down />
        <Box d={at(0.25)} hot size={36} style={mono0}>
          Config::new(&amp;args)
        </Box>
        <Label d={at(0.65)}>String::new と同じ形</Label>
      </Col>
    </Center>
  );
};

/* ---------- 3. エラーを分かりやすく ---------- */

const Ch3 = () => <ChapterCard no="3" title="エラーを分かりやすく" sub="panic! → Result" />;

const Oob = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <Terminal lines={L("l1207")} at={at(0.04)} perLine={at(0.03)} fontSize={32} width={1700} bad={/panicked|index out of bounds/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} size={34}>
          長さ 1 なのに 1 番目
        </Box>
        <Box d={at(0.6)} hot size={34}>
          使う人には分からない
        </Box>
      </Row>
    </Center>
  );
};

const L1208 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1208} highlight={[27, 28]} at={at(0.1)} fontSize={30} width={1100} />
      <Gap h={24} />
      <Terminal lines={B("l1208", 0).slice(4)} at={at(0.45)} perLine={at(0.03)} fontSize={30} width={1500} bad={/panicked|not enough/} />
    </Center>
  );
};

const NotPanic = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1208", 0).slice(4)} at={at(0.02)} perLine={at(0.02)} fontSize={30} width={1500} hot={/thread 'main'|RUST_BACKTRACE/} />
      <Gap h={40} />
      <Row gap={30}>
        <Col gap={12} center>
          <Box d={at(0.45)} size={34} style={mono0}>
            panic!
          </Box>
          <Label d={at(0.48)}>プログラムの問題向き</Label>
        </Col>
        <Col gap={12} center>
          <Box d={at(0.65)} hot size={34}>
            これは使い方の問題
          </Box>
          <Label d={at(0.68)}>→ Result を返す</Label>
        </Col>
      </Row>
    </Center>
  );
};

const L1209 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L1209}
        steps={[
          { lines: [25], at: at(0.05) },
          { lines: [27], at: at(0.6) },
          { lines: [33], at: at(0.75) },
        ]}
        fontSize={28}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          Config::build
        </Box>
        <Label d={at(0.3)}>new は失敗しない、と思われがち</Label>
        <Ok d={at(0.6)} ok={false} size={30}>
          <span style={mono0}>Err("not enough arguments")</span>
        </Ok>
        <Ok d={at(0.75)} ok size={30}>
          <span style={mono0}>Ok(Config {"{ … }"})</span>
        </Ok>
      </Col>
    </Center>
  );
};

const L1210 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1210} steps={[{ lines: [9], at: at(0.05) }, { lines: [9, 10, 11, 12], at: at(0.45) }]} fontSize={28} width={1150} />
      <Col gap={20}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          unwrap_or_else
        </Box>
        <Ok d={at(0.25)} ok size={30}>
          Ok → 中身の Config
        </Ok>
        <Ok d={at(0.45)} ok={false} size={30}>
          Err → クロージャを呼ぶ
        </Ok>
        <Box d={at(0.6)} size={32} style={mono0}>
          |err| {"{ … }"}
        </Box>
        <Label d={at(0.65)}>名前の無い関数</Label>
      </Col>
    </Center>
  );
};

const Exit = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={[...B("l1210", 0), ...B("l1210", 1)]} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1500} hot={/^(Problem|1$)/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          process::exit(1)
        </Box>
        <Label d={at(0.35)}>0 以外 = エラーで終わった印</Label>
      </Row>
    </Center>
  );
};

/* ---------- 4. run を取り出す ---------- */

const Ch4 = () => <ChapterCard no="4" title="run を取り出す" sub="fn run(config: Config)" />;

const L1211 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1211} steps={[{ lines: [21], at: at(0.05) }, { lines: [24, 25, 26, 27, 28], at: at(0.4) }]} fontSize={30} width={1100} />
      <Col gap={20}>
        <Box d={at(0.05)} size={32}>
          main：設定とエラー処理
        </Box>
        <Box d={at(0.35)} hot size={32}>
          run：ファイルを読むところから先
        </Box>
      </Col>
    </Center>
  );
};

const L1212 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1212} highlight={[26]} at={at(0.05)} fontSize={34} width={1300} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={34} style={mono0}>
          Box&lt;dyn Error&gt;
        </Box>
        <Label d={at(0.4)}>Error トレイトを持つ型なら何でも</Label>
        <Box d={at(0.7)} size={30} style={mono0}>
          dyn = dynamic
        </Box>
      </Row>
    </Center>
  );
};

const QMark = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.L1212} steps={[{ lines: [27], at: at(0.05) }, { lines: [31], at: at(0.6) }]} fontSize={30} width={1300} />
      <Gap h={30} />
      <Row gap={30}>
        <Col gap={12} center>
          <Box d={at(0.08)} hot size={34} style={mono0}>
            ?
          </Box>
          <Label d={at(0.3)}>エラーなら呼び出し元に返す</Label>
        </Col>
        <Col gap={12} center>
          <Box d={at(0.6)} hot size={34} style={mono0}>
            Ok(())
          </Box>
          <Label d={at(0.65)}>返す値は無い</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Warn = () => {
  const at = useAt();
  const log = B("l1212", 0);
  return (
    <Center pb={280}>
      <Terminal lines={[log[0], ...log.slice(2, 9)]} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1500} bad={/^warning: unused/} />
      <Gap h={30} />
      <Box d={at(0.6)} hot size={32}>
        エラーかもしれないのに、見ていない
      </Box>
    </Center>
  );
};

const IfLet = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.NL01} highlight={[22]} at={at(0.05)} fontSize={34} width={1050} />
      <Col gap={20}>
        <Box d={at(0.3)} size={32}>
          成功しても <span style={mono0}>()</span>
        </Box>
        <Label d={at(0.35)}>取り出す値が無い</Label>
        <Ok d={at(0.6)} ok={false} size={30}>
          <span style={mono0}>unwrap_or_else</span>
        </Ok>
        <Ok d={at(0.66)} ok size={30}>
          <span style={mono0}>if let Err(e)</span>
        </Ok>
      </Col>
    </Center>
  );
};

const NoFile = () => {
  const at = useAt();
  const lines = [...B("nl01", 2), ...B("nl01", 3)];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1600} hot={/^1$/} bad={/^Application error/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34}>
          理由が 1 行で出る
        </Box>
        <Box d={at(0.65)} hot size={34}>
          終了コードは 1
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 5. lib.rs に分ける ---------- */

const Ch5 = () => <ChapterCard no="5" title="lib.rs に分ける" sub="src/lib.rs" />;

const L1213 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1213} steps={[{ lines: [1], at: at(0.05) }, { lines: [2], at: at(0.4) }]} fontSize={36} width={1500} />
      <Gap h={40} />
      <Row gap={30}>
        <Col gap={12} center>
          <Box d={at(0.4)} size={34} style={mono0}>
            unimplemented!()
          </Box>
          <Label d={at(0.43)}>中身はまだ</Label>
        </Col>
        <Col gap={12} center>
          <Box d={at(0.65)} hot size={34} style={mono0}>
            pub
          </Box>
          <Label d={at(0.68)}>ライブラリの外から呼べる</Label>
        </Col>
      </Row>
    </Center>
  );
};

const L1214 = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <Col gap={12}>
        <CodePanel snippet={K.L1214A} highlight={[8]} at={at(0.05)} fontSize={27} width={1000} />
        <CodePanel snippet={K.L1214B} highlight={[53, 54, 55]} at={at(0.45)} fontSize={27} width={1000} />
      </Col>
      <Col gap={20}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          use minigrep::search;
        </Box>
        <Label d={at(0.1)}>lib.rs から持ち込む</Label>
        <Box d={at(0.45)} size={32} style={mono0}>
          for line in search(…)
        </Box>
        <Label d={at(0.5)}>1 行ずつ出す</Label>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["struct Config", "設定をまとめる", 0.02],
    ["Config::build", "設定を作る → Result", 0.15],
    ["run", "処理 → Result", 0.4],
    ["src/lib.rs", "探す処理（search）", 0.7],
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
  const rows: [string, string, number][] = [
    ["① 仕事", "Result を返す関数に分ける", 0.08],
    ["② main", "Err を受けてメッセージを出す", 0.35],
    ["③ 終わる", "process::exit(1)", 0.6],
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
            <Box d={at(d)} hot size={36} style={{ minWidth: 260, textAlign: "left", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              {v.includes("::") ? <span style={mono0}>{v}</span> : v}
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
      <Sticker delay={at(0.5)} size={48} color={C.fire}>
        次回：テスト駆動開発で search を作る（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  prob12: Prob12,
  prob34: Prob34,
  split: Split,
  ch2: Ch2,
  l1205: L1205,
  l1206: L1206,
  clone: Clone,
  l1207: L1207,
  ch3: Ch3,
  oob: Oob,
  l1208: L1208,
  notpanic: NotPanic,
  l1209: L1209,
  l1210: L1210,
  exit: Exit,
  ch4: Ch4,
  l1211: L1211,
  l1212: L1212,
  qmark: QMark,
  warn: Warn,
  iflet: IfLet,
  nofile: NoFile,
  ch5: Ch5,
  l1213: L1213,
  l1214: L1214,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
