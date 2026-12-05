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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1317} steps={[{ lines: [30], at: at(0.04) }, { lines: [35, 36], at: at(0.3) }]} fontSize={30} width={1100} maxLines={12} />
      <Col gap={24}>
        <Box d={at(0.35)} hot size={40} style={mono0}>
          .clone()
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} size={34}>
          文字列を丸ごとコピー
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
        この <span style={mono0}>clone</span> は
        <br />
        <span style={{ color: C.fire }}>どうすれば消せる？</span>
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
        第 13 章 Improving Our I/O Project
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

/* ---------- 1. なぜ clone が要ったか ---------- */

const Ch1 = () => <ChapterCard no="1" title="なぜ clone が要ったか" sub="removing a clone" />;

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={44} style={mono0}>
          args: &amp;[String]
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={40}>
          借りているだけ
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.4)} ok={false} size={36}>
          持ち主ではない
        </Ok>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={36}>
          <Code>clone</Code> でコピーを作って <Code>Config</Code> へ
        </Box>
      </Row>
    </Center>
  );
};

const L1317 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={pick("l1317", [0, 4, 5])} at={at(0.05)} perLine={at(0.03)} fontSize={36} width={1000} hot={/^(Are|How)/} />
      <Label d={at(0.1)}>Compiling などの行は省略</Label>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={36}>
          ちゃんと動く
        </Ok>
        <Box d={at(0.6)} size={36}>
          ただ <Code>clone</Code> のたびに、新しくメモリを取る
        </Box>
      </Row>
    </Center>
  );
};

const Plan = () => {
  const at = useAt();
  return (
    <Center>
      <Sticker delay={at(0.02)} size={44}>
        方針
      </Sticker>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.06)} ok={false} size={38}>
          スライスを借りる
        </Ok>
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} hot size={38}>
          イテレータの所有権を受け取る
        </Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.65)}>持ち主になれば、値をそのまま移せる</Label>
    </Center>
  );
};

/* ---------- 2. env::args をそのまま渡す ---------- */

const Ch2 = () => <ChapterCard no="2" title="env::args をそのまま渡す" sub="using the returned iterator directly" />;

const OldMain = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.OLDMAIN} steps={[{ lines: [10], at: at(0.05) }, { lines: [12], at: at(0.55) }]} fontSize={32} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.08)} size={34} style={mono0}>
          env::args()
        </Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} size={34} style={mono0}>
          collect() で Vec に
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={34} style={mono0}>
          &amp;args を build へ
        </Box>
      </Row>
    </Center>
  );
};

const L1318 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1318} steps={[{ lines: [10], at: at(0.05) }]} fontSize={34} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} hot size={38} style={mono0}>
          env::args()
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={38}>
          イテレータを返す
        </Box>
      </Row>
    </Center>
  );
};

const Err1318 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={pick("l1318", [0, 2, 3, 5, 6])} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1700} bad={/^error/} hot={/expected/} />
      <Label d={at(0.1)}>Compiling と、続きの行は省略</Label>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.5)} size={36}>
          待っているのは <Code>&amp;[String]</Code>
        </Box>
        <Arrow d={at(0.58)} />
        <Box d={at(0.62)} hot size={36}>
          来たのは <Code>Args</Code>
        </Box>
      </Row>
    </Center>
  );
};

const L1319 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1319} steps={[{ lines: [29], at: at(0.05) }]} fontSize={40} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={34} style={mono0}>
          impl Iterator&lt;Item = String&gt;
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.64)} size={34}>
          <Code>String</Code> を返すイテレータなら何でも
        </Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.7)}>impl Trait の書き方（第 10 章）</Label>
    </Center>
  );
};

const MutArgs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40}>
          所有権ごと受け取る
        </Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} size={40}>
          回しながら書き換える
        </Box>
      </Row>
      <Gap h={50} />
      <Box d={at(0.55)} hot size={56} style={mono0}>
        mut args
      </Box>
    </Center>
  );
};

