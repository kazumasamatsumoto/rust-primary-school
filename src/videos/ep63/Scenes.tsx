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

/** 矢印で指す絵（参照・Box・MyBox が値を指す） */
const Points: React.FC<{ from: string; to: string; d: number; hot?: boolean }> = ({ from, to, d, hot }) => (
  <Row gap={24}>
    <Box d={d} hot={hot} size={48} style={mono0}>{from}</Box>
    <Arrow d={d + 0.05} />
    <Box d={d + 0.1} size={44}>{to}</Box>
  </Row>
);

/** リストの 1 つの要素（Cons の値） */
const Cell: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={44} style={{ ...mono0, padding: "14px 26px", minWidth: 70, textAlign: "center" }}>
    {v}
  </Box>
);
const Tag: React.FC<{ v: string; d: number; color?: string }> = ({ v, d, color = C.fn }) => (
  <Title d={d} size={44} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);
const Diag: React.FC<{ d: number; ch: string }> = ({ d, ch }) => {
  const f = useCurrentFrame();
  return <div style={{ fontSize: 60, color: C.fire, opacity: pop(f, d) }}>{ch}</div>;
};


/** 小さな札（スレッドの番号など） */
const Chip: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={32} style={{ ...mono0, padding: "10px 18px", minWidth: 40, textAlign: "center" }}>
    {v}
  </Box>
);
const T: React.FC<{ k: keyof typeof LOGS; title: string; size?: number; hot?: RegExp; per?: number }> = ({ k, title, size = 30, hot, per = 0.04 }) => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title={title} lines={L(k)} at={at(0.04)} perLine={at(per)} fontSize={size} width={1500} hot={hot} />
    </Center>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={46} style={mono0}>stream.next().await</Box>
      <Gap h={50} />
      <Arrow d={at(0.3)} down />
      <Gap h={30} />
      <Ok d={at(0.5)} ok={false} size={44}>no method named <Code>next</Code></Ok>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={76}>
        イテレータから作ったストリームの
        <br />
        <span style={{ ...mono0, color: C.gold }}>next</span> は、
        <span style={{ color: C.fire }}>どうすれば使える？</span>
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
        第 17 章 Streams: Futures in Sequence
      </Sticker>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={34} style={mono0}>
          rustc 1.100.1
        </Box>
        <Box d={at(0.56)} size={34} style={mono0}>
          cargo 1.100.1
        </Box>
        <Box d={at(0.62)} size={34} style={mono0}>
          trpl 0.3.0
        </Box>
        <Box d={at(0.68)} size={34}>
          手元の Mac で録った出力
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 1. ストリームとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="ストリームとは" sub="Stream" />;

const Recv = () => {
  const at = useAt();
  const msgs = ["'hi'", "'from'", "'the'", "'future'"];
  return (
    <Center>
      <Box d={at(0.02)} hot size={46} style={mono0}>rx.recv().await</Box>
      <Gap h={60} />
      <Row gap={20}>
        {msgs.map((m, i) => (
          <Row key={m} gap={20}>
            {i > 0 && <Arrow d={at(0.3 + i * 0.12)} />}
            <Chip v={m} d={at(0.3 + i * 0.12)} />
          </Row>
        ))}
      </Row>
      <Gap h={40} />
      <Label d={at(0.75)}>時間をかけて、1 つずつ届く</Label>
    </Center>
  );
};

const Stream = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        {["1", "2", "3", "4", "…"].map((v, i) => (
          <Cell key={i} v={v} d={at(0.04 + i * 0.08)} />
        ))}
      </Row>
      <Gap h={30} />
      <Label d={at(0.4)}>時間 →</Label>
      <Gap h={50} />
      <Sticker delay={at(0.6)} size={54}>
        ストリーム（stream）
      </Sticker>
    </Center>
  );
};

const Examples = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Box d={at(0.02)} size={44}>キューに入ってくる仕事</Box>
        <Box d={at(0.3)} size={44}>大きなファイルを、少しずつ読む</Box>
        <Box d={at(0.6)} size={44}>ネットワークから届くデータ</Box>
      </Col>
    </Center>
  );
};

