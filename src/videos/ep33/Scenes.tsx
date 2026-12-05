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



/** n 番目の「$ コマンド」と、Running から下（警告は飛ばす） */
const runB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return i < 0 ? l : [l[0], ...l.slice(i)];
};

/** 正規表現に合う行から、count 行 */
const from = (log: readonly string[], re: RegExp, count: number) => {
  const i = log.findIndex((l) => re.test(l));
  return log.slice(i, i + count);
};

/** n 番目の「$ コマンド」と、Running より後ろの出力だけ */
const outB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return [l[0], ...l.slice(i + 1)];
};

/** 生きる範囲を横の棒で見せる */
const Bar: React.FC<{ label: React.ReactNode; d: number; from: number; to: number; color?: string }> = ({ label, d, from: a, to: b, color = C.fn }) => {
  const f = useCurrentFrame();
  const s = pop(f, d);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ ...mono0, fontSize: 36, color: C.text, width: 260, textAlign: "right" }}>{label}</div>
      <div style={{ position: "relative", width: 1000, height: 54 }}>
        <div style={{ position: "absolute", left: a * 1000, width: (b - a) * 1000 * s, height: 54, background: color, borderRadius: 14, opacity: s }} />
      </div>
    </div>
  );
};


/** n 番目の「$ コマンド」と、running から下（Doc-tests より前。RUST_BACKTRACE の案内と最後の error 行は飛ばす） */
const testB = (k: keyof typeof LOGS, n = 0) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /^running/.test(x));
  const j = l.findIndex((x) => /Doc-tests/.test(x));
  return [l[0], ...l.slice(i, j < 0 ? undefined : j)].filter((x) => !/RUST_BACKTRACE|^error: test failed/.test(x));
};

/** 失敗の出力を短く: 「$」・各テストの結果・パニックの中身・最後の結果だけ（長い行は折り返す） */
const brief = (k: keyof typeof LOGS, max = 110) =>
  wrap(testB(k).filter((x) => !/^running|^failures:|^---- |^    tests::/.test(x)), max);

/** n 番目の「$ コマンド」と、running から下（Doc-tests より前。警告・RUST_BACKTRACE の案内・最後の error 行は飛ばす） */
const runT = (k: keyof typeof LOGS) => testB(k, 0);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["全部", "テストを全部動かす", 0.05],
    ["同時に", "並列に動かす", 0.2],
    ["隠す", "通ったテストの出力は見せない", 0.35],
  ];
  return (
    <Center>
      <Box d={at(0.02)} size={48} style={mono0}>
        $ cargo test
      </Box>
      <Gap h={50} />
      <Col gap={24}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ minWidth: 220, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.7)}>ふだんの動き方。これを変えたいときがある</Label>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        cargo test の動かし方は
        <br />
        <span style={{ color: C.fire }}>どうやって変える？</span>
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
        第 11 章 Controlling How Tests Are Run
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

/* ---------- 1. 2 種類のオプション ---------- */

const Ch1 = () => <ChapterCard no="1" title="2 種類のオプション" sub="cargo test … -- …" />;

const Sep = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const part = (t: string, color: string, d: number) => (
    <span style={{ color, opacity: pop(f, d) }}>{t}</span>
  );
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={36}>
          cargo test
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={36}>
          テスト用のプログラムを作る
        </Box>
        <Arrow d={at(0.16)} />
        <Box d={at(0.2)} size={36}>
          動かす
        </Box>
      </Row>
      <Gap h={70} />
      <div style={{ ...mono0, fontSize: 52, color: C.text }}>
        {part("cargo test ", C.text, at(0.35))}
        {part("[cargo へ]", C.fn, at(0.4))}
        {part(" -- ", C.fire, at(0.65))}
        {part("[プログラムへ]", C.gold, at(0.55))}
      </div>
      <Gap h={40} />
      <Row gap={40}>
        <Label d={at(0.42)}>-- の前: cargo test へのオプション</Label>
        <Label d={at(0.57)}>-- の後ろ: テストのプログラムへ</Label>
      </Row>
    </Center>
  );
};

