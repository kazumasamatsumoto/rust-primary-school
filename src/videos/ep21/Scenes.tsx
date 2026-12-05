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

const Center: React.FC<{ children: React.ReactNode; row?: boolean }> = ({
  children,
  row,
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: row ? "row" : "column",
        gap: row ? 40 : 0,
        padding: "60px 80px 200px",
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

/** パスを :: でつないだ箱の列 */
const PathRow: React.FC<{ parts: string[]; d: number; step?: number; size?: number; hotLast?: boolean }> = ({ parts, d, step = 0.06, size = 40, hotLast = true }) => (
  <Row gap={10}>
    {parts.map((p, i) => (
      <Row key={i} gap={10}>
        {i > 0 && (
          <Title d={d + i * step} size={size + 6} color={C.fire}>
            <span style={mono0}>::</span>
          </Title>
        )}
        <Box d={d + i * step} hot={hotLast && i === parts.length - 1} size={size} style={mono0}>
          {p}
        </Box>
      </Row>
    ))}
  </Row>
);
const Ok: React.FC<{ children: React.ReactNode; d: number; ok: boolean; size?: number }> = ({ children, d, ok, size = 38 }) => (
  <Box d={d} size={size} style={{ borderColor: ok ? "#4ade80" : C.red }}>
    <span style={{ color: ok ? "#4ade80" : C.red, marginRight: 16 }}>{ok ? "○" : "✕"}</span>
    {children}
  </Box>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ marginBottom: 20 }}>
          <PathRow parts={["crate", "front_of_house", "hosting", "add_to_waitlist()"]} d={at(0.04 + i * 0.18)} step={0.03} size={34} />
        </div>
      ))}
      <Gap h={30} />
      <Sticker delay={at(0.65)} size={52} color={C.red}>
        毎回これは長い…
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        パスを毎回書かずに
        <br />
        <span style={{ color: C.fire }}>短い名前で呼べないか</span>？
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
        第 7 章 Bringing Paths into Scope with the use Keyword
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

/* ---------- 1. use で近道 ---------- */

const Ch1 = () => <ChapterCard no="1" title="use で近道を作る" sub="スコープに名前を持ち込む" />;

const L711 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L711}
        steps={[
          { lines: [7], at: at(0.08) },
          { lines: [10], at: at(0.62) },
        ]}
        fontSize={30}
        width={1100}
      />
      <Col gap={24}>
        <Box d={at(0.3)} size={34}>
          スコープ ＝ 名前が通じる範囲
        </Box>
        <Arrow d={at(0.6)} down />
        <Box d={at(0.64)} hot size={34} style={mono0}>
          hosting::add_to_waitlist()
        </Box>
      </Col>
    </Center>
  );
};

const Link = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.gold} title="crate">
        <Row gap={40}>
          <Frame d={at(0.06)} color={C.dim} title="front_of_house">
            <Box d={at(0.1)} size={36} style={mono0}>
              hosting
            </Box>
          </Frame>
          <Title d={at(0.25)} size={56} color={C.fire}>
            ⇢
          </Title>
          <Col gap={10} center>
            <Box d={at(0.28)} hot size={36} style={mono0}>
              hosting
            </Box>
            <Label d={at(0.32)}>近道（リンク）</Label>
          </Col>
        </Row>
      </Frame>
      <Gap h={50} />
      <Sticker delay={at(0.72)} size={42}>
        use のパスも、公開かどうかを確かめる
      </Sticker>
    </Center>
  );
};

const L712 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L712}
        steps={[
          { lines: [7], at: at(0.08) },
          { lines: [9, 10, 11, 12, 13], at: at(0.4) },
        ]}
        fontSize={32}
        width={1200}
        maxLines={13}
      />
    </Center>
  );
};

const Err712 = () => {
  const at = useAt();
  const log = B("l712", 0);
  const pick = [0, 1, 2, 3, 4, 5, 6, 13, 14, 15, 16, 17].map((i) => log[i]);
  return (
    <Center>
      <Terminal lines={pick} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1600} bad={/^error/} hot={/use of unresolved|\^\^\^\^\^\^\^\^\^/} />
    </Center>
  );
};

const Scope = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.gold} title="crate（ここで use）">
        <Row gap={40}>
          <Box d={at(0.08)} hot size={36} style={mono0}>
            hosting ✓
          </Box>
          <Frame d={at(0.35)} color={C.red} title="mod customer">
            <Box d={at(0.45)} size={34} style={{ ...mono0, borderColor: C.red }}>
              hosting <span style={{ color: C.red }}>？</span>
            </Box>
          </Frame>
        </Row>
      </Frame>
      <Gap h={40} />
      <Sticker delay={at(0.6)} size={44}>
        近道は、書いたスコープの中だけ
      </Sticker>
    </Center>
  );
};

