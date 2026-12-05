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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Box d={at(0.03)} size={44} style={mono0}>
            NewsArticle
          </Box>
          <Label d={at(0.06)}>ニュース記事</Label>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.15)} size={44} style={mono0}>
            SocialPost
          </Box>
          <Label d={at(0.18)}>SNS の投稿</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.3)} ok={false} size={38}>
        型はまったく別
      </Ok>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={44}>
        どちらも「要約」がほしい
      </Box>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        違う型に、同じ「できること」を
        <br />
        <span style={{ color: C.fire }}>約束させるには？</span>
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
        第 10 章 Defining Shared Behavior with Traits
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

/* ---------- 1. トレイトを決める ---------- */

const Ch1 = () => <ChapterCard no="1" title="トレイトを決める" sub="trait Summary" />;

const L1012 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L1012} steps={[{ lines: [1], at: at(0.05) }, { lines: [2], at: at(0.4) }]} fontSize={60} width={1300} />
      <Gap h={50} />
      <Row gap={30}>
        <Col gap={14} center>
          <Box d={at(0.05)} hot size={36} style={mono0}>
            trait Summary
          </Box>
          <Label d={at(0.08)}>トレイトの名前</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.4)} size={36} style={mono0}>
            fn summarize(&amp;self) -&gt; String
          </Box>
          <Label d={at(0.43)}>メソッドの形だけ</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.7)} size={36} style={mono0}>
            ;
          </Box>
          <Label d={at(0.73)}>本体は書かない</Label>
        </Col>
      </Row>
    </Center>
  );
};

const PromiseS = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.03)} title="trait Summary">
        <Title d={at(0.06)} size={44}>
          「<Code>summarize</Code> が呼べます」という約束
        </Title>
      </Frame>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.35)} size={34}>
          本体は、実装する型が書く
        </Box>
        <Box d={at(0.5)} size={34}>
          形が違えば、コンパイラが止める
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Label d={at(0.7)}>他の言語の</Label>
        <Box d={at(0.72)} hot size={34}>
          インターフェース
        </Box>
        <Label d={at(0.74)}>に近い（違うところもある）</Label>
      </Row>
    </Center>
  );
};

/* ---------- 2. 型に実装する ---------- */

const Ch2 = () => <ChapterCard no="2" title="型に実装する" sub="impl Summary for 型" />;

const News = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.03)}>impl・トレイト名・for・型の名前</Label>
      <Gap h={16} />
      <Col gap={16}>
        <CodePanel snippet={K.NEWS} steps={[{ lines: [13], at: at(0.05) }, { lines: [14, 15, 16], at: at(0.35) }]} fontSize={21} width={1300} />
        <CodePanel snippet={K.SOCIAL} steps={[{ lines: [26], at: at(0.6) }, { lines: [28], at: at(0.75) }]} fontSize={21} width={1300} />
      </Col>
    </Center>
  );
};

const N01 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N01} steps={[{ lines: [1], at: at(0.05) }, { lines: [13], at: at(0.35) }]} fontSize={26} width={1000} maxLines={14} />
      <Col gap={26}>
        <Box d={at(0.05)} hot size={30} style={mono0}>
          use aggregator::{"{SocialPost, Summary}"}
        </Box>
        <Label d={at(0.08)}>型とトレイトの両方</Label>
        <Box d={at(0.35)} size={30} style={mono0}>
          post.summarize()
        </Box>
        <Label d={at(0.38)}>ふつうのメソッドと同じ</Label>
        <Terminal lines={wrap(outB("n01", 0), 40)} at={at(0.55)} perLine={at(0.04)} fontSize={22} width={700} hot={/^1 new|^  /} />
      </Col>
    </Center>
  );
};

const Orphan = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.03)} size={44}>
        トレイトか型の、少なくとも片方は<span style={{ color: C.gold }}>自分のクレート</span>のもの
      </Title>
      <Gap h={50} />
      <Col gap={24}>
        <Ok d={at(0.3)} ok size={34}>
          <Code>impl Display for SocialPost</Code>　型が自分の
        </Ok>
        <Ok d={at(0.45)} ok size={34}>
          <Code>impl Summary for Vec&lt;T&gt;</Code>　トレイトが自分の
        </Ok>
        <Ok d={at(0.7)} ok={false} size={34}>
          <Code>impl Display for Vec&lt;T&gt;</Code>　どちらも標準ライブラリ
        </Ok>
      </Col>
    </Center>
  );
};

