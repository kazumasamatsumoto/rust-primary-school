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

/** プログラムの出力を金色に */
const OUT = /^(hello|ahoy|s1 = |x = |The length|5$)/;
const L = (k: keyof typeof LOGS) => [...LOGS[k][0]];
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);

/* ---------- 図の部品 ---------- */

/** メモリの 1 マス（名前と値） */
const Cell: React.FC<{ k: string; v: string; w?: number; dim?: boolean; hot?: boolean }> = ({ k, v, w = 150, dim, hot }) => (
  <div style={{ display: "flex", borderTop: `2px solid ${C.line}`, opacity: dim ? 0.35 : 1 }}>
    <div style={{ width: w, padding: "8px 16px", fontFamily: mono, fontSize: 30, color: C.dim }}>{k}</div>
    <div style={{ minWidth: 90, padding: "8px 16px", fontFamily: mono, fontWeight: 800, fontSize: 30, color: hot ? C.gold : C.text, borderLeft: `2px solid ${C.line}` }}>{v}</div>
  </div>
);
/** スタック側の String（ポインタ・長さ・容量） */
const StrBox: React.FC<{ name: string; d: number; dim?: boolean; gone?: boolean }> = ({ name, d, dim, gone }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ background: C.panel, border: `3px solid ${dim ? C.line : C.fn}`, borderRadius: 14, overflow: "hidden", transform: `scale(${pop(f, d)})`, position: "relative" }}>
      <div style={{ padding: "8px 16px", fontFamily: mono, fontWeight: 800, fontSize: 34, color: dim ? C.dim : C.fn, textDecoration: gone ? "line-through" : undefined }}>{name}</div>
      <Cell k="ptr" v="●→" dim={dim} hot />
      <Cell k="len" v="5" dim={dim} />
      <Cell k="capacity" v="5" dim={dim} />
    </div>
  );
};
/** ヒープ側の中身（1 バイトずつ） */
const HeapBox: React.FC<{ text: string; d: number; dim?: boolean }> = ({ text, d, dim }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ background: C.panel, border: `3px solid ${dim ? C.line : C.gold}`, borderRadius: 14, overflow: "hidden", transform: `scale(${pop(f, d)})`, opacity: dim ? 0.35 : 1 }}>
      {[...text].map((ch, i) => (
        <Cell key={i} k={String(i)} v={ch} w={70} />
      ))}
    </div>
  );
};
const Label: React.FC<{ children: React.ReactNode; d: number }> = ({ children, d }) => (
  <Title d={d} size={36} color={C.dim}>
    {children}
  </Title>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={120} color={C.fire}>
        所有権
      </Title>
      <Gap h={60} />
      <Row gap={40}>
        <Box d={at(0.15)} size={50}>
          メモリを <span style={{ color: C.gold }}>借りる</span>
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={50}>
          使い終わったら <span style={{ color: C.gold }}>返す</span>
        </Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Title d={at(0.04)} size={72}>
          Rust には
        </Title>
        <Box d={at(0.1)} size={60} style={{ textDecoration: "line-through", color: C.dim }}>
          ガベージコレクタ
        </Box>
        <Title d={at(0.16)} size={72}>
          がない
        </Title>
      </Row>
      <Gap h={70} />
      <Title d={at(0.5)} size={80}>
        使い終わったメモリは
        <br />
        <span style={{ color: C.fire }}>だれが</span>・<span style={{ color: C.fire }}>いつ</span> 片付ける？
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
      <Sticker delay={at(0.2)} size={48}>
        第 4 章 What Is Ownership?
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

const Rules = () => {
  const at = useAt();
  const rules: [string, string, number][] = [
    ["1", "値には 持ち主 がいる", 0.15],
    ["2", "持ち主は 同時に 1 人", 0.35],
    ["3", "持ち主がスコープを抜けると、値は捨てられる", 0.55],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={64} color={C.fire}>
        所有権のルール
      </Title>
      <Gap h={50} />
      <Col gap={28}>
        {rules.map(([n, t, d]) => (
          <Row key={n} gap={24}>
            <Box d={at(d)} hot size={44} style={mono0}>
              {n}
            </Box>
            <Title d={at(d + 0.03)} size={48}>
              {t}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- 1. スタックとヒープ ---------- */

const Ch1 = () => <ChapterCard no="1" title="スタックとヒープ" sub="stack / heap" />;

const Stack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const plates = ["c", "b", "a"];
  return (
    <Center row>
      <Col gap={10} center>
        <Label d={at(0.02)}>スタック</Label>
        {plates.map((p, i) => (
          <div
            key={p}
            style={{
              width: 360,
              padding: "14px 0",
              textAlign: "center",
              fontFamily: mono,
              fontWeight: 800,
              fontSize: 40,
              color: i === 0 ? "#111" : C.text,
              background: i === 0 ? C.gold : C.panel,
              border: `3px solid ${i === 0 ? C.gold : C.line}`,
              borderRadius: 40,
              transform: `scale(${pop(f, at(0.05 + (2 - i) * 0.06))})`,
            }}
          >
            {p}
          </div>
        ))}
      </Col>
      <Col>
        <Box d={at(0.15)} hot size={38}>
          最後に積んだものを、最初に取る
        </Box>
        <Box d={at(0.3)} size={34} style={mono0}>
          last in, first out
        </Box>
        <Box d={at(0.6)} size={38}>
          大きさが <span style={{ color: C.gold }}>決まっている</span> データだけ
        </Box>
      </Col>
    </Center>
  );
};

const Heap = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={16} center>
          <Label d={at(0.02)}>大きさが分からない・変わる</Label>
          <Box d={at(0.05)} size={44}>データ</Box>
        </Col>
        <Arrow d={at(0.15)} />
        <Col gap={16} center>
          <Label d={at(0.2)}>ヒープ</Label>
          <Box d={at(0.25)} hot size={44}>空いた場所を探す</Box>
        </Col>
        <Arrow d={at(0.55)} />
        <Col gap={16} center>
          <Label d={at(0.6)}>住所</Label>
          <Box d={at(0.65)} size={44} style={{ ...mono0, color: C.fn }}>ポインタ</Box>
        </Col>
      </Row>
      <Gap h={90} />
      <Sticker delay={at(0.75)} rotate={-2} size={40}>
        ポインタは大きさが決まっているので、スタックに置ける
      </Sticker>
    </Center>
  );
};

const HeapCost = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Label d={at(0.02)}>スタックに積む</Label>
          <Box d={at(0.05)} size={46}>速い</Box>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.1)}>ヒープに確保</Label>
          <Box d={at(0.14)} size={46} style={{ borderColor: C.red }}>
            場所探しの <span style={{ color: C.red }}>手間</span>
          </Box>
        </Col>
      </Row>
      <Gap h={70} />
      <Row gap={24}>
        <Title d={at(0.5)} size={56}>
          所有権の役目 ＝
        </Title>
        <Box d={at(0.56)} hot size={56}>
          ヒープの管理
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. スコープと drop ---------- */

const Ch2 = () => <ChapterCard no="2" title="スコープと drop" sub={'{ let s = String::from("hello"); }'} />;

const Scope = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.SCOPE}
        steps={[
          { lines: [3], at: at(0.1) },
          { lines: [4], at: at(0.4) },
          { lines: [7], at: at(0.7) },
        ]}
        fontSize={34}
        width={1600}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.05)} size={38}>
          スコープ ＝ 変数が使える範囲
        </Box>
        <Box d={at(0.4)} hot size={38}>
          宣言から
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.7)} hot size={38}>
          閉じかっこまで
        </Box>
      </Row>
    </Center>
  );
};

