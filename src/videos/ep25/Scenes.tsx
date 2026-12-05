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


/** 隣り合わせに並んだ値（ベクタの中身を表す） */
const Cells: React.FC<{ values: (string | number)[]; d: number; step?: number; size?: number; hot?: number[]; color?: string; dim?: boolean; index?: boolean }> = ({ values, d, step = 0.04, size = 44, hot = [], color = C.line, dim, index }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", opacity: dim ? 0.45 : 1 }}>
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            ...mono0,
            fontSize: size,
            minWidth: size * 2.2,
            textAlign: "center",
            padding: "16px 10px",
            color: hot.includes(i) ? "#111" : C.text,
            background: hot.includes(i) ? C.gold : C.panel,
            border: `3px solid ${color}`,
            marginLeft: i ? -3 : 0,
            transform: `scale(${pop(f, d + i * step)})`,
            position: "relative",
          }}
        >
          {v}
          {index && (
            <div style={{ position: "absolute", left: 0, right: 0, top: "100%", marginTop: 14, fontSize: size * 0.8, color: hot.includes(i) ? C.gold : C.dim, background: "transparent" }}>
              {i}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/** 「$ cargo run」と、Running から下（プログラムの出力） */
const run = (k: keyof typeof LOGS) => {
  const l = L(k);
  const i = l.findIndex((x) => /Running/.test(x));
  return [l[0], ...l.slice(i)];
};

/** キーと値の組（ハッシュマップの中身を表す） */
const Pair: React.FC<{ k: string; v: string; d: number; hot?: boolean; size?: number; dim?: boolean }> = ({ k, v, d, hot, size = 40, dim }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(f, d)})`, opacity: dim ? 0.45 : 1 }}>
      <div style={{ ...mono0, fontSize: size, color: C.gold, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 16, padding: "12px 26px", minWidth: size * 5, textAlign: "center" }}>{k}</div>
      <div style={{ fontSize: size, color: C.fire }}>→</div>
      <div style={{ ...mono0, fontSize: size, color: hot ? "#111" : C.text, background: hot ? C.gold : C.panel, border: `3px solid ${hot ? C.gold : C.line}`, borderRadius: 16, padding: "12px 26px", minWidth: size * 2.4, textAlign: "center" }}>{v}</div>
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30} center>
        <Label d={at(0.15)}>ベクタ：番号で引く</Label>
        <Cells values={[10, 50]} d={at(0.18)} size={44} index />
      </Col>
      <Gap h={0} />
      <Col gap={30} center>
        <Box d={at(0.4)} hot size={44} style={mono0}>
          HashMap
        </Box>
        <Label d={at(0.45)}>名前で引く</Label>
        <Pair k='"Blue"' v="10" d={at(0.5)} />
        <Pair k='"Yellow"' v="50" d={at(0.55)} />
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        ハッシュマップに、<span style={{ color: C.fire }}>もうあるキー</span>で
        <br />
        もう一度入れると、どうなる？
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
        第 8 章 Storing Keys with Associated Values in Hash Maps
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

/* ---------- 1. 作る・取り出す ---------- */

const Ch1 = () => <ChapterCard no="1" title="作る・取り出す" sub="new・insert・get・for" />;

const What = () => {
  const at = useAt();
  const names = ["hash", "map", "object", "hash table", "dictionary", "associative array"];
  return (
    <Center>
      <Box d={at(0.02)} hot size={64} style={mono0}>
        {"HashMap<K, V>"}
      </Box>
      <Gap h={40} />
      <Row gap={30}>
        <Label d={at(0.12)}>キー K</Label>
        <Pair k='"Blue"' v="10" d={at(0.14)} />
        <Label d={at(0.16)}>値 V</Label>
      </Row>
      <Gap h={30} />
      <Label d={at(0.35)}>ハッシュ関数で、置き場所を決める</Label>
      <Gap h={40} />
      <Row gap={16}>
        {names.map((n, i) => (
          <Box key={n} d={at(0.6 + i * 0.03)} size={28} style={{ ...mono0, padding: "10px 20px" }}>
            {n}
          </Box>
        ))}
      </Row>
      <Gap h={16} />
      <Label d={at(0.75)}>ほかの言語での呼び名</Label>
    </Center>
  );
};

const L820 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L820} highlight={[5, 7, 8]} at={at(0.1)} fontSize={36} width={1050} />
      <Col gap={24}>
        <Box d={at(0.15)} size={34}>
          <Code>HashMap::new()</Code> で空
        </Box>
        <Box d={at(0.3)} size={34}>
          <Code>insert(キー, 値)</Code>
        </Box>
        <Pair k='"Blue"' v="10" d={at(0.55)} size={36} />
        <Pair k='"Yellow"' v="50" d={at(0.65)} size={36} />
      </Col>
    </Center>
  );
};

const Use = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L820} highlight={[3]} at={at(0.05)} fontSize={28} width={1100} />
      <Gap h={28} />
      <Row gap={24}>
        <Box d={at(0.1)} size={32}>
          最初から使える組（prelude）に入っていない
        </Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} hot size={34} style={mono0}>
          use
        </Box>
      </Row>
      <Gap h={20} />
      <Row gap={24}>
        <Box d={at(0.6)} size={32}>
          キー：みな <Code>String</Code>
        </Box>
        <Box d={at(0.65)} size={32}>
          値：みな <Code>i32</Code>
        </Box>
        <Label d={at(0.7)}>中身はヒープに</Label>
      </Row>
    </Center>
  );
};

const L821 = () => {
  const at = useAt();
  const chain: [string, string, number][] = [
    [".get(&team_name)", "Option<&i32>", 0.15],
    [".copied()", "Option<i32>", 0.4],
    [".unwrap_or(0)", "i32（ないときは 0）", 0.6],
  ];
  return (
    <Center row>
      <CodePanel snippet={K.L821} highlight={[11]} at={at(0.1)} fontSize={30} width={1000} />
      <Col gap={22}>
        {chain.map(([m, t, d]) => (
          <Row key={m} gap={20}>
            <Box d={at(d)} size={30} style={{ ...mono0, padding: "12px 22px" }}>
              {m}
            </Box>
            <Arrow d={at(d + 0.03)} />
            <Box d={at(d + 0.05)} hot size={30} style={{ ...mono0, padding: "12px 22px" }}>
              {t}
            </Box>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Missing = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L821P} highlight={[10, 15]} at={at(0.1)} fontSize={28} width={1060} />
      <Col gap={24}>
        <Terminal lines={run("l821print")} at={at(0.2)} perLine={at(0.05)} fontSize={30} width={620} title="Terminal（手元で表示した）" hot={/^(Some|None|\d+)/} />
        <Pair k='"Blue"' v="10" d={at(0.4)} size={32} hot />
        <Pair k='"Red"' v="0" d={at(0.65)} size={32} />
      </Col>
    </Center>
  );
};

const Iterate = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.ITER} highlight={[10, 11]} at={at(0.1)} fontSize={30} width={1000} />
      <Col gap={24}>
        <Terminal lines={run("iterate")} at={at(0.25)} perLine={at(0.05)} fontSize={30} width={620} hot={/^\w+: \d+$/} />
        <Box d={at(0.6)} hot size={34}>
          順番は決まっていない
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 2. 所有権 ---------- */

const Ch2 = () => <ChapterCard no="2" title="所有権" sub="入れたら、持ち主はハッシュマップ" />;

const L822 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L822} highlight={[9]} at={at(0.1)} fontSize={32} width={1400} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={34}>
          <Code>i32</Code>（Copy）→ 写す
        </Box>
        <Box d={at(0.5)} hot size={34}>
          <Code>String</Code> → ムーブ
        </Box>
      </Row>
    </Center>
  );
};

const L822Moved = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L822M} highlight={[9]} at={at(0.04)} fontSize={24} width={1000} />
      <Gap h={12} />
      <Terminal lines={L("l822moved").slice(0, 12).filter((l) => !/Compiling|^\s*\|$/.test(l))} at={at(0.12)} perLine={at(0.025)} fontSize={22} width={1600} bad={/^error/} hot={/value moved here|borrowed here after move/} />
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={38}>
          参照を入れる
        </Box>
        <Arrow d={at(0.08)} />
        <Ok d={at(0.12)} ok size={38}>
          ムーブしない
        </Ok>
      </Row>
      <Gap h={50} />
      <Box d={at(0.35)} hot size={38}>
        指す先は、ハッシュマップより長く生きる
      </Box>
      <Gap h={40} />
      <Label d={at(0.7)}>くわしくは第 10 章（ライフタイム）</Label>
    </Center>
  );
};

/* ---------- 3. 値を変える ---------- */

const Ch3 = () => <ChapterCard no="3" title="値を変える" sub="上書き・そのまま・古い値をもとに" />;

const Three = () => {
  const at = useAt();
  const ways: [string, string, number][] = [
    ["上書き", "insert", 0.4],
    ["ないときだけ入れる", "entry + or_insert", 0.52],
    ["古い値をもとに", "*count += 1", 0.64],
  ];
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={40}>
          1 つのキーに、値は 1 つ
        </Box>
      </Row>
      <Gap h={50} />
      <Col gap={22}>
        {ways.map(([w, c, d]) => (
          <Row key={w} gap={24}>
            <Box d={at(d)} size={34} style={{ minWidth: 440, textAlign: "center", padding: "12px 24px" }}>
              {w}
            </Box>
            <Title d={at(d + 0.03)} size={38} color={C.fn}>
              <span style={mono0}>{c}</span>
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const L823 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L823} highlight={[7, 8]} at={at(0.1)} fontSize={32} width={1000} />
      <Col gap={24}>
        <Terminal lines={run("l823")} at={at(0.35)} perLine={at(0.05)} fontSize={30} width={620} hot={/^\{/} />
        <Pair k='"Blue"' v="25" d={at(0.55)} size={34} hot />
        <Label d={at(0.7)}>10 は上書きされた</Label>
      </Col>
    </Center>
  );
};

const L824 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L824} highlight={[8, 9]} at={at(0.1)} fontSize={30} width={1050} />
      <Col gap={24}>
        <Terminal lines={run("l824")} at={at(0.3)} perLine={at(0.05)} fontSize={28} width={640} hot={/^\{/} />
        <Pair k='"Yellow"' v="50" d={at(0.5)} size={32} hot />
        <Pair k='"Blue"' v="10" d={at(0.6)} size={32} />
        <Label d={at(0.7)}>Blue は 10 のまま</Label>
      </Col>
    </Center>
  );
};

const Entry = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={38} style={mono0}>
          entry(キー)
        </Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} hot size={38} style={mono0}>
          Entry
        </Box>
        <Label d={at(0.14)}>あるかないかを表す enum</Label>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.35)} size={38} style={mono0}>
          .or_insert(値)
        </Box>
        <Col gap={16}>
          <Ok d={at(0.4)} ok size={30}>
            ある → そのまま
          </Ok>
          <Ok d={at(0.45)} ok size={30}>
            ない → 値を入れる
          </Ok>
        </Col>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Label d={at(0.65)}>どちらでも返す</Label>
        <Box d={at(0.68)} hot size={40} style={mono0}>
          &mut V
        </Box>
        <Label d={at(0.72)}>値への可変参照</Label>
      </Row>
    </Center>
  );
};

const L825 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L825} highlight={[9, 10]} at={at(0.1)} fontSize={25} width={1050} />
      <Col gap={24}>
        <Box d={at(0.15)} size={30} style={mono0}>
          "hello world wonderful world"
        </Box>
        <Box d={at(0.3)} size={30}>
          <Code>split_whitespace</Code>：空白ごとに切る
        </Box>
        <Box d={at(0.6)} hot size={30}>
          初めての単語は <Code>0</Code> から
        </Box>
      </Col>
    </Center>
  );
};

const Deref = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L825} highlight={[10, 11]} at={at(0.05)} fontSize={25} width={1050} />
      <Col gap={26}>
        <Box d={at(0.08)} size={34}>
          <Code>count: &mut i32</Code>
        </Box>
        <Box d={at(0.3)} hot size={34}>
          <Code>*count</Code>：指す先の値
        </Box>
        <Label d={at(0.65)}>count はループの 1 回ごとに消える</Label>
        <Ok d={at(0.72)} ok size={30}>
          借用のルールどおり、安全
        </Ok>
      </Col>
    </Center>
  );
};

const Order = () => {
  const at = useAt();
  const lines = LOGS.l825.flatMap((b) => b.filter((l) => /^\$|^\{/.test(l)));
  return (
    <Center>
      <Terminal lines={lines} at={at(0.05)} perLine={at(0.03)} fontSize={28} width={1100} title="Terminal（手元で 5 回続けて cargo run。出力の行だけ）" hot={/^\{/} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.45)} hot size={34}>
          <Code>"world": 2</Code>
        </Box>
        <Label d={at(0.55)}>数は同じ。並ぶ順は回ごとに違う</Label>
      </Row>
    </Center>
  );
};

/* ---------- 4. ハッシュ関数 ---------- */

const Ch4 = () => <ChapterCard no="4" title="ハッシュ関数" sub="SipHash" />;

const SipHash = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={64} style={mono0}>
        SipHash
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.12)} ok={false} size={36}>
          一番速くはない
        </Ok>
        <Ok d={at(0.25)} ok size={36}>
          DoS 攻撃に強い
        </Ok>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Label d={at(0.55)}>遅ければ</Label>
        <Arrow d={at(0.58)} />
        <Box d={at(0.6)} size={34}>
          別のハッシャー（<Code>BuildHasher</Code>）
        </Box>
        <Box d={at(0.7)} size={34} style={mono0}>
          crates.io
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["use + new + insert", "作る・入れる", 0.02],
    ["get", "Option で返る（ないときは None）", 0.15],
    ["insert(String, …)", "ムーブ。持ち主はハッシュマップ", 0.3],
    ["insert（同じキー）", "上書き", 0.5],
    ["entry + or_insert", "ないときだけ入れる・&mut V を返す", 0.62],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 480, textAlign: "center", padding: "12px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={38}>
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
    ["insert", "古い値は上書き", 0.1],
    ["entry + or_insert", "あれば残す", 0.35],
    ["*count += 1", "古い値をもとに書き換える", 0.6],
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
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 460, textAlign: "center", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={42}>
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
        The Rust Programming Language 第 8 章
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
        次回：panic! で止まるエラー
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
  l820: L820,
  use: Use,
  l821: L821,
  missing: Missing,
  iterate: Iterate,
  ch2: Ch2,
  l822: L822,
  l822moved: L822Moved,
  refs: Refs,
  ch3: Ch3,
  three: Three,
  l823: L823,
  l824: L824,
  entry: Entry,
  l825: L825,
  deref: Deref,
  order: Order,
  ch4: Ch4,
  siphash: SipHash,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