const Help = () => {
  const at = useAt();
  const all = B("help", 0);
  const l = all.slice(0, all.findIndex((x) => /Doc-tests/.test(x)));
  const pick = l.filter((x) => /^\$|^\s+--(include-ignored|ignored|test-threads|show-output)\b/.test(x));
  return (
    <Center>
      <Terminal lines={[pick[0], "  …", ...pick.slice(1).map((x) => x.replace(/\s+$/, "")), "  …"]} at={at(0.05)} perLine={at(0.06)} fontSize={38} width={1300} hot={/--(include-ignored|ignored|test-threads|show-output)/} />
      <Gap h={30} />
      <Row gap={40}>
        <Label d={at(0.45)}>手元の一覧から、今日使う 4 つを抜き出した</Label>
        <Label d={at(0.72)}>説明は The rustc Book の「Tests」の節にも</Label>
      </Row>
    </Center>
  );
};

/* ---------- 2. 並列か、1 つずつか ---------- */

const Ch2 = () => <ChapterCard no="2" title="並列か、1 つずつか" sub="--test-threads" />;

const Lane: React.FC<{ name: string; d: number; from: number; to: number }> = ({ name, d, from: a, to: b }) => (
  <Bar label={name} d={d} from={a} to={b} />
);

const Parallel = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48}>
        ふだん: スレッドで並列に動く
      </Title>
      <Gap h={40} />
      <Col gap={18}>
        <Lane name="テスト A" d={at(0.08)} from={0} to={0.5} />
        <Lane name="テスト B" d={at(0.1)} from={0} to={0.4} />
        <Lane name="テスト C" d={at(0.12)} from={0} to={0.6} />
      </Col>
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={34}>
          早く終わる
        </Ok>
        <Ok d={at(0.55)} ok={false} size={34}>
          テストどうしが頼り合ってはいけない
        </Ok>
      </Row>
      <Gap h={24} />
      <Label d={at(0.7)}>作業中のフォルダや環境変数も、みんなで使っている</Label>
    </Center>
  );
};

const FileScene = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.05)} size={34}>
            テスト A
          </Box>
          <Label d={at(0.08)}>書く → 読む</Label>
        </Col>
        <Col gap={16} center>
          <File d={at(0.03)} hot size={38}>
            test-output.txt
          </File>
          <Label d={at(0.06)}>同じファイル</Label>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.1)} size={34}>
            テスト B
          </Box>
          <Label d={at(0.13)}>書く → 読む</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Box d={at(0.35)} size={36}>
        A が書いて、読む前に B が上書き
      </Box>
      <Gap h={30} />
      <Ok d={at(0.55)} ok={false} size={36}>
        コードは正しいのに、テストが失敗
      </Ok>
    </Center>
  );
};

const Threads = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.03)} size={34}>
          ① 別々のファイルに書く
        </Box>
        <Box d={at(0.1)} size={34}>
          ② 1 つずつ動かす
        </Box>
      </Row>
      <Gap h={40} />
      <Terminal lines={runT("threads")} at={at(0.25)} perLine={at(0.04)} fontSize={30} width={1500} hot={/test-threads|\.\.\. ok|^test result: ok\. 3 passed/} />
      <Gap h={24} />
      <Label d={at(0.75)}>時間はかかるが、邪魔し合わない</Label>
    </Center>
  );
};


const ThreadsNum = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ ...mono0, fontSize: 60, color: C.text, opacity: pop(useCurrentFrame(), at(0.02)) }}>
        --test-threads=<span style={{ color: C.gold }}>数</span>
      </div>
      <Gap h={20} />
      <Label d={at(0.08)}>使うスレッドの数を、自分で決める</Label>
      <Gap h={50} />
      <Row gap={60}>
        <Col gap={14} center>
          <Lane name="テスト A" d={at(0.6)} from={0} to={0.3} />
          <Lane name="テスト B" d={at(0.64)} from={0.3} to={0.6} />
          <Lane name="テスト C" d={at(0.68)} from={0.6} to={0.9} />
        </Col>
      </Row>
      <Gap h={30} />
      <Box d={at(0.6)} hot size={36} style={mono0}>
        =1 → 1 つ終わってから、次へ
      </Box>
    </Center>
  );
};

/* ---------- 3. テスト中の出力を見る ---------- */

const Ch3 = () => <ChapterCard no="3" title="テスト中の出力を見る" sub="--show-output" />;

const L1110 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1110} steps={[{ lines: [1, 2, 3, 4], at: at(0.05) }, { lines: [11, 12, 13], at: at(0.55) }, { lines: [17, 18, 19], at: at(0.75) }]} fontSize={24} width={900} maxLines={12} />
      <Col gap={24}>
        <Box d={at(0.08)} size={32} style={mono0}>
          I got the value {"{a}"}
        </Box>
        <Label d={at(0.11)}>値を出して、10 を返す</Label>
        <Ok d={at(0.55)} ok size={30}>
          4 を渡す → 10 と比べる
        </Ok>
        <Ok d={at(0.75)} ok={false} size={30}>
          8 を渡す → 5 と比べる
        </Ok>
      </Col>
    </Center>
  );
};

