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
    <Center pb={250}>
      <CodePanel snippet={K.L1311} steps={[{ lines: [7], at: at(0.08) }]} fontSize={40} width={1300} />
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.45)} ok={false} size={36}>
          インデックス
        </Ok>
        <Ok d={at(0.6)} ok={false} size={36}>
          終わりの判定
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
        <span style={mono0}>for</span> ループの裏では
        <br />
        <span style={{ color: C.fire }}>何が動いている？</span>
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
        第 13 章 Iterators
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

/* ---------- 1. イテレータとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="イテレータとは" sub="iterators" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Seq items={["1", "2", "3"]} d={at(0.02)} size={52} />
        <Arrow d={at(0.2)} />
        <Box d={at(0.24)} hot size={44}>
          1 つずつ順に渡す
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.42)} size={36}>
          どこで終わるかも判断
        </Box>
        <Ok d={at(0.7)} ok size={36}>
          自分で書かなくていい
        </Ok>
      </Row>
    </Center>
  );
};

const Lazy = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1310} steps={[{ lines: [5], at: at(0.08) }]} fontSize={44} width={1200} />
      <Gap h={50} />
      <Box d={at(0.4)} hot size={48}>
        イテレータは怠け者（lazy）
      </Box>
      <Gap h={30} />
      <Label d={at(0.6)}>使い切るメソッドを呼ぶまで、何もしない</Label>
    </Center>
  );
};

const L1311 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1311} steps={[{ lines: [5], at: at(0.05) }, { lines: [7, 8, 9], at: at(0.25) }]} fontSize={32} width={950} />
      <Col gap={20}>
        <Terminal lines={pick("l1311", [0, 4, 5, 6])} at={at(0.5)} perLine={at(0.03)} fontSize={34} width={600} hot={/^Got/} />
        <Label d={at(0.55)}>Compiling などの行は省略</Label>
      </Col>
    </Center>
  );
};

const Index = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={60}>
        <Col gap={14} center>
          <Label d={at(0.02)}>イテレータがないと</Label>
          <Box d={at(0.05)} size={34}>
            インデックスを 0 から
          </Box>
          <Arrow d={at(0.12)} down />
          <Box d={at(0.15)} size={34}>
            1 ずつ増やす
          </Box>
          <Arrow d={at(0.22)} down />
          <Box d={at(0.25)} size={34}>
            要素の数で止める
          </Box>
        </Col>
        <Col gap={22} center>
          <Label d={at(0.55)}>イテレータなら</Label>
          <Box d={at(0.58)} hot size={40}>
            全部まかせる
          </Box>
          <Ok d={at(0.75)} ok size={34}>
            ベクタ以外の並びにも
          </Ok>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 2. Iterator トレイトと next ---------- */

const Ch2 = () => <ChapterCard no="2" title="Iterator トレイトと next" sub="the Iterator trait" />;

const Trait = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.TRAIT} steps={[{ lines: [58], at: at(0.04) }, { lines: [59], at: at(0.3) }]} fontSize={34} width={1000} />
      <Col gap={24}>
        <Box d={at(0.3)} hot size={34} style={mono0}>
          type Item
        </Box>
        <Label d={at(0.36)}>トレイトに結びついた型（第 20 章）</Label>
        <Arrow d={at(0.65)} down />
        <Box d={at(0.7)} size={34}>
          いまは「返す値の型」
        </Box>
      </Col>
    </Center>
  );
};

const Next = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={56} style={mono0}>
        fn next(&amp;mut self)
      </Box>
      <Label d={at(0.1)}>必ず書くのは、これだけ</Label>
      <Gap h={50} />
      <Row gap={20}>
        <Seq items={["Some(1)", "Some(2)", "Some(3)"]} d={at(0.35)} step={0.06} size={40} />
        <Box d={at(0.62)} size={40} style={{ ...mono0, padding: "16px 26px", borderColor: C.red }}>
          None
        </Box>
      </Row>
      <Gap h={24} />
      <Row gap={200}>
        <Label d={at(0.4)}>1 つずつ Some に包んで</Label>
        <Label d={at(0.66)}>終わったら None</Label>
      </Row>
    </Center>
  );
};