const Fix712 = () => {
  const at = useAt();
  const log = B("fix", 0);
  return (
    <Center>
      <Row gap={30}>
        <CodePanel snippet={K.FIX} highlight={[11]} at={at(0.3)} fontSize={30} width={1000} maxLines={5} />
        <Col gap={20}>
          <Box d={at(0.02)} size={32}>
            ① use を customer の中へ
          </Box>
          <Box d={at(0.12)} hot size={32}>
            ② super::hosting で親の近道を指す
          </Box>
        </Col>
      </Row>
      <Gap h={20} />
      <Terminal lines={only(log, /^\$|Compiling|Finished/)} at={at(0.6)} perLine={at(0.05)} fontSize={26} width={1300} hot={/Finished/} />
    </Center>
  );
};

/* ---------- 2. 慣例 ---------- */

const Ch2 = () => <ChapterCard no="2" title="use の書き方の慣例" sub="関数は親まで・型はフルパス" />;

const L713 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L713}
        steps={[
          { lines: [7], at: at(0.08) },
          { lines: [10], at: at(0.3) },
        ]}
        fontSize={34}
        width={1150}
      />
      <Col gap={24}>
        <Ok d={at(0.3)} ok size={34}>
          動く
        </Ok>
        <Ok d={at(0.45)} ok={false} size={34}>
          慣例ではない
        </Ok>
      </Col>
    </Center>
  );
};

const Idiom = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={18} center>
          <Label d={at(0.02)}>関数まで use</Label>
          <Box d={at(0.05)} size={40} style={mono0}>
            add_to_waitlist()
          </Box>
          <Ok d={at(0.6)} ok={false} size={32}>
            どこの関数？
          </Ok>
        </Col>
        <Col gap={18} center>
          <Label d={at(0.15)}>親のモジュールまで use</Label>
          <Box d={at(0.18)} hot size={40} style={mono0}>
            hosting::add_to_waitlist()
          </Box>
          <Ok d={at(0.65)} ok size={32}>
            よその関数だとひと目でわかる
          </Ok>
        </Col>
      </Row>
    </Center>
  );
};

const L714 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L714} highlight={[1]} at={at(0.25)} fontSize={34} width={1200} />
      <Gap h={40} />
      <Row gap={30}>
        <Label d={at(0.02)}>構造体・列挙型</Label>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={36}>
          フルパスで use
        </Box>
      </Row>
    </Center>
  );
};

const L715 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L715} highlight={[2, 3]} at={at(0.2)} fontSize={34} width={1100} />
      <Gap h={16} />
      <CodePanel snippet={K.L715B} highlight={[12]} at={at(0.55)} fontSize={34} width={1100} />
    </Center>
  );
};

const Dup = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.DUP} highlight={[1, 2]} at={at(0.04)} fontSize={30} width={1300} maxLines={3} />
      <Gap h={20} />
      <Terminal lines={B("dup", 0).slice(0, 9)} at={at(0.25)} perLine={at(0.03)} fontSize={28} width={1500} hot={/defined multiple times|reimported here/} bad={/^error/} />
    </Center>
  );
};

const L716 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={16}>
        <CodePanel snippet={K.L716} highlight={[3]} at={at(0.1)} fontSize={34} width={1050} />
        <CodePanel snippet={K.L716B} highlight={[12]} at={at(0.4)} fontSize={34} width={1050} />
      </Col>
      <Col gap={24}>
        <Box d={at(0.7)} size={32}>
          7-15：親の名前で区別
        </Box>
        <Box d={at(0.74)} size={32}>
          7-16：as で別名
        </Box>
        <Ok d={at(0.8)} ok size={32}>
          どちらでもいい
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 3. pub use ---------- */

const Ch3 = () => <ChapterCard no="3" title="pub use で外に出す" sub="再エクスポート" />;

const L717 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L717} highlight={[7]} at={at(0.3)} fontSize={30} width={1100} />
      <Col gap={24}>
        <Box d={at(0.04)} size={32}>
          use の名前は外から使えない
        </Box>
        <Arrow d={at(0.3)} down />
        <Box d={at(0.34)} hot size={36} style={mono0}>
          pub use
        </Box>
        <Sticker delay={at(0.7)} size={36}>
          再エクスポート
        </Sticker>
      </Col>
    </Center>
  );
};