const L1110Run = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <Terminal lines={runT("l1110")} at={at(0.04)} perLine={at(0.035)} fontSize={22} width={1400} bad={/FAILED/} hot={/^I got the value/} />
      <Gap h={20} />
      <Row gap={30}>
        <Box d={at(0.4)} size={32} style={mono0}>
          I got the value 4 → 出ない
        </Box>
        <Box d={at(0.7)} hot size={32} style={mono0}>
          I got the value 8 → 出る
        </Box>
      </Row>
    </Center>
  );
};

const Show = () => {
  const at = useAt();
  const l = runT("show");
  const cut = l.findIndex((x) => /^failures:/.test(x));
  return (
    <Center pb={260}>
      <Terminal lines={l.slice(0, cut)} at={at(0.04)} perLine={at(0.05)} fontSize={34} width={1300} bad={/FAILED/} hot={/show-output|^successes:|^I got the value 4/} />
      <Gap h={24} />
      <Label d={at(0.6)}>通ったテストの出力が、successes の下に出た</Label>
    </Center>
  );
};

/* ---------- 4. 名前で絞る ---------- */

const Ch4 = () => <ChapterCard no="4" title="名前で絞る" sub="cargo test 名前" />;

const L1111 = () => {
  const at = useAt();
  return (
    <Center row pb={270}>
      <Col gap={16}>
        <CodePanel snippet={K.L1111A} at={at(0.02)} fontSize={24} width={860} />
        <CodePanel snippet={K.L1111B} steps={[{ lines: [10], at: at(0.1) }, { lines: [16], at: at(0.2) }, { lines: [22], at: at(0.3) }]} fontSize={22} width={860} maxLines={8} />
      </Col>
      <Col gap={24}>
        <Terminal lines={only(runT("l1111"), /^\$|^running|^test tests/)} at={at(0.5)} perLine={at(0.05)} fontSize={28} width={800} hot={/\.\.\. ok/} />
        <Box d={at(0.75)} hot size={34} style={mono0}>
          3 passed
        </Box>
      </Col>
    </Center>
  );
};

const Single = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={runT("single")} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/one_hundred|2 filtered out/} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.35)} hot size={34} style={mono0}>
          one_hundred だけ
        </Box>
        <Box d={at(0.6)} size={34} style={mono0}>
          2 filtered out
        </Box>
      </Row>
      <Gap h={16} />
      <Label d={at(0.63)}>名前が合わず、動かさなかった数</Label>
    </Center>
  );
};

const Multi = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={runT("multi")} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/add_|1 filtered out/} />
      <Gap h={30} />
      <Row gap={30}>
        <Ok d={at(0.4)} ok size={32}>
          <span style={mono0}>add_two_and_two</span>
        </Ok>
        <Ok d={at(0.45)} ok size={32}>
          <span style={mono0}>add_three_and_two</span>
        </Ok>
        <Ok d={at(0.6)} ok={false} size={32}>
          <span style={mono0}>one_hundred</span>
        </Ok>
      </Row>
    </Center>
  );
};

const Module = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.03)} hot size={44} style={mono0}>
          tests
        </Box>
        <Title d={at(0.06)} size={44}>
          <span style={mono0}>::</span>
        </Title>
        <Box d={at(0.09)} size={44} style={mono0}>
          one_hundred
        </Box>
      </Row>
      <Gap h={14} />
      <Label d={at(0.12)}>モジュールの名前も、テストの名前に入っている</Label>
      <Gap h={36} />
      <Terminal lines={runT("module")} at={at(0.35)} perLine={at(0.045)} fontSize={32} width={1500} hot={/^\$|^test tests::|3 passed/} />
    </Center>
  );
};

/* ---------- 5. ふだんは飛ばす ---------- */

const Ch5 = () => <ChapterCard no="5" title="ふだんは飛ばす" sub="#[ignore]" />;

const Ignore = () => {
  const at = useAt();
  return (
    <Center row pb={280}>
      <CodePanel snippet={K.IGN} steps={[{ lines: [16, 17, 18], at: at(0.05) }]} fontSize={22} width={820} maxLines={16} />
      <Col gap={20}>
        <Box d={at(0.1)} hot size={34} style={mono0}>
          #[ignore]
        </Box>
        <Label d={at(0.13)}>#[test] の下に付ける</Label>
        <Terminal lines={only(runT("ignore"), /^\$|^running|^test tests/)} at={at(0.45)} perLine={at(0.05)} fontSize={28} width={880} hot={/ignored/} />
        <Box d={at(0.75)} hot size={32} style={mono0}>
          1 passed; 1 ignored
        </Box>
      </Col>
    </Center>
  );
};

