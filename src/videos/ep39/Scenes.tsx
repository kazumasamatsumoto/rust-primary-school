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
  const log = B("l1223", 0);
  const lines = [log[0], ...log.slice(4)];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1300} hot={/to/} />
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.35)} ok={false} size={34}>
          <span style={mono0}>To</span> で始まる行は出ない
        </Ok>
        <Box d={at(0.65)} hot size={34}>
          大文字と小文字を区別している
        </Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        環境変数ひとつで
        <br />
        <span style={{ color: C.fire }}>探し方を切り替えるには？</span>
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
        第 12 章 Working with Environment Variables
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

/* ---------- 1. 環境変数 ---------- */

const Ch1 = () => <ChapterCard no="1" title="環境変数" sub="environment variable" />;

const EnvVar = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Frame d={at(0.02)} title="ターミナル" color={C.fn}>
          <Box d={at(0.3)} hot size={40} style={mono0}>
            IGNORE_CASE = 1
          </Box>
          <Gap h={14} />
          <Label d={at(0.35)}>名前 = 値</Label>
        </Frame>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44} style={mono0}>
          minigrep
        </Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.1)}>プログラムの外から渡す設定</Label>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={34}>
        <Row gap={30}>
          <Box d={at(0.02)} size={36} style={{ minWidth: 420, textAlign: "center" }}>
            コマンドライン引数
          </Box>
          <Ok d={at(0.15)} ok={false} size={34}>
            毎回打つ
          </Ok>
        </Row>
        <Row gap={30}>
          <Box d={at(0.4)} hot size={36} style={{ minWidth: 420, textAlign: "center" }}>
            環境変数
          </Box>
          <Ok d={at(0.5)} ok size={34}>
            一度決めれば、そのターミナルの間ずっと
          </Ok>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 2. 失敗するテスト ---------- */

const Ch2 = () => <ChapterCard no="2" title="失敗するテスト" sub="#[test] fn case_insensitive" />;

const L1220A = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L1220A}
        steps={[
          { lines: [19], at: at(0.05) },
          { lines: [25], at: at(0.35) },
        ]}
        fontSize={28}
        width={1150}
      />
      <Col gap={20}>
        <Box d={at(0.05)} size={32} style={mono0}>
          one_result → case_sensitive
        </Box>
        <Box d={at(0.35)} hot size={32} style={mono0}>
          Duct tape.
        </Box>
        <Ok d={at(0.6)} ok={false} size={30}>
          大文字の D は <span style={mono0}>"duct"</span> に合わない
        </Ok>
      </Col>
    </Center>
  );
};

const L1220B = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel
        snippet={K.L1220B}
        steps={[
          { lines: [31], at: at(0.05) },
          { lines: [32], at: at(0.25) },
          { lines: [40], at: at(0.55) },
        ]}
        fontSize={25}
        width={1150}
        maxLines={13}
      />
      <Col gap={20}>
        <Box d={at(0.25)} hot size={36} style={mono0}>
          query = "rUsT"
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} size={32} style={mono0}>
          "Rust:"
        </Box>
        <Box d={at(0.6)} size={32} style={mono0}>
          "Trust me."
        </Box>
      </Col>
    </Center>
  );
};

const Fail = () => {
  const at = useAt();
  const lines = only(L("l1220"), /^(\$ cargo test|error\[|  -->|41 |   \|  )/);
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} bad={/^error\[/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34} style={mono0}>
          search_case_insensitive
        </Box>
        <Box d={at(0.55)} hot size={34}>
          まだ無い → コンパイルできない
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. 小文字にそろえる ---------- */

const Ch3 = () => <ChapterCard no="3" title="小文字にそろえる" sub="to_lowercase" />;

const L1221 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel
        snippet={K.L1221}
        steps={[
          { lines: [14], at: at(0.05) },
          { lines: [18], at: at(0.45) },
          { lines: [22], at: at(0.7) },
        ]}
        fontSize={25}
        width={1150}
        maxLines={13}
      />
      <Col gap={20}>
        <Label d={at(0.15)}>search とほぼ同じ</Label>
        <Box d={at(0.45)} hot size={32} style={mono0}>
          query.to_lowercase()
        </Box>
        <Box d={at(0.7)} hot size={32} style={mono0}>
          line.to_lowercase()
        </Box>
        <Label d={at(0.75)}>小文字にしてから比べる</Label>
      </Col>
    </Center>
  );
};