const Err1319 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={wrap(pick("l1319", [0, 2, 3, 8, 9, 25, 26, 28, 29]), 100)} at={at(0.04)} perLine={at(0.02)} fontSize={24} width={1750} bad={/^error/} />
      <Label d={at(0.1)}>途中の行は省略</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok={false} size={34}>
          <Code>len</Code> がない
        </Ok>
        <Ok d={at(0.65)} ok={false} size={34}>
          添字で取り出せない
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 3. next で取り出す ---------- */

const Ch3 = () => <ChapterCard no="3" title="next で取り出す" sub="using Iterator trait methods" />;

const L1320 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1320} steps={[{ lines: [28, 29, 30], at: at(0.05) }, { lines: [31], at: at(0.4) }]} fontSize={30} width={1150} maxLines={12} />
      <Col gap={20}>
        <Seq items={["minigrep", "to", "poem.txt"]} d={at(0.4)} step={0.04} size={30} />
        <Box d={at(0.6)} size={32}>
          1 つ目はプログラムの名前
        </Box>
        <Box d={at(0.75)} hot size={32}>
          1 回 <Code>next</Code> を呼んで捨てる
        </Box>
      </Col>
    </Center>
  );
};

const Match = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1320} steps={[{ lines: [33, 34, 35, 36], at: at(0.04) }, { lines: [38, 39, 40, 41], at: at(0.72) }]} fontSize={30} width={1150} maxLines={12} />
      <Col gap={22}>
        <Row gap={16}>
          <Box d={at(0.1)} hot size={32} style={mono0}>
            Some(arg)
          </Box>
          <Arrow d={at(0.14)} />
          <Box d={at(0.18)} size={30} style={mono0}>
            query に
          </Box>
        </Row>
        <Row gap={16}>
          <Box d={at(0.35)} size={32} style={{ ...mono0, borderColor: C.red }}>
            None
          </Box>
          <Arrow d={at(0.39)} />
          <Box d={at(0.43)} size={30} style={mono0}>
            return Err
          </Box>
        </Row>
        <Label d={at(0.75)}>file_path も同じ</Label>
      </Col>
    </Center>
  );
};

const Move = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1320} steps={[{ lines: [34], at: at(0.04) }, { lines: [45, 46, 47, 48, 49], at: at(0.35) }]} fontSize={30} width={1150} maxLines={12} />
      <Col gap={24}>
        <Box d={at(0.06)} size={32}>
          <Code>String</Code> を所有権ごと
        </Box>
        <Arrow d={at(0.35)} down />
        <Box d={at(0.4)} size={32}>
          <Code>Config</Code> に移すだけ
        </Box>
        <Ok d={at(0.7)} ok size={34}>
          <Code>clone</Code> はもう要らない
        </Ok>
      </Col>
    </Center>
  );
};

const Run1320 = () => {
  const at = useAt();
  const lines = [...pick("l1320", [0, 4, 5]), B("l1320", 1)[0], B("l1320", 1)[3], B("l1320", 2)[0], B("l1320", 2)[3]];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1300} hot={/^(Are|How)/} bad={/^Problem/} />
      <Label d={at(0.1)}>Compiling などの行は省略</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.2)} ok size={32}>
          同じ 2 行
        </Ok>
        <Box d={at(0.6)} size={32}>
          足りない引数ごとに、別のエラーの文
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. search を filter で短く ---------- */

const Ch4 = () => <ChapterCard no="4" title="search を filter で短く" sub="iterator adapters" />;

const L1321 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1321} steps={[{ lines: [3], at: at(0.04) }, { lines: [4], at: at(0.25) }, { lines: [6, 7, 8, 9, 10], at: at(0.5) }]} fontSize={34} width={1400} />
    </Center>
  );
};