const Ignored = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={runT("ignored")} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/--ignored|expensive_test/} />
      <Gap h={30} />
      <Label d={at(0.6)}>飛ばしたテストだけ動き、it_works は filtered out</Label>
    </Center>
  );
};

const Incl = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={runT("incl")} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/include-ignored|\.\.\. ok|2 passed/} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.6)} size={32} style={mono0}>
          -- --ignored
        </Box>
        <Label d={at(0.62)}>飛ばしたものだけ</Label>
        <Box d={at(0.66)} hot size={32} style={mono0}>
          -- --include-ignored
        </Box>
        <Label d={at(0.68)}>全部</Label>
      </Row>
    </Center>
  );
};


const Capture = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.03)} size={38} style={mono0}>
          println!(...)
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} hot size={38}>
          テストの仕組みが捕まえる
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={34}>
          通った → 出さない
        </Ok>
        <Ok d={at(0.6)} ok={false} size={34}>
          失敗した → 失敗の知らせと一緒に出す
        </Ok>
      </Row>
      <Gap h={30} />
      <Label d={at(0.75)}>結果の行が読みやすくなる</Label>
    </Center>
  );
};

const ShowFail = () => {
  const at = useAt();
  const l = runT("show");
  const cut = l.findIndex((x) => /^failures:/.test(x));
  return (
    <Center>
      <Terminal lines={[l[0], "…", ...l.slice(cut)]} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} bad={/FAILED/} hot={/^I got the value 8|left: 10|right: 5/} />
    </Center>
  );
};

const WhyFilter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={14}>
        {Array.from({ length: 8 }, (_, i) => (
          <Box key={i} d={at(0.02 + i * 0.02)} hot={i === 2 || i === 3} size={30} style={{ padding: "16px 22px" }}>
            テスト
          </Box>
        ))}
      </Row>
      <Gap h={40} />
      <Label d={at(0.25)}>全部動かすと、時間がかかることがある</Label>
      <Gap h={40} />
      <Box d={at(0.55)} hot size={40}>
        作業中のところのテストだけ動かしたい
      </Box>
      <Gap h={24} />
      <Box d={at(0.75)} size={38} style={mono0}>
        $ cargo test 名前
      </Box>
    </Center>
  );
};

const WhyIgnore = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.05)} ok size={34}>
          すぐ終わるテスト
        </Ok>
        <Ok d={at(0.1)} ok={false} size={34}>
          1 時間かかるテスト
        </Ok>
      </Row>
      <Gap h={30} />
      <Label d={at(0.2)}>毎回の cargo test では、動かしたくない</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={34}>
          動かすものを全部並べる
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={34}>
          除くものに印を付ける
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["cargo test 名前", "名前（の一部）で絞る", 0.02],
    ["-- --test-threads=1", "1 つずつ動かす", 0.15],
    ["-- --show-output", "通ったテストの出力も見る", 0.3],
    ["-- --ignored", "#[ignore] のテストだけ", 0.45],
    ["-- --include-ignored", "#[ignore] も含めて全部", 0.55],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={30} style={{ ...mono0, minWidth: 560, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={36}>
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
    ["① 絞る", "cargo test に、テストの名前を渡す", 0.1],
    ["② 区切る", "-- の後ろは、テストのプログラムへ", 0.35],
    ["③ 変える", "並列・出力・ignore を選ぶ", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ minWidth: 300, textAlign: "left", padding: "14px 24px" }}>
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

const Outro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.05)} size={64}>
        The Rust Programming Language 第 11 章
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
        次回：テストの整理（第 11 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  sep: Sep,
  help: Help,
  ch2: Ch2,
  parallel: Parallel,
  file: FileScene,
  threads: Threads,
  threadsnum: ThreadsNum,
  ch3: Ch3,
  capture: Capture,
  l1110: L1110,
  l1110run: L1110Run,
  show: Show,
  showfail: ShowFail,
  ch4: Ch4,
  l1111: L1111,
  whyfilter: WhyFilter,
  single: Single,
  multi: Multi,
  module: Module,
  ch5: Ch5,
  whyignore: WhyIgnore,
  ignore: Ignore,
  ignored: Ignored,
  incl: Incl,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