const StringFrom = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.MUTATE}
        steps={[
          { lines: [3], at: at(0.08) },
          { lines: [5], at: at(0.5) },
        ]}
        fontSize={34}
        width={1200}
      />
      <Col>
        <Box d={at(0.1)} hot size={36}>
          <span style={mono0}>String</span>：文字をヒープに置く
        </Box>
        <Box d={at(0.3)} size={36}>
          あとから伸ばせる
        </Box>
        <Terminal
          lines={pick(L("mutate_run"), [0, 4])}
          at={at(0.55)}
          perLine={at(0.03)}
          fontSize={30}
          width={560}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

const FreeProblem = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["忘れる", "むだ", 0.4],
    ["早すぎる", "壊れる", 0.55],
    ["2 回返す", "バグ", 0.7],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        手でメモリを返す言語では…
      </Title>
      <Gap h={50} />
      <Row gap={40}>
        {rows.map(([a, b, d]) => (
          <Col key={a} gap={16} center>
            <Box d={at(d)} size={44}>
              {a}
            </Box>
            <Title d={at(d + 0.04)} size={44} color={C.red}>
              → {b}
            </Title>
          </Col>
        ))}
      </Row>
    </Center>
  );
};

const Drop = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.STRING_SCOPE}
        steps={[
          { lines: [4], at: at(0.08) },
          { lines: [7], at: at(0.4) },
        ]}
        fontSize={34}
        width={1650}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.08)} size={38}>
          持ち主は <span style={mono0}>s</span>
        </Box>
        <Box d={at(0.4)} size={38}>
          閉じかっこで抜ける
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={42} style={mono0}>
          drop
        </Box>
        <Sticker delay={at(0.7)} rotate={-2} size={36}>
          自動でメモリを返す
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. move ---------- */