const Shadow = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={42} style={mono0}>
        let query = query.to_lowercase();
      </Box>
      <Gap h={20} />
      <Label d={at(0.3)}>同じ名前で覆い隠す（シャドーイング）</Label>
      <Gap h={50} />
      <Row gap={24}>
        {['"rUsT"', '"RUST"', '"Rust"'].map((s, i) => (
          <Box key={s} d={at(0.55 + i * 0.05)} size={36} style={mono0}>
            {s}
          </Box>
        ))}
        <Arrow d={at(0.7)} />
        <Box d={at(0.75)} hot size={36} style={mono0}>
          "rust"
        </Box>
      </Row>
    </Center>
  );
};

const Str = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={38} style={mono0}>
          to_lowercase()
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} hot size={38}>
          新しい <span style={mono0}>String</span>
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} size={38} style={mono0}>
          query: String
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={38} style={mono0}>
          .contains(&amp;query)
        </Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.7)}>contains は文字列スライスを受け取る</Label>
    </Center>
  );
};

const Unicode = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Ok d={at(0.02)} ok size={38}>
          基本的な Unicode は扱える
        </Ok>
        <Ok d={at(0.3)} ok={false} size={38}>
          100 パーセント正確ではない
        </Ok>
        <Arrow d={at(0.55)} down />
        <Box d={at(0.6)} hot size={38}>
          本物のアプリなら、もう一手間
        </Box>
      </Col>
    </Center>
  );
};

const Pass = () => {
  const at = useAt();
  const log = B("l1221", 0);
  const lines = [log[0], log[4], log[5], log[6], log[7]];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.06)} fontSize={28} width={1780} hot={/\.\.\. ok|2 passed/} />
      <Gap h={50} />
      <Sticker delay={at(0.55)} size={52} color="#4ade80">
        2 つとも通った
      </Sticker>
    </Center>
  );
};

/* ---------- 4. Config で選ぶ ---------- */

const Ch4 = () => <ChapterCard no="4" title="Config で選ぶ" sub="ignore_case: bool" />;

const Cfg = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.CFG} highlight={[31]} at={at(0.1)} fontSize={38} width={1100} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          ignore_case
        </Box>
        <Label d={at(0.5)}>型は bool</Label>
        <Box d={at(0.6)} size={34} style={mono0}>
          true / false
        </Box>
      </Row>
    </Center>
  );
};

const L1222 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel
        snippet={K.L1222}
        steps={[
          { lines: [52], at: at(0.05) },
          { lines: [53, 54, 55], at: at(0.3) },
          { lines: [52, 56], at: at(0.65) },
        ]}
        fontSize={25}
        width={1150}
        maxLines={13}
      />
      <Col gap={20}>
        <Box d={at(0.05)} hot size={32} style={mono0}>
          if config.ignore_case
        </Box>
        <Box d={at(0.3)} size={30} style={mono0}>
          search_case_insensitive
        </Box>
        <Label d={at(0.33)}>か</Label>
        <Box d={at(0.36)} size={30} style={mono0}>
          search
        </Box>
        <Box d={at(0.65)} hot size={30} style={mono0}>
          let results = if …
        </Box>
      </Col>
    </Center>
  );
};

const Missing = () => {
  const at = useAt();
  const lines = only(L("l1222"), /^(\$ cargo build|error\[|  -->|44 |   \|  )/);
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1500} bad={/^error\[/} hot={/missing `ignore_case`/} />
      <Gap h={40} />
      <Box d={at(0.5)} hot size={34}>
        <span style={mono0}>ignore_case</span> に値を入れていない
      </Box>
    </Center>
  );
};

/* ---------- 5. 環境変数を読む ---------- */

const Ch5 = () => <ChapterCard no="5" title="環境変数を読む" sub="env::var" />;