const Combine = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44}>ストリーム</Box>
        <Title d={at(0.08)} size={44}>＋</Title>
        <Box d={at(0.12)} size={44}>ほかの <Code>Future</Code></Box>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40}>まとめる</Box>
        <Box d={at(0.62)} size={40}>時間を区切る</Box>
        <Box d={at(0.74)} size={40}>間引く</Box>
      </Row>
    </Center>
  );
};

const VsIter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={48}>イテレータ</Box>
        <Title d={at(0.08)} size={48}>と</Title>
        <Box d={at(0.12)} hot size={48}>ストリーム</Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Sticker delay={at(0.55)} size={44}>1. 時間</Sticker>
        <Sticker delay={at(0.7)} size={44}>2. API</Sticker>
      </Row>
    </Center>
  );
};

const Diff = () => {
  const at = useAt();
  const rows: [string, string, string, number, boolean][] = [
    ["イテレータ", "iter.next()", "同期。すぐ返す", 0.02, false],
    ["ストリーム", "stream.next().await", "非同期。待つ", 0.55, true],
  ];
  return (
    <Center>
      <Col gap={40}>
        {rows.map(([k, c, v, d, hot]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} size={40} style={{ minWidth: 260, textAlign: "center", padding: "12px 24px" }}>{k}</Box>
            <Box d={at(d + 0.04)} hot={hot} size={40} style={{ ...mono0, minWidth: 560, textAlign: "center", padding: "12px 24px" }}>{c}</Box>
            <Title d={at(d + 0.08)} size={42}>{v}</Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const AsyncIter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={48}>ストリーム</Box>
        <Title d={at(0.08)} size={48}>＝</Title>
        <Box d={at(0.14)} size={48}>イテレータの <Code>async</Code> 版</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.6)}>次の値を、非同期にくれる</Label>
    </Center>
  );
};

/* ---------- 2. イテレータから作る ---------- */

const Ch2 = () => <ChapterCard no="2" title="イテレータから作る" sub="stream_from_iter" />;

const FromIter = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={46}>どんなイテレータ</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} hot size={46} style={mono0}>trpl::stream_from_iter</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.54)} size={46}>ストリーム</Box>
      </Row>
    </Center>
  );
};

const L1721 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1721} steps={[{ lines: [6, 7], at: at(0.02) }, { lines: [8], at: at(0.35) }, { lines: [10], at: at(0.65) }]} fontSize={34} width={1500} />
    </Center>
  );
};

const E0599 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-21・一部）" lines={wrap(pick("e0599", [0, 2, 3, 4, 5, 6]), 80)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} hot={/^error\[|\^/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok={false} size={42}><Code>next</Code> という名前のメソッドが無い</Ok>
    </Center>
  );
};

const Help = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（Listing 17-21・続き）" lines={wrap(pick("e0599", [8, 11, 12, 13, 14, 15]), 80)} at={at(0.04)} perLine={at(0.04)} fontSize={28} width={1600} hot={/trpl::StreamExt/} />
    </Center>
  );
};

const Scope = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44} style={mono0}>use</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={44}>トレイトがスコープに入る</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.36)} size={44}>メソッドが呼べる</Box>
      </Row>
    </Center>
  );
};

const Ext = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok={false} size={46}><Code>Stream</Code></Ok>
        <Ok d={at(0.12)} ok size={46}><Code>StreamExt</Code></Ok>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.4)} hot size={44} style={mono0}>Ext</Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={44}>extension（拡張）</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.75)}>トレイトを、別のトレイトで広げる</Label>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Frame d={at(0.55)} title="StreamExt（高い層）">
          <Row gap={20}>
            <Chip v="next" d={at(0.6)} hot />
            <Chip v="filter" d={at(0.64)} />
            <Chip v="map" d={at(0.68)} />
            <Chip v="…" d={at(0.72)} />
          </Row>
        </Frame>
        <Frame d={at(0.02)} color={C.fn} title="Stream（低い層）">
          <Row gap={20}>
            <Box d={at(0.1)} size={36} style={mono0}>Iterator</Box>
            <Title d={at(0.14)} size={36}>＋</Title>
            <Box d={at(0.18)} size={36} style={mono0}>Future</Box>
          </Row>
        </Frame>
      </Col>
    </Center>
  );
};

