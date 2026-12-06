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

/** 図 15-3：b と c が a を持ち合う */
const Shared: React.FC<{ at: (r: number) => number }> = ({ at }) => (
  <div style={{ display: "grid", gridTemplateColumns: "70px auto 70px auto auto auto auto auto", alignItems: "center", columnGap: 22, rowGap: 18 }}>
    <Tag v="b" d={at(0.3)} />
    <Cell v="3" d={at(0.3)} />
    <Diag d={at(0.35)} ch="↘" />
    <div /><div /><div /><div /><div />
    <Tag v="a" d={at(0.02)} color={C.gold} />
    <div />
    <div />
    <Cell v="5" d={at(0.04)} hot />
    <Arrow d={at(0.07)} />
    <Cell v="10" d={at(0.1)} hot />
    <Arrow d={at(0.13)} />
    <Cell v="Nil" d={at(0.16)} />
    <Tag v="c" d={at(0.45)} />
    <Cell v="4" d={at(0.45)} />
    <Diag d={at(0.5)} ch="↗" />
    <div /><div /><div /><div /><div />
  </div>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={48}>値</Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={48}>持ち主は 1 人</Box>
      </Row>
      <Gap h={60} />
      <Title d={at(0.4)} size={64}>
        持ち主が <span style={{ color: C.gold }}>何人も</span> いてほしい
      </Title>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        1 つの値を
        <br />
        <span style={{ color: C.fire }}>何人もの持ち主</span>で
        <br />
        持ち合うには？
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
        第 15 章 Rc&lt;T&gt;, the Reference-Counted Smart Pointer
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

/* ---------- 1. 持ち主が何人も ---------- */

const Ch1 = () => <ChapterCard no="1" title="持ち主が何人も" sub="multiple owners" />;

const Graph = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={30} center>
          <Box d={at(0.04)} size={40}>辺 1</Box>
          <Box d={at(0.08)} size={40}>辺 2</Box>
          <Box d={at(0.12)} size={40}>辺 3</Box>
        </Col>
        <Col gap={30} center>
          <Diag d={at(0.16)} ch="↘" />
          <Arrow d={at(0.18)} />
          <Diag d={at(0.2)} ch="↗" />
        </Col>
        <Box d={at(0.22)} hot size={52}>点</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.35)}>点は、指している辺みんなのもの</Label>
      <Gap h={20} />
      <Ok d={at(0.65)} ok={false} size={42}>指す辺が残るうちは、片づけられない</Ok>
    </Center>
  );
};

const RcIntro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={96}>
        <span style={{ ...mono0, color: C.fire }}>Rc&lt;T&gt;</span>
      </Title>
      <Gap h={20} />
      <Title d={at(0.12)} size={48}>
        <span style={mono0}>R</span>eference <span style={mono0}>c</span>ounting ＝ 参照を数える
      </Title>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.6)} size={44}>参照の数が 0</Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={44}>片づけていい</Box>
      </Row>
    </Center>
  );
};

const Tv = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={64}>居間のテレビ</Title>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.15)} size={40}>最初の人がつける</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} size={40}>あとから来た人も見る</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40}>最後の人が消す</Box>
      </Row>
    </Center>
  );
};

const When = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>使うのは</Label>
      <Gap h={20} />
      <Title d={at(0.05)} size={56}>
        どこが <span style={{ color: C.fire }}>最後に</span> 使い終わるか
        <br />
        コンパイル時に分からないとき
      </Title>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.6)} size={40}>分かるなら</Box>
        <Arrow d={at(0.63)} />
        <Box d={at(0.66)} hot size={40}>そこを持ち主にすればいい</Box>
      </Row>
    </Center>
  );
};

const Single = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok size={46}>スレッドが 1 つのときだけ</Ok>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={40}>何本ものスレッドでの数え方</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>第 16 章</Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. Box では持ち合えない ---------- */

const Ch2 = () => <ChapterCard no="2" title="Box では持ち合えない" sub="E0382" />;