const L1223 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel
        snippet={K.L1223}
        steps={[
          { lines: [38], at: at(0.05) },
          { lines: [40, 41, 42, 43, 44], at: at(0.75) },
        ]}
        fontSize={25}
        width={1150}
        maxLines={13}
      />
      <Col gap={20}>
        <Box d={at(0.1)} size={32} style={mono0}>
          std::env
        </Box>
        <Box d={at(0.3)} size={32} style={mono0}>
          env::var(…)
        </Box>
        <Box d={at(0.5)} hot size={32} style={mono0}>
          "IGNORE_CASE"
        </Box>
      </Col>
    </Center>
  );
};

const Res = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={44} style={mono0}>
        env::var("IGNORE_CASE")
      </Box>
      <Gap h={20} />
      <Label d={at(0.05)}>Result を返す</Label>
      <Gap h={50} />
      <Col gap={26}>
        <Row gap={30}>
          <Box d={at(0.3)} size={36} style={{ minWidth: 380, textAlign: "center" }}>
            設定されている
          </Box>
          <Arrow d={at(0.33)} />
          <Box d={at(0.36)} hot size={36} style={mono0}>
            Ok(値)
          </Box>
        </Row>
        <Row gap={30}>
          <Box d={at(0.62)} size={36} style={{ minWidth: 380, textAlign: "center" }}>
            設定されていない
          </Box>
          <Arrow d={at(0.65)} />
          <Box d={at(0.68)} size={36} style={{ ...mono0, borderColor: C.red }}>
            Err
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const IsOk = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40} style={mono0}>
        let ignore_case = env::var("IGNORE_CASE").is_ok();
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.15)} ok={false} size={34}>
          値の中身
        </Ok>
        <Ok d={at(0.35)} ok size={34}>
          設定されているか
        </Ok>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.6)} size={34} style={{ ...mono0, opacity: 0.6 }}>
          unwrap
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={34} style={mono0}>
          is_ok
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 6. 動かしてみる ---------- */

const Ch6 = () => <ChapterCard no="6" title="動かしてみる" sub="IGNORE_CASE=1 cargo run -- to poem.txt" />;

const Run: React.FC<{ i: number; note: React.ReactNode; hot: RegExp }> = ({ i, note, hot }) => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={B("l1223", i)} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={hot} />
      <Gap h={40} />
      <Box d={at(0.55)} hot size={38}>
        {note}
      </Box>
    </Center>
  );
};

const Run1 = () => <Run i={0} hot={/^(Are|How)/} note="小文字の to を含む 2 行だけ" />;
const Run2 = () => <Run i={1} hot={/^To /} note="大文字の To で始まる行も出た" />;
const Run0 = () => <Run i={2} hot={/^To /} note="値は見ない。設定されているかだけ" />;

const PowerShell = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        PowerShell では
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        <Box d={at(0.1)} size={34} style={mono0}>
          PS&gt; $Env:IGNORE_CASE=1; cargo run -- to poem.txt
        </Box>
        <Label d={at(0.35)}>セッションの間ずっと残る</Label>
        <Box d={at(0.65)} hot size={34} style={mono0}>
          PS&gt; Remove-Item Env:IGNORE_CASE
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["case_insensitive", "失敗するテストから", 0.02],
    ["to_lowercase", "小文字にそろえて比べる", 0.25],
    ["ignore_case", "Config で関数を選ぶ", 0.5],
    ["env::var(…).is_ok()", "設定されているかで決める", 0.72],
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
  const rows: [string, React.ReactNode, number][] = [
    ["① 確かめる", <>設定されているかを <Code>env::var</Code> で</>, 0.08],
    ["② 選ぶ", "その結果で、呼ぶ関数を選ぶ", 0.45],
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
        次回：エラーを標準エラーに出す（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  envvar: EnvVar,
  why: Why,
  ch2: Ch2,
  l1220a: L1220A,
  l1220b: L1220B,
  fail: Fail,
  ch3: Ch3,
  l1221: L1221,
  shadow: Shadow,
  string: Str,
  unicode: Unicode,
  pass: Pass,
  ch4: Ch4,
  cfg: Cfg,
  l1222: L1222,
  missing: Missing,
  ch5: Ch5,
  l1223: L1223,
  result: Res,
  isok: IsOk,
  ch6: Ch6,
  run1: Run1,
  run2: Run2,
  run0: Run0,
  powershell: PowerShell,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