const NotStd = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={44}>標準ライブラリには、まだ無い</Ok>
      <Gap h={40} />
      <Ok d={at(0.5)} ok size={44}>多くのクレートが、似た形を使う</Ok>
    </Center>
  );
};

const L1722 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1722} highlight={[4]} at={at(0.2)} fontSize={36} width={1300} />
    </Center>
  );
};

const Run = () => <T k="stream" title="手元の出力（Listing 17-22）" size={30} hot={/value/} per={0.03} />;

const NoneEnd = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={16}>
        {["Some(2)", "Some(4)", "…", "Some(20)", "None"].map((v, i) => (
          <Row key={v} gap={16}>
            {i > 0 && <Arrow d={at(0.04 + i * 0.1)} />}
            <Box d={at(0.04 + i * 0.1)} hot={v === "None"} size={38} style={{ ...mono0, padding: "14px 22px" }}>{v}</Box>
          </Row>
        ))}
      </Row>
      <Gap h={60} />
      <Label d={at(0.65)}>None で、while let のループが終わる</Label>
    </Center>
  );
};

/* ---------- 3. 手元で試した ---------- */

const Ch3 = () => <ChapterCard no="3" title="手元で試した" sub="for / filter" />;

const ForLoop = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.FORLOOP} highlight={[8]} at={at(0.04)} fontSize={28} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（本文にはない・一部）" lines={wrap(pick("forloop", [0, 2]), 84)} at={at(0.4)} perLine={at(0.04)} fontSize={26} width={1600} hot={/^error\[/} />
    </Center>
  );
};

const WhileLet = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok={false} size={44}><Code>for value in stream</Code></Ok>
      <Gap h={40} />
      <Ok d={at(0.4)} ok size={44}><Code>while let Some(value) = stream.next().await</Code></Ok>
    </Center>
  );
};

const Filter = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.FILTER} highlight={[7]} at={at(0.4)} fontSize={26} width={1650} />
    </Center>
  );
};

const FilterRun = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力（本文にはない）" lines={L("filter")} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1300} hot={/value/} />
      <Gap h={40} />
      <Box d={at(0.5)} hot size={42}>イテレータと同じ書き方で、絞り込める</Box>
    </Center>
  );
};

const More = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="StreamExt">
        <Row gap={24}>
          {["next", "filter", "map", "take", "…"].map((v, i) => (
            <Box key={v} d={at(0.1 + i * 0.1)} hot={v === "map" || v === "take"} size={40} style={{ ...mono0, padding: "14px 26px" }}>{v}</Box>
          ))}
        </Row>
      </Frame>
      <Gap h={50} />
      <Label d={at(0.7)}>イテレータでおなじみの道具</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Stream", "順に届く Future", 0.02],
    ["stream_from_iter", "イテレータから作る", 0.3],
    ["StreamExt", "next などの道具", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 440, textAlign: "center", padding: "12px 24px" }}>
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
      <Row gap={24}>
        <Box d={at(0.06)} size={44}><Code>StreamExt</Code> トレイトを</Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={44}>スコープに入れる</Box>
      </Row>
      <Gap h={40} />
      <Box d={at(0.65)} hot size={48} style={mono0}>use trpl::StreamExt;</Box>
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
        The Rust Programming Language 第 17 章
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
        次回：async を支えるトレイト ― Future と Pin
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  recv: Recv,
  stream: Stream,
  examples: Examples,
  combine: Combine,
  vsiter: VsIter,
  diff: Diff,
  asynciter: AsyncIter,
  ch2: Ch2,
  fromiter: FromIter,
  l1721: L1721,
  e0599: E0599,
  help: Help,
  scope: Scope,
  ext: Ext,
  layers: Layers,
  notstd: NotStd,
  l1722: L1722,
  run: Run,
  none: NoneEnd,
  ch3: Ch3,
  forloop: ForLoop,
  whilelet: WhileLet,
  filter: Filter,
  filterrun: FilterRun,
  more: More,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