const Ch3 = () => <ChapterCard no="3" title="move" sub="let s2 = s1;" />;

const IntCopy = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.INT_COPY} highlight={[4]} at={at(0.08)} fontSize={56} width={700} />
      <Col gap={20} center>
        <Label d={at(0.4)}>スタック</Label>
        <Row gap={24}>
          <Box d={at(0.45)} size={48} style={mono0}>
            x = 5
          </Box>
          <Box d={at(0.5)} hot size={48} style={mono0}>
            y = 5
          </Box>
        </Row>
        <Sticker delay={at(0.6)} rotate={-2} size={36}>
          値がコピーされる
        </Sticker>
      </Col>
    </Center>
  );
};

/** s1 と s2 が同じヒープを指す図 */
const TwoPointers: React.FC<{ d1: number; d2: number; dh: number; s1dim?: boolean; s1gone?: boolean }> = ({ d1, d2, dh, s1dim, s1gone }) => {
  const at = useAt();
  return (
    <Row gap={50}>
      <Col gap={16} center>
        <Label d={at(d1)}>スタック</Label>
        <Row gap={20}>
          <StrBox name="s1" d={at(d1)} dim={s1dim} gone={s1gone} />
          {d2 >= 0 && <StrBox name="s2" d={at(d2)} />}
        </Row>
      </Col>
      <Arrow d={at(dh)} />
      <Col gap={16} center>
        <Label d={at(dh)}>ヒープ</Label>
        <HeapBox text="hello" d={at(dh)} />
      </Col>
    </Row>
  );
};

const StringMove = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30} center>
        <CodePanel snippet={K.STRING_MOVE} highlight={[4]} at={at(0.5)} fontSize={36} width={640} />
        <Sticker delay={at(0.75)} rotate={-2} size={34}>
          中身は写さない
        </Sticker>
      </Col>
      <TwoPointers d1={0.05} d2={0.55} dh={0.15} />
    </Center>
  );
};

const DoubleFree = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.05)} size={44} style={mono0}>
          s1
        </Box>
        <Box d={at(0.08)} size={44} style={mono0}>
          s2
        </Box>
        <Arrow d={at(0.12)} />
        <Box d={at(0.15)} hot size={44}>
          同じ "hello"
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} size={44}>
          drop × 2
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={44} style={{ borderColor: C.red }}>
          同じメモリを <span style={{ color: C.red }}>2 回返す</span>
        </Box>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.7)} rotate={-2} size={46} color={C.red}>
        二重解放（double free）
      </Sticker>
    </Center>
  );
};