const Figure = () => {
  const at = useAt();
  return (
    <Center>
      <Shared at={at} />
      <Gap h={60} />
      <Title d={at(0.7)} size={52}>
        <span style={{ ...mono0, color: C.gold }}>a</span> を <span style={{ color: C.fire }}>2 人で持ち合う</span>
      </Title>
    </Center>
  );
};

const L1517 = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1517} steps={[{ lines: [2], at: at(0.02) }, { lines: [10], at: at(0.35) }, { lines: [11], at: at(0.65) }]} fontSize={36} width={1300} />
    </Center>
  );
};

const Moved = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Terminal title="手元の出力（Listing 15-17・一部）" lines={pick("moved", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 32, 34])} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1700} bad={/^error|after move/} />
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} size={44}>
        <Code>Cons</Code> は中身を所有する
      </Box>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={44} style={mono0}>a</Box>
        <Arrow d={at(0.35)} />
        <Box d={at(0.4)} size={44}><Code>b</Code> へムーブ</Box>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.7)} ok={false} size={44}><Code>c</Code> には、もう使えない</Ok>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={42}>中身を参照にする</Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={42}>ライフタイム引数が要る</Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.35)} size={48}>
        要素がリスト全体と <span style={{ color: C.gold }}>同じだけ生きる</span> と決めることになる
      </Title>
      <Gap h={40} />
      <Ok d={at(0.75)} ok={false} size={42}>いつもそうとは限らない</Ok>
    </Center>
  );
};

/* ---------- 3. Rc<T> で持ち合う ---------- */

const Ch3 = () => <ChapterCard no="3" title="Rc<T> で持ち合う" sub="Rc::clone" />;

const L1518A = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1518} steps={[{ lines: [2], at: at(0.02) }, { lines: [7], at: at(0.4) }]} fontSize={32} width={1500} maxLines={13} />
    </Center>
  );
};

const L1518B = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <CodePanel snippet={K.L1518} steps={[{ lines: [10], at: at(0.02) }, { lines: [11, 12], at: at(0.3) }]} fontSize={32} width={1500} maxLines={13} />
    </Center>
  );
};

const SharedRun = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-18・一部）" lines={pick("shared", [0, 1, 2, 9, 14, 29, 30])} at={at(0.04)} perLine={at(0.04)} fontSize={32} width={1500} hot={/Finished/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok size={40}>b と c が、同じ a を持ち合えた</Ok>
    </Center>
  );
};

const Cheap = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={20} center>
          <Label d={at(0.02)}>こうも書ける</Label>
          <Box d={at(0.05)} size={48} style={mono0}>a.clone()</Box>
        </Col>
        <Col gap={20} center>
          <Label d={at(0.25)}>決まりの書き方</Label>
          <Box d={at(0.28)} hot size={48} style={mono0}>Rc::clone(&amp;a)</Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Title d={at(0.6)} size={52}>
        中身は写さず <span style={{ color: C.fire }}>数を 1 増やすだけ</span>
      </Title>
    </Center>
  );
};

const Deep = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={42}>ふつうの clone</Box>
        <Label d={at(0.06)}>＝ 深いコピー（遅いことがある）</Label>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.25)} hot size={42} style={mono0}>Rc::clone</Box>
        <Label d={at(0.29)}>＝ 数を増やすだけ（速い）</Label>
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={48}>
        遅い所を探すとき <span style={mono0}>Rc::clone</span> は<span style={{ color: C.fire }}>見なくていい</span>
      </Title>
    </Center>
  );
};

/* ---------- 4. 数が増えて、減る ---------- */

const Ch4 = () => <ChapterCard no="4" title="数が増えて、減る" sub="Rc::strong_count" />;

const L1519 = () => {
  const at = useAt();
  return (
    <Center pb={220}>
      <CodePanel snippet={K.L1519} steps={[{ lines: [14, 16], at: at(0.02) }, { lines: [17, 18, 19, 20], at: at(0.5) }]} fontSize={32} width={1500} maxLines={13} />
    </Center>
  );
};