const L1312 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1312} steps={[{ lines: [8], at: at(0.05) }, { lines: [10, 11, 12], at: at(0.22) }, { lines: [13], at: at(0.45) }]} fontSize={28} width={1000} />
      <Col gap={20}>
        <Box d={at(0.22)} size={32} style={mono0}>
          Some(&amp;1) → Some(&amp;2) → Some(&amp;3)
        </Box>
        <Box d={at(0.45)} size={32} style={{ ...mono0, borderColor: C.red }}>
          4 回目は None
        </Box>
        <Terminal lines={testPart("l1312")} at={at(0.65)} perLine={at(0.03)} fontSize={24} width={720} hot={/ ok$/} />
      </Col>
    </Center>
  );
};

const Mut = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1312} steps={[{ lines: [8], at: at(0.04) }]} fontSize={34} width={1300} maxLines={5} />
      <Gap h={40} />
      <Col gap={24}>
        <Row gap={24}>
          <Box d={at(0.1)} size={34} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>
            next
          </Box>
          <Arrow d={at(0.14)} />
          <Box d={at(0.18)} hot size={34}>
            いまの位置を書き換える → <Code>mut</Code> が要る
          </Box>
        </Row>
        <Row gap={24}>
          <Box d={at(0.55)} size={34} style={{ ...mono0, minWidth: 220, textAlign: "center" }}>
            for
          </Box>
          <Arrow d={at(0.59)} />
          <Box d={at(0.63)} size={34}>
            所有権を取って、裏で可変にする
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const Kinds = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["iter", "不変の参照", 0.02],
    ["into_iter", "所有権ごと", 0.35],
    ["iter_mut", "可変の参照", 0.65],
  ];
  return (
    <Center>
      <Col gap={26}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={44} style={{ ...mono0, minWidth: 340, textAlign: "center" }}>
              {k}
            </Box>
            <Arrow d={at(d + 0.02)} />
            <Title d={at(d + 0.04)} size={48}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- 3. 使い切るメソッド ---------- */

const Ch3 = () => <ChapterCard no="3" title="使い切るメソッド" sub="consuming adapters" />;

const Consume = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={40}>
        <Code>Iterator</Code> トレイトの、ほかの多くのメソッド
      </Box>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          <Code>next</Code> を呼ぶ
        </Box>
        <Arrow d={at(0.36)} />
        <Box d={at(0.4)} hot size={40}>
          イテレータを使い切る
        </Box>
      </Row>
      <Gap h={70} />
      <Sticker delay={at(0.7)} size={40}>
        消費アダプタ（consuming adapters）
      </Sticker>
    </Center>
  );
};

const L1313 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1313} steps={[{ lines: [10], at: at(0.05) }, { lines: [12], at: at(0.4) }]} fontSize={30} width={1000} />
      <Col gap={24}>
        <Box d={at(0.3)} hot size={40} style={mono0}>
          1 + 2 + 3 = 6
        </Box>
        <Terminal lines={testPart("l1313")} at={at(0.6)} perLine={at(0.03)} fontSize={24} width={720} hot={/ ok$/} />
      </Col>
    </Center>
  );
};

const After = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1313} steps={[{ lines: [10], at: at(0.04) }]} fontSize={36} width={1300} maxLines={5} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} hot size={38}>
          <Code>sum</Code> が所有権を取る
        </Box>
        <Arrow d={at(0.5)} />
        <Ok d={at(0.55)} ok={false} size={38}>
          <Code>v1_iter</Code> はもう使えない
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 4. 別のイテレータを作る ---------- */

const Ch4 = () => <ChapterCard no="4" title="別のイテレータを作る" sub="iterator adapters" />;

const Adapter = () => {
  const at = useAt();
  return (
    <Center>
      <Sticker delay={at(0.02)} size={40}>
        イテレータアダプタ（iterator adapters）
      </Sticker>
      <Gap h={36} />
      <Label d={at(0.1)}>使い切らずに、別のイテレータを作る</Label>
      <Gap h={50} />
      <Row gap={24}>
        <Seq items={["1", "2", "3"]} d={at(0.5)} step={0.03} size={40} />
        <Arrow d={at(0.6)} />
        <Box d={at(0.63)} hot size={40} style={mono0}>
          map(|x| x + 1)
        </Box>
        <Arrow d={at(0.7)} />
        <Seq items={["2", "3", "4"]} d={at(0.73)} step={0.03} size={40} />
      </Row>
    </Center>
  );
};