const MoveError = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.AFTER_MOVE} highlight={[6]} at={at(0.06)} fontSize={34} width={1100} />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.35) && (
        <Terminal
          lines={pick(L("move_build"), [2, 5, 6, 7, 8, 10, 11])}
          at={at(0.37)}
          perLine={at(0.03)}
          fontSize={26}
          width={1700}
          bad={/value moved here|after move/}
        />
      )}
    </Center>
  );
};

const Moved = () => {
  const at = useAt();
  return (
    <Center>
      <TwoPointers d1={0.02} d2={0.04} dh={0.06} s1dim s1gone />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={40}>
          <span style={mono0}>s1</span> → <span style={mono0}>s2</span> へ持ち主が移る ＝ move
        </Box>
        <Box d={at(0.6)} size={40}>
          深いコピーは勝手に作らない
        </Box>
      </Row>
    </Center>
  );
};

const Replace = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.REPLACE}
        steps={[
          { lines: [3], at: at(0.06) },
          { lines: [4], at: at(0.2) },
        ]}
        fontSize={36}
        width={1050}
      />
      <Col>
        <Row gap={20}>
          <HeapBox text="hello" d={at(0.3)} dim />
          <HeapBox text="ahoy" d={at(0.22)} />
        </Row>
        <Box d={at(0.4)} hot size={34}>
          <span style={{ ...mono0, color: "#111" }}>hello</span> はすぐ drop
        </Box>
        <Terminal
          lines={pick(L("replace_run"), [0, 14])}
          at={at(0.6)}
          perLine={at(0.03)}
          fontSize={30}
          width={620}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

/* ---------- 4. clone と Copy ---------- */

const Ch4 = () => <ChapterCard no="4" title="clone と Copy" sub="s1.clone() / i32 は Copy" />;

const Clone = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CLONE} highlight={[4]} at={at(0.08)} fontSize={36} width={1050} />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          ヒープの中身まで写す
        </Box>
        <Terminal
          lines={pick(L("clone_run"), [0, 4])}
          at={at(0.35)}
          perLine={at(0.03)}
          fontSize={30}
          width={620}
          hot={OUT}
        />
        <Sticker delay={at(0.7)} rotate={-2} size={34}>
          重いかもしれない合図
        </Sticker>
      </Col>
    </Center>
  );
};

const Copy = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.COPY} highlight={[4, 6]} at={at(0.08)} fontSize={36} width={1000} />
      <Col>
        <Box d={at(0.1)} size={38}>
          <span style={mono0}>clone</span> なしで <span style={mono0}>x</span> も使える
        </Box>
        <Terminal
          lines={pick(L("copy_run"), [0, 4])}
          at={at(0.25)}
          perLine={at(0.03)}
          fontSize={30}
          width={620}
          hot={OUT}
        />
        <Box d={at(0.6)} hot size={38}>
          スタックだけ → 写すのが安い
        </Box>
      </Col>
    </Center>
  );
};

const CopyTypes = () => {
  const at = useAt();
  const types: [string, number][] = [
    ["u32 などの整数", 0.45],
    ["bool", 0.52],
    ["f64 などの浮動小数点数", 0.59],
    ["char", 0.66],
    ["(i32, i32)", 0.73],
  ];
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} hot size={60} style={mono0}>
          Copy
        </Box>
        <Title d={at(0.08)} size={52}>
          の印が付いた型
        </Title>
      </Row>
      <Gap h={50} />
      <Row gap={20}>
        {types.map(([t, d]) => (
          <Box key={t} d={at(d)} size={34} style={/^[a-z(]/.test(t) && !t.includes("など") ? mono0 : undefined}>
            {t}
          </Box>
        ))}
      </Row>
      <Gap h={40} />
      <Box d={at(0.8)} size={34} style={{ color: C.dim }}>
        <span style={mono0}>(i32, String)</span> は Copy ではない
      </Box>
    </Center>
  );
};

/* ---------- 5. 関数と所有権 ---------- */

const Ch5 = () => <ChapterCard no="5" title="関数と所有権" sub="takes_ownership(s);" />;