const OrphanRun = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>lib.rs に impl Display for Vec&lt;T&gt; を手で足して cargo build</Label>
      <Gap h={20} />
      <Terminal lines={B("orphan", 0).slice(0, 9)} at={at(0.04)} perLine={at(0.035)} fontSize={22} width={1700} bad={/^error/} hot={/not defined in the current crate$/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={36}>
          孤児のルール（orphan rule）
        </Box>
        <Arrow d={at(0.6)} />
        <Label d={at(0.62)}>2 つのクレートが同じ実装をしても、迷わない</Label>
      </Row>
    </Center>
  );
};

/* ---------- 3. デフォルト実装 ---------- */

const Ch3 = () => <ChapterCard no="3" title="デフォルト実装" sub="トレイトの側に本体を書く" />;

const L1014 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30}>
        <CodePanel snippet={K.L1014} steps={[{ lines: [3, 4, 5], at: at(0.1) }]} fontSize={34} width={900} />
        <CodePanel snippet={K.EMPTY} steps={[{ lines: [16], at: at(0.65) }]} fontSize={34} width={900} />
      </Col>
      <Col gap={26}>
        <Box d={at(0.1)} hot size={34}>
          デフォルト実装
        </Box>
        <Label d={at(0.13)}>セミコロンの代わりに本体</Label>
        <Box d={at(0.65)} size={32} style={mono0}>
          {"{}"}
        </Box>
        <Label d={at(0.68)}>中が空の impl だけで使える</Label>
      </Col>
    </Center>
  );
};

const N02 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N02} steps={[{ lines: [15], at: at(0.05) }]} fontSize={20} width={1100} maxLines={11} />
      <Col gap={26}>
        <Terminal lines={wrap(outB("n02", 0), 40)} at={at(0.1)} perLine={at(0.04)} fontSize={22} width={620} hot={/^New article|^  \(/} />
        <Box d={at(0.45)} size={30}>
          SocialPost の impl はそのまま
        </Box>
        <Box d={at(0.65)} hot size={30}>
          書けば、デフォルトを上書き
        </Box>
      </Col>
    </Center>
  );
};

const N03 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={24}>
        <CodePanel snippet={K.N03LIB} steps={[{ lines: [5, 6, 7], at: at(0.05) }, { lines: [3], at: at(0.25) }]} fontSize={28} width={1050} />
        <CodePanel snippet={K.N03IMPL} steps={[{ lines: [20, 21, 22], at: at(0.35) }]} fontSize={28} width={1050} />
      </Col>
      <Col gap={26}>
        <Box d={at(0.05)} size={30} style={mono0}>
          summarize
        </Box>
        <Label d={at(0.08)}>デフォルトが、↓を呼ぶ</Label>
        <Box d={at(0.25)} hot size={30} style={mono0}>
          summarize_author
        </Box>
        <Label d={at(0.28)}>型はこれだけ書く</Label>
        <Terminal lines={wrap(outB("n03", 0), 34)} at={at(0.55)} perLine={at(0.04)} fontSize={22} width={600} hot={/^1 new|^  /} />
      </Col>
    </Center>
  );
};

/* ---------- 4. 引数と戻り値に使う ---------- */

const Ch4 = () => <ChapterCard no="4" title="引数と戻り値に使う" sub="impl Summary と T: Summary" />;

const Notify = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.NOTIFY} steps={[{ lines: [32], at: at(0.05) }, { lines: [33], at: at(0.65) }]} fontSize={44} width={1500} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          &amp;impl Summary
        </Box>
        <Label d={at(0.13)}>Summary を実装した型なら何でも</Label>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Ok d={at(0.4)} ok size={32}>
          NewsArticle
        </Ok>
        <Ok d={at(0.45)} ok size={32}>
          SocialPost
        </Ok>
      </Row>
    </Center>
  );
};