const L1322 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1322} steps={[{ lines: [2], at: at(0.04) }, { lines: [4], at: at(0.15) }, { lines: [5], at: at(0.35) }, { lines: [6], at: at(0.7) }]} fontSize={40} width={1400} />
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.15)} size={34} style={mono0}>
          lines()
        </Box>
        <Arrow d={at(0.33)} />
        <Box d={at(0.35)} hot size={34} style={mono0}>
          filter(…contains…)
        </Box>
        <Arrow d={at(0.68)} />
        <Box d={at(0.7)} size={34} style={mono0}>
          collect()
        </Box>
      </Row>
    </Center>
  );
};

const NoState = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40} style={{ ...mono0, opacity: 0.6, textDecoration: "line-through" }}>
          let mut results
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} hot size={40}>
          なくなった
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.35)} ok size={36}>
          可変の状態が少ない ＝ 読みやすい
        </Ok>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <Ok d={at(0.65)} ok size={36}>
          並列で探す改良もしやすい
        </Ok>
      </Row>
    </Center>
  );
};

const Test1322 = () => {
  const at = useAt();
  const lines = [...pick("l1322", [0, 4, 5, 6, 7]), B("l1322", 1)[0], B("l1322", 1)[4], B("l1322", 1)[5]];
  return (
    <Center pb={250}>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.04)} fontSize={26} width={1600} hot={/ ok\.? |ok$|^(Are|How)/} />
      <Label d={at(0.1)}>Compiling と、ほかのテストの行などは省略</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.3)} ok size={32}>
          テストは 2 つとも ok
        </Ok>
        <Ok d={at(0.55)} ok size={32}>
          同じ 2 行。振る舞いはそのまま
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 5. ループかイテレータか ---------- */

const Ch5 = () => <ChapterCard no="5" title="ループかイテレータか" sub="choosing between loops and iterators" />;

const Choose = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={44}>
        多くの Rust のプログラマは、イテレータ
      </Box>
      <Gap h={50} />
      <Row gap={40}>
        <Col gap={14} center>
          <Label d={at(0.3)}>ループ</Label>
          <Box d={at(0.33)} size={34}>
            細かい手順が目立つ
          </Box>
        </Col>
        <Col gap={14} center>
          <Label d={at(0.6)}>イテレータ</Label>
          <Box d={at(0.63)} hot size={34}>
            目的が見えやすい
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      <Label d={at(0.35)}>慣れるまでは少し難しい</Label>
    </Center>
  );
};

const Speed = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>
        2 つは本当に同じ？
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          低い水準のループ
        </Box>
        <Arrow d={at(0.36)} />
        <Box d={at(0.4)} hot size={40}>
          速そうに思える…？
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["env::args()", "そのまま渡す", 0.02],
    ["impl Iterator", "所有権ごと受け取る", 0.22],
    ["next", "1 つずつ取り出す", 0.42],
    ["filter / collect", "search を短く", 0.65],
  ];
  return (
    <Center>
      <Col gap={24}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 440, textAlign: "center", padding: "12px 24px" }}>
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
  const rows: [React.ReactNode, React.ReactNode, number][] = [
    ["&[String]", "借りるのをやめる", 0.08],
    ["impl Iterator", "所有権を受け取る", 0.35],
    ["next()", <><Code>String</Code> をそのまま移す</>, 0.62],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={40} />
      <Col gap={26}>
        {rows.map(([k, v, d], i) => (
          <Row key={i} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "14px 24px" }}>
              {k}
            </Box>
            <Arrow d={at(d + 0.02)} />
            <Title d={at(d + 0.03)} size={46}>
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
        The Rust Programming Language 第 13 章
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
        次回：ループとイテレータ、速いのはどっち？（第 13 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  why: Why,
  l1317: L1317,
  plan: Plan,
  ch2: Ch2,
  oldmain: OldMain,
  l1318: L1318,
  err1318: Err1318,
  l1319: L1319,
  mutargs: MutArgs,
  err1319: Err1319,
  ch3: Ch3,
  l1320: L1320,
  match: Match,
  move: Move,
  run1320: Run1320,
  ch4: Ch4,
  l1321: L1321,
  l1322: L1322,
  nostate: NoState,
  test1322: Test1322,
  ch5: Ch5,
  choose: Choose,
  speed: Speed,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