const FuncsMain = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.FUNCS_MAIN}
        steps={[
          { lines: [4, 5], at: at(0.3) },
          { lines: [9, 10, 11], at: at(0.65) },
        ]}
        fontSize={30}
        width={1700}
        maxLines={14}
      />
    </Center>
  );
};

const FuncsFns = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.FUNCS_FNS}
        steps={[
          { lines: [16], at: at(0.06) },
          { lines: [18, 19], at: at(0.3) },
        ]}
        fontSize={30}
        width={1700}
      />
      <Gap h={30} />
      <Terminal
        lines={pick(L("functions_run"), [0, 4, 5])}
        at={at(0.55)}
        perLine={at(0.04)}
        fontSize={30}
        width={700}
        hot={OUT}
      />
    </Center>
  );
};

const Returns = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.RETURNS}
        steps={[
          { lines: [2, 3], at: at(0.05) },
          { lines: [7, 8, 9], at: at(0.35) },
        ]}
        fontSize={26}
        width={1700}
      />
      <Gap h={16} />
      <Row gap={24}>
        <Box d={at(0.4)} size={38} style={mono0}>
          s2
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={38}>
          関数
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={38} style={mono0}>
          s3
        </Box>
      </Row>
    </Center>
  );
};

const Tuple = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.TUPLE}
        steps={[
          { lines: [4], at: at(0.05) },
          { lines: [12], at: at(0.25) },
        ]}
        fontSize={32}
        width={1100}
        maxLines={13}
      />
      <Col>
        <Terminal
          lines={pick(L("tuple_run"), [0, 4])}
          at={at(0.3)}
          perLine={at(0.03)}
          fontSize={30}
          width={600}
          hot={OUT}
        />
        <Box d={at(0.55)} size={36} style={{ borderColor: C.red }}>
          毎回これは <span style={{ color: C.red }}>面倒</span>
        </Box>
        <Sticker delay={at(0.75)} rotate={-2} size={40}>
          そこで「参照」
        </Sticker>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["持ち主", "1 人だけ", 0.04],
    ["drop", "スコープを抜けると", 0.2],
    ["move", "代入・関数で移る", 0.4],
    ["clone", "中身まで写す", 0.6],
    ["Copy", "小さな値は写る", 0.72],
  ];
  return (
    <Center>
      <Row gap={50}>
        {parts.map(([c, k, d]) => (
          <Col key={c} gap={20} center>
            <Box d={at(d)} hot size={48} style={/^[a-zA-Z]/.test(c) ? mono0 : undefined}>
              {c}
            </Box>
            <Title d={at(d + 0.04)} size={32}>
              {k}
            </Title>
          </Col>
        ))}
      </Row>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Title d={at(0.02)} size={52}>
          だれが
        </Title>
        <Arrow d={at(0.04)} />
        <Box d={at(0.06)} hot size={52}>
          持ち主の変数
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Title d={at(0.2)} size={52}>
          いつ
        </Title>
        <Arrow d={at(0.22)} />
        <Box d={at(0.24)} hot size={52}>
          スコープを抜けたとき
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.6)} rotate={-2} size={44}>
        持ち主は 1 人 → 二重に片付けない
      </Sticker>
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
        The Rust Programming Language 第 4 章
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
        次回：参照と借用
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  rules: Rules,
  ch1: Ch1,
  stack: Stack,
  heap: Heap,
  heapCost: HeapCost,
  ch2: Ch2,
  scope: Scope,
  stringFrom: StringFrom,
  freeProblem: FreeProblem,
  drop: Drop,
  ch3: Ch3,
  intCopy: IntCopy,
  stringMove: StringMove,
  doubleFree: DoubleFree,
  moveError: MoveError,
  moved: Moved,
  replace: Replace,
  ch4: Ch4,
  clone: Clone,
  copy: Copy,
  copyTypes: CopyTypes,
  ch5: Ch5,
  funcsMain: FuncsMain,
  funcsFns: FuncsFns,
  returns: Returns,
  tuple: Tuple,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