const Strong = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Box d={at(0.02)} hot size={48} style={mono0}>strong_count</Box>
        <Box d={at(0.3)} size={48} style={mono0}>weak_count</Box>
      </Row>
      <Gap h={50} />
      <Label d={at(0.35)}>count ではない ＝ もう 1 つ、weak の数があるから</Label>
      <Gap h={30} />
      <Label d={at(0.7)}>weak は、この章のあとの節で</Label>
    </Center>
  );
};

const Count = () => {
  const at = useAt();
  return (
    <Center pb={230}>
      <Terminal title="手元の出力（Listing 15-19・一部）" lines={pick("count", [0, 1, 29, 30, 31, 32, 33, 34])} at={at(0.04)} perLine={at(0.06)} fontSize={36} width={1500} hot={/^count/} />
    </Center>
  );
};

const UpDown = () => {
  const at = useAt();
  const steps: [string, string, number, boolean][] = [
    ["a を作る", "1", 0.02, false],
    ["b で clone", "2", 0.12, false],
    ["c で clone", "3", 0.22, false],
    ["c がスコープを出る", "2", 0.4, true],
  ];
  return (
    <Center>
      <Row gap={20}>
        {steps.map(([k, v, d, hot], i) => (
          <Row key={k} gap={20}>
            {i > 0 && <Arrow d={at(d)} />}
            <Col gap={14} center>
              <Box d={at(d)} hot={hot} size={64} style={{ ...mono0, padding: "14px 40px" }}>{v}</Box>
              <Label d={at(d + 0.02)}>{k}</Label>
            </Col>
          </Row>
        ))}
      </Row>
      <Gap h={60} />
      <Title d={at(0.7)} size={48}>
        減らす関数は <span style={{ color: C.fire }}>呼んでいない</span>
      </Title>
    </Center>
  );
};

const Zero = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={46}>
        <Code>Drop</Code> の実装が、自動で数を減らす
      </Box>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={42}>main の終わり：b と a が出る</Box>
        <Arrow d={at(0.42)} />
        <Box d={at(0.46)} size={56} style={{ ...mono0, padding: "12px 36px" }}>0</Box>
      </Row>
      <Gap h={50} />
      <Ok d={at(0.7)} ok size={44}>リストは、すっかり片づく</Ok>
    </Center>
  );
};

const ReadOnly = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.02)} ok size={44}>持ち合えるのは、読むだけ</Ok>
      <Gap h={30} />
      <Ok d={at(0.3)} ok={false} size={44}>可変参照が何個も ＝ 借用の規則を破る</Ok>
      <Gap h={60} />
      <Title d={at(0.65)} size={52}>
        変えたいときは <span style={{ ...mono0, color: C.fire }}>RefCell&lt;T&gt;</span> と組む
      </Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Rc::new", "包んで、持ち合えるようにする", 0.02],
    ["Rc::clone", "持ち主を増やす（数 +1）", 0.2],
    ["スコープを出る", "数 −1。0 で片づく", 0.4],
    ["読むだけ", "変えるなら RefCell<T> と", 0.65],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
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
      <Box d={at(0.06)} hot size={56}>
        <Code>Rc&lt;T&gt;</Code> で包み、<Code>Rc::clone</Code> で持ち主を増やす
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={44}>数が 0</Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={44}>片づく</Box>
      </Row>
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
        The Rust Programming Language 第 15 章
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
        次回：内側の可変性と RefCell&lt;T&gt;
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  graph: Graph,
  rcintro: RcIntro,
  tv: Tv,
  when: When,
  single: Single,
  ch2: Ch2,
  figure: Figure,
  l1517: L1517,
  moved: Moved,
  why: Why,
  refs: Refs,
  ch3: Ch3,
  l1518a: L1518A,
  l1518b: L1518B,
  shared: SharedRun,
  cheap: Cheap,
  deep: Deep,
  ch4: Ch4,
  l1519: L1519,
  strong: Strong,
  count: Count,
  updown: UpDown,
  zero: Zero,
  readonly: ReadOnly,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