const NotifyRun = () => {
  const at = useAt();
  const bad = B("notify", 1);
  return (
    <Center>
      <Label d={at(0.02)}>手元で main.rs を足した（投稿を渡す → String を渡す）</Label>
      <Gap h={12} />
      <Terminal lines={outB("notify", 0)} at={at(0.04)} perLine={at(0.03)} fontSize={22} width={1700} hot={/^Breaking/} />
      <Gap h={12} />
      <Terminal lines={[bad[0], ...from(bad, /^error\[/, 5)]} at={at(0.35)} perLine={at(0.03)} fontSize={22} width={1700} bad={/^error/} hot={/not implemented for/} />
      <Gap h={20} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok size={30}>
          <Code>notify(&amp;post)</Code>
        </Ok>
        <Ok d={at(0.6)} ok={false} size={30}>
          <Code>String</Code> は Summary を実装していない
        </Ok>
      </Row>
    </Center>
  );
};

const Bound = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={10} center>
        <CodePanel snippet={K.NOTIFY} highlight={[32]} at={at(0.05)} fontSize={26} width={1050} />
        <Arrow d={at(0.3)} down />
        <CodePanel snippet={K.BOUND} highlight={[232]} at={at(0.35)} fontSize={26} width={1050} />
      </Col>
      <Col gap={20}>
        <Box d={at(0.05)} size={32} style={mono0}>
          impl Summary
        </Box>
        <Label d={at(0.08)}>短い書き方</Label>
        <Box d={at(0.5)} hot size={32} style={mono0}>
          T: Summary
        </Box>
        <Label d={at(0.53)}>トレイト境界（長い書き方）</Label>
      </Col>
    </Center>
  );
};

const Two = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.TWO1} highlight={[247]} at={at(0.2)} fontSize={34} width={1500} />
      <Gap h={16} />
      <Ok d={at(0.3)} ok size={32}>
        item1 と item2 は、別々の型でいい
      </Ok>
      <Gap h={50} />
      <CodePanel snippet={K.TWO2} highlight={[256]} at={at(0.6)} fontSize={34} width={1500} />
      <Gap h={16} />
      <Box d={at(0.7)} hot size={32}>
        item1 と item2 は、同じ型にそろう
      </Box>
    </Center>
  );
};

const Plus = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PLUS1} highlight={[275]} at={at(0.1)} fontSize={40} width={1400} />
      <Gap h={24} />
      <CodePanel snippet={K.PLUS2} highlight={[281]} at={at(0.35)} fontSize={40} width={1400} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          Summary + Display
        </Box>
        <Label d={at(0.5)}>summarize も、{"{}"} での表示もできる</Label>
      </Row>
    </Center>
  );
};

const Where = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.WHERE0} highlight={[297]} at={at(0.05)} fontSize={30} width={1600} />
      <Gap h={20} />
      <Arrow d={at(0.3)} down />
      <Gap h={20} />
      <Row gap={40}>
        <CodePanel snippet={K.WHERE} steps={[{ lines: [2], at: at(0.35) }, { lines: [3, 4, 5], at: at(0.6) }]} fontSize={34} width={900} />
        <Col gap={20}>
          <Box d={at(0.35)} size={32}>
            名前・引数・戻り値が近い
          </Box>
          <Box d={at(0.6)} hot size={32} style={mono0}>
            where
          </Box>
          <Label d={at(0.63)}>境界は後ろにまとめる</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Ret = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.RET} steps={[{ lines: [32], at: at(0.05) }, { lines: [33], at: at(0.4) }]} fontSize={28} width={1050} />
      <Col gap={26}>
        <Box d={at(0.05)} hot size={34} style={mono0}>
          -&gt; impl Summary
        </Box>
        <Label d={at(0.08)}>Summary を実装した、何かの型</Label>
        <Box d={at(0.4)} size={30}>
          中身は SocialPost
        </Box>
        <Box d={at(0.6)} size={30}>
          呼ぶ側は型の名前を知らなくていい
        </Box>
        <Label d={at(0.8)}>クロージャやイテレータで便利（第 13 章）</Label>
      </Col>
    </Center>
  );
};