const L1314 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L1314} steps={[{ lines: [5], at: at(0.05) }]} fontSize={32} width={1300} />
      <Gap h={24} />
      <Terminal lines={pick("l1314", [0, 2, 3, 5, 6, 8])} at={at(0.3)} perLine={at(0.02)} fontSize={28} width={1500} hot={/iterators are lazy/} />
    </Center>
  );
};

const L1315 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1315} steps={[{ lines: [5], at: at(0.05) }, { lines: [7], at: at(0.4) }]} fontSize={34} width={1500} />
      <Gap h={30} />
      <Row gap={30}>
        <Col gap={12}>
          <Terminal lines={pick("l1315", [0, 3])} at={at(0.6)} perLine={at(0.02)} fontSize={30} width={760} />
          <Label d={at(0.62)}>Compiling などの行は省略</Label>
        </Col>
        <Box d={at(0.75)} hot size={32}>
          出力なし ＝ <Code>assert_eq!</Code> が通った
        </Box>
      </Row>
    </Center>
  );
};

const Chain = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <Box d={at(0.02)} size={38} style={mono0}>
          iter()
        </Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={38}>
          アダプタ
        </Box>
        <Arrow d={at(0.14)} />
        <Box d={at(0.18)} size={38}>
          アダプタ
        </Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} hot size={38}>
          使い切るメソッド
        </Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.7)}>最後に使い切って、初めて全部が動く</Label>
    </Center>
  );
};

/* ---------- 5. filter とクロージャ ---------- */

const Ch5 = () => <ChapterCard no="5" title="filter とクロージャ" sub="closures that capture their environment" />;

const Filter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} hot size={48} style={mono0}>
          filter(|s| …)
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={44} style={mono0}>
          bool
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.4)} ok size={38}>
          <Code>true</Code> なら残す
        </Ok>
        <Ok d={at(0.6)} ok={false} size={38}>
          <Code>false</Code> なら外す
        </Ok>
      </Row>
    </Center>
  );
};

const L1316 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1316} steps={[{ lines: [2, 3, 4, 5], at: at(0.05) }, { lines: [7, 8], at: at(0.3) }]} fontSize={30} width={1500} />
      <Gap h={30} />
      <Box d={at(0.6)} hot size={34}>
        クロージャが、引数の <Code>shoe_size</Code> を取り込む
      </Box>
    </Center>
  );
};

const Test1316 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1316T} steps={[{ lines: [32], at: at(0.04) }, { lines: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46], at: at(0.2) }]} fontSize={22} width={950} maxLines={15} />
      <Col gap={20}>
        <Row gap={16}>
          <Box d={at(0.25)} hot size={30}>sneaker</Box>
          <Box d={at(0.3)} hot size={30}>boot</Box>
          <Box d={at(0.35)} size={30} style={{ opacity: 0.5, textDecoration: "line-through" }}>sandal</Box>
        </Row>
        <Terminal lines={testPart("l1316")} at={at(0.6)} perLine={at(0.03)} fontSize={24} width={720} hot={/ ok$/} />
        <Label d={at(0.65)}>警告と Compiling などの行は省略</Label>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["next", "1 つずつ。最後は None", 0.02],
    ["sum / collect", "使い切る", 0.3],
    ["map / filter", "別のイテレータを作る", 0.55],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.8)}>アダプタは、使い切るまで動かない</Label>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  const rows: [string, React.ReactNode, number][] = [
    ["for", <><Code>next</Code> を呼び続ける</>, 0.08],
    ["Some(x)", <><Code>x</Code> で 1 周回す</>, 0.4],
    ["None", "ループを終える", 0.65],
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
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 260, textAlign: "center", padding: "14px 24px" }}>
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
        次回：minigrep をイテレータで書き直す（第 13 章）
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
  lazy: Lazy,
  l1311: L1311,
  index: Index,
  ch2: Ch2,
  trait: Trait,
  next: Next,
  l1312: L1312,
  mut: Mut,
  kinds: Kinds,
  ch3: Ch3,
  consume: Consume,
  l1313: L1313,
  after: After,
  ch4: Ch4,
  adapter: Adapter,
  l1314: L1314,
  l1315: L1315,
  chain: Chain,
  ch5: Ch5,
  filter: Filter,
  l1316: L1316,
  test1316: Test1316,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