const Reexport = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>前</Label>
      <Gap h={14} />
      <PathRow parts={["restaurant", "front_of_house", "hosting", "add_to_waitlist()"]} d={at(0.04)} step={0.03} size={32} hotLast={false} />
      <Gap h={14} />
      <Label d={at(0.3)}>front_of_house にも pub が要る</Label>
      <Gap h={50} />
      <Label d={at(0.6)}>今</Label>
      <Gap h={14} />
      <PathRow parts={["restaurant", "hosting", "add_to_waitlist()"]} d={at(0.62)} step={0.03} size={32} />
    </Center>
  );
};

const Domain = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Label d={at(0.02)}>店の人（中の作り）</Label>
          <Row gap={16}>
            <Box d={at(0.05)} size={32} style={mono0}>
              front_of_house
            </Box>
            <Box d={at(0.08)} size={32} style={mono0}>
              back_of_house
            </Box>
          </Row>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.2)}>客（外に見せる作り）</Label>
          <Box d={at(0.24)} hot size={32} style={mono0}>
            hosting
          </Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.6)} size={44}>
        pub use で、中と外の作りを別々に
      </Sticker>
    </Center>
  );
};

/* ---------- 4. 外のパッケージとまとめ書き ---------- */

const Ch4 = () => <ChapterCard no="4" title="外のパッケージと、まとめ書き" sub="rand・std・{ }・*" />;

const Rand = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <CodePanel snippet={K.CARGO} highlight={[9]} at={at(0.06)} fontSize={34} width={700} />
        <Arrow d={at(0.3)} />
        <Box d={at(0.32)} size={34} style={mono0}>
          crates.io
        </Box>
      </Row>
      <Gap h={30} />
      <CodePanel snippet={K.RANDU} highlight={[5]} at={at(0.65)} fontSize={34} width={1300} />
      <Gap h={14} />
      <CodePanel snippet={K.RANDC} at={at(0.7)} fontSize={34} width={1300} />
    </Center>
  );
};

const Std = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HASH} highlight={[217]} at={at(0.7)} fontSize={40} width={1100} />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok size={34}>
          Cargo.toml は変えない
        </Ok>
        <Ok d={at(0.35)} ok size={34}>
          use は要る
        </Ok>
        <Box d={at(0.7)} hot size={34}>
          std で始まる絶対パス
        </Box>
      </Row>
    </Center>
  );
};

const Nested = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.UNNEST} at={at(0.04)} fontSize={38} width={1000} />
      <Gap h={20} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <CodePanel snippet={K.L718} highlight={[4]} at={at(0.6)} fontSize={38} width={1000} />
    </Center>
  );
};

const Self_ = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L719} at={at(0.04)} fontSize={38} width={1000} />
      <Gap h={20} />
      <Arrow d={at(0.45)} down />
      <Gap h={20} />
      <CodePanel snippet={K.L720} highlight={[1]} at={at(0.5)} fontSize={38} width={1000} />
      <Gap h={20} />
      <Label d={at(0.6)}>self ＝ std::io そのもの</Label>
    </Center>
  );
};

const Glob = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.GLOB} highlight={[296]} at={at(0.06)} fontSize={44} width={1000} />
      <Gap h={40} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={36}>
          公開のものを全部
        </Ok>
        <Ok d={at(0.6)} ok={false} size={36}>
          どの名前があるか見えにくい
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["use", "近道。効くのは書いたスコープだけ", 0.02],
    ["hosting::f()", "関数は親のモジュールまで", 0.2],
    ["HashMap", "型はフルパス", 0.32],
    ["as", "同じ名前に別名", 0.5],
    ["pub use", "外にも出す（再エクスポート）", 0.62],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 340, textAlign: "center", padding: "14px 24px" }}>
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
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        use で近道を作る
      </Box>
      <Gap h={40} />
      <Box d={at(0.4)} hot size={52}>
        そのスコープでは短い名前で呼べる
      </Box>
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
        The Rust Programming Language 第 7 章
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
        次回：モジュールを別のファイルに分ける
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l711: L711,
  link: Link,
  l712: L712,
  err712: Err712,
  scope: Scope,
  fix712: Fix712,
  ch2: Ch2,
  l713: L713,
  idiom: Idiom,
  l714: L714,
  l715: L715,
  dup: Dup,
  l716: L716,
  ch3: Ch3,
  l717: L717,
  reexport: Reexport,
  domain: Domain,
  ch4: Ch4,
  rand: Rand,
  std: Std,
  nested: Nested,
  self: Self_,
  glob: Glob,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