const N06 = () => {
  const at = useAt();
  const log = B("n06", 0);
  const err = log.filter((l, i) => i === 0 || /^error\[|^ +--> |expected `NewsArticle`|have incompatible types$/.test(l));
  return (
    <Center row>
      <CodePanel snippet={K.N06} steps={[{ lines: [33, 34], at: at(0.1) }, { lines: [45, 46], at: at(0.3) }]} fontSize={22} width={820} maxLines={14} />
      <Col gap={24}>
        <Terminal lines={err} at={at(0.45)} perLine={at(0.04)} fontSize={20} width={940} bad={/^error/} hot={/expected `NewsArticle`/} />
        <Ok d={at(0.7)} ok={false} size={30}>
          返せる型は 1 つだけ
        </Ok>
        <Label d={at(0.75)}>2 つの型を返す書き方は第 18 章</Label>
      </Col>
    </Center>
  );
};

/* ---------- 5. 条件つきで実装 ---------- */

const Ch5 = () => <ChapterCard no="5" title="条件つきで実装" sub="impl<T: Display + PartialOrd>" />;

const L1015 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1015} steps={[{ lines: [8, 9, 10, 11, 12], at: at(0.05) }, { lines: [14], at: at(0.35) }]} fontSize={22} width={1000} maxLines={14} />
      <Col gap={26}>
        <Box d={at(0.05)} size={32} style={mono0}>
          impl&lt;T&gt;
        </Box>
        <Label d={at(0.08)}>new は、どんな T でも</Label>
        <Box d={at(0.35)} hot size={32} style={mono0}>
          T: Display + PartialOrd
        </Box>
        <Label d={at(0.38)}>cmp_display は</Label>
        <Label d={at(0.4)}>表示できて、比べられるときだけ</Label>
      </Col>
    </Center>
  );
};

const L1015Run = () => {
  const at = useAt();
  const bad = B("l1015", 1);
  const err = [bad[0], ...from(bad, /^error\[/, 2), ...from(bad, /^note: the following/, 3)];
  return (
    <Center>
      <Terminal lines={outB("l1015", 0)} at={at(0.04)} perLine={at(0.03)} fontSize={22} width={1700} hot={/^The largest/} title="Terminal（Listing 10-15 に、手で main を足した）" />
      <Gap h={16} />
      <Terminal lines={err} at={at(0.35)} perLine={at(0.03)} fontSize={22} width={1700} bad={/^error/} hot={/^\s+`Dot/} title="Terminal（何も実装していない struct Dot を足し、Pair::new(Dot, Dot) にした）" />
      <Gap h={24} />
      <Row gap={30}>
        <Ok d={at(0.2)} ok size={30}>
          <Code>Pair::new(3, 7)</Code> → y = 7
        </Ok>
        <Ok d={at(0.6)} ok={false} size={30}>
          <Code>Pair&lt;Dot&gt;</Code> → 境界を満たさない
        </Ok>
      </Row>
    </Center>
  );
};

const Blanket = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BLANKET} highlight={[374]} at={at(0.05)} fontSize={30} width={1000} />
      <Gap h={16} />
      <Row gap={24}>
        <Box d={at(0.2)} hot size={34}>
          ブランケット実装
        </Box>
        <Label d={at(0.23)}>境界を満たす型すべてに、まとめて実装</Label>
      </Row>
      <Gap h={16} />
      <Row gap={30}>
        <CodePanel snippet={K.TOSTR} highlight={[385]} at={at(0.6)} fontSize={32} width={640} />
        <Terminal lines={outB("tostring", 0)} at={at(0.65)} perLine={at(0.03)} fontSize={24} width={700} hot={/^3$/} title="Terminal（手元で表示した）" />
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["trait / impl … for", "決めて、型ごとに実装", 0.02],
    ["デフォルト実装", "上書きもできる", 0.3],
    ["T: Summary", "引数・戻り値・条件に、トレイト境界", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 520, textAlign: "center", padding: "12px 24px" }}>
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
    ["① トレイト", "できることを約束させる", 0.1],
    ["② impl と境界", "型ごとに実装し、境界で受け取る", 0.35],
    ["③ コンパイル", "守れない型は、動かす前に止まる", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ minWidth: 380, textAlign: "left", padding: "14px 24px" }}>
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
        The Rust Programming Language 第 10 章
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
        次回：ライフタイム（第 10 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l1012: L1012,
  promise: PromiseS,
  ch2: Ch2,
  news: News,
  n01: N01,
  orphan: Orphan,
  orphanrun: OrphanRun,
  ch3: Ch3,
  l1014: L1014,
  n02: N02,
  n03: N03,
  ch4: Ch4,
  notify: Notify,
  notifyrun: NotifyRun,
  bound: Bound,
  two: Two,
  plus: Plus,
  where: Where,
  ret: Ret,
  n06: N06,
  ch5: Ch5,
  l1015: L1015,
  l1015run: L1015Run,
  blanket: Blanket,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
