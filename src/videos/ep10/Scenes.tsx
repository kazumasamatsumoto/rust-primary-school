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
const OUT = /^(hello|The length)/;
const L = (k: keyof typeof LOGS) => [...LOGS[k][0]];
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);

/* ---------- 図の部品 ---------- */

const Cell: React.FC<{
  k: string;
  v: string;
  w?: number;
  dim?: boolean;
  hot?: boolean;
}> = ({ k, v, w = 150, dim, hot }) => (
  <div
    style={{
      display: "flex",
      borderTop: `2px solid ${C.line}`,
      opacity: dim ? 0.35 : 1,
    }}
  >
    <div
      style={{
        width: w,
        padding: "8px 16px",
        fontFamily: mono,
        fontSize: 30,
        color: C.dim,
      }}
    >
      {k}
    </div>
    <div
      style={{
        minWidth: 90,
        padding: "8px 16px",
        fontFamily: mono,
        fontWeight: 800,
        fontSize: 30,
        color: hot ? C.gold : C.text,
        borderLeft: `2px solid ${C.line}`,
      }}
    >
      {v}
    </div>
  </div>
);
/** スタック側の箱（名前と、中のマス） */
const VarBox: React.FC<{
  name: string;
  d: number;
  cells: [string, string, boolean?][];
  color?: string;
}> = ({ name, d, cells, color = C.fn }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        background: C.panel,
        border: `3px solid ${color}`,
        borderRadius: 14,
        overflow: "hidden",
        transform: `scale(${pop(f, d)})`,
      }}
    >
      <div
        style={{
          padding: "8px 16px",
          fontFamily: mono,
          fontWeight: 800,
          fontSize: 34,
          color,
        }}
      >
        {name}
      </div>
      {cells.map(([k, v, hot]) => (
        <Cell key={k} k={k} v={v} hot={hot} />
      ))}
    </div>
  );
};
/** ヒープ側の中身（1 バイトずつ） */
const HeapBox: React.FC<{ text: string; d: number }> = ({ text, d }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        background: C.panel,
        border: `3px solid ${C.gold}`,
        borderRadius: 14,
        overflow: "hidden",
        transform: `scale(${pop(f, d)})`,
      }}
    >
      {[...text].map((ch, i) => (
        <Cell key={i} k={String(i)} v={ch} w={70} />
      ))}
    </div>
  );
};
const Label: React.FC<{ children: React.ReactNode; d: number }> = ({
  children,
  d,
}) => (
  <Title d={d} size={36} color={C.dim}>
    {children}
  </Title>
);
const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={mono0}>{children}</span>
);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.02)} size={56} style={mono0}>
          String
        </Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={56}>
          関数へ（持ち主が移る）
        </Box>
      </Row>
      <Gap h={70} />
      <Row gap={30}>
        <Title d={at(0.55)} size={56}>
          呼んだ側では
        </Title>
        <Box d={at(0.6)} size={56} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>もう使えない</span>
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
        <Box
          d={at(0.04)}
          size={48}
          style={{ textDecoration: "line-through", color: C.dim }}
        >
          戻り値で返してもらう
        </Box>
        <Title d={at(0.1)} size={56} color={C.dim}>
          は面倒
        </Title>
      </Row>
      <Gap h={70} />
      <Title d={at(0.45)} size={80}>
        <span style={{ color: C.fire }}>持ち主はそのまま</span>で
        <br />
        関数に使わせるには？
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
        第 4 章 References and Borrowing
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

/* ---------- 1. 参照と借用 ---------- */

const Ch1 = () => (
  <ChapterCard no="1" title="参照と借用" sub="calculate_length(&s1)" />
);

const Reference = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20}>
        <CodePanel
          snippet={K.REF_MAIN}
          highlight={[4]}
          at={at(0.1)}
          fontSize={32}
          width={1150}
        />
        <CodePanel
          snippet={K.REF_FN}
          highlight={[12]}
          at={at(0.55)}
          fontSize={32}
          width={1150}
        />
      </Col>
      <Col>
        <Box d={at(0.12)} hot size={38}>
          <Code>&amp;s1</Code> で渡す
        </Box>
        <Box d={at(0.3)} size={34}>
          <span style={{ color: C.fire }}>&amp;</span> ＝ 参照
        </Box>
        <Box d={at(0.6)} hot size={38}>
          <Code>&amp;String</Code> で受け取る
        </Box>
      </Col>
    </Center>
  );
};

const RefRun = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20}>
        <CodePanel
          snippet={K.REF_MAIN}
          highlight={[6]}
          at={at(0.06)}
          fontSize={32}
          width={1150}
        />
        <CodePanel snippet={K.REF_FN} fontSize={32} width={1150} />
      </Col>
      <Col>
        <Box d={at(0.08)} hot size={36}>
          あとでも <Code>s1</Code> が使える
        </Box>
        <Terminal
          lines={pick(L("reference_run"), [0, 4])}
          at={at(0.4)}
          perLine={at(0.03)}
          fontSize={30}
          width={600}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

const RefDiagram = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={36}>
        <Col gap={16} center>
          <Label d={at(0.02)}>&amp;String</Label>
          <VarBox
            name="s"
            d={at(0.04)}
            cells={[["ptr", "●→", true]]}
            color={C.fire}
          />
        </Col>
        <Arrow d={at(0.1)} />
        <Col gap={16} center>
          <Label d={at(0.12)}>String</Label>
          <VarBox
            name="s1"
            d={at(0.14)}
            cells={[
              ["ptr", "●→", true],
              ["len", "5"],
              ["capacity", "5"],
            ]}
          />
        </Col>
        <Arrow d={at(0.18)} />
        <Col gap={16} center>
          <Label d={at(0.2)}>ヒープ</Label>
          <HeapBox text="hello" d={at(0.22)} />
        </Col>
        <Col gap={24}>
          <Box d={at(0.3)} size={36}>
            参照 ＝ 住所
          </Box>
          <Box d={at(0.5)} size={36}>
            ポインタに似ている
          </Box>
          <Sticker delay={at(0.65)} rotate={-2} size={34}>
            有効な値を指すと保証
          </Sticker>
        </Col>
      </Row>
    </Center>
  );
};

const Annotated = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.ANNOTATED}
        steps={[
          { lines: [10], at: at(0.06) },
          { lines: [12, 13], at: at(0.3) },
        ]}
        fontSize={34}
        width={1700}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} size={40}>
          <Code>s</Code> はスコープを抜ける
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={40}>
          持ち主ではない
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={40}>
          <Code>String</Code> は drop されない
        </Box>
      </Row>
    </Center>
  );
};

const Borrowing = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Title d={at(0.02)} size={60}>
          参照を作る ＝
        </Title>
        <Box d={at(0.06)} hot size={60}>
          借用
        </Box>
        <Title d={at(0.1)} size={40} color={C.dim}>
          borrowing
        </Title>
      </Row>
      <Gap h={70} />
      <Row gap={30}>
        <Box d={at(0.4)} size={46}>
          借りる
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} size={46}>
          使う
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={46}>
          返す
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.72)} rotate={-2} size={44}>
        持ち主には、ならない
      </Sticker>
    </Center>
  );
};

/* ---------- 2. &mut ---------- */

const Ch2 = () => (
  <ChapterCard no="2" title="変えたいなら &mut" sub="change(&mut s);" />
);

const ChangeError = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.CHANGE}
        highlight={[8]}
        at={at(0.08)}
        fontSize={24}
        width={1100}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.45) && (
        <Terminal
          lines={pick(L("change_build"), [2, 3, 5, 6])}
          at={at(0.47)}
          perLine={at(0.03)}
          fontSize={24}
          width={1700}
          bad={/cannot be borrowed as mutable/}
        />
      )}
    </Center>
  );
};

const Immutable = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={44}>
          変数
        </Box>
        <Title d={at(0.04)} size={44}>
          も
        </Title>
        <Box d={at(0.06)} size={44}>
          参照
        </Box>
        <Title d={at(0.08)} size={44}>
          も
        </Title>
        <Box d={at(0.12)} hot size={44}>
          最初は変えられない
        </Box>
      </Row>
      <Gap h={60} />
      <Terminal
        lines={pick(L("change_build"), [8, 9, 10, 11])}
        at={at(0.45)}
        perLine={at(0.03)}
        fontSize={34}
        width={1300}
        hot={/help:|&mut/}
      />
    </Center>
  );
};

const MutRef = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MUT_REF}
        steps={[
          { lines: [2], at: at(0.04) },
          { lines: [4], at: at(0.16) },
          { lines: [7], at: at(0.3) },
        ]}
        fontSize={26}
        width={1000}
      />
      <Gap h={24} />
      <Row gap={30}>
        <Sticker delay={at(0.45)} rotate={-2} size={36}>
          可変参照
        </Sticker>
        <Terminal
          lines={pick(L("mut_ref_run"), [0, 2])}
          at={at(0.65)}
          perLine={at(0.03)}
          fontSize={26}
          width={1350}
        />
      </Row>
    </Center>
  );
};

/* ---------- 3. 借用のルール ---------- */

const Ch3 = () => (
  <ChapterCard no="3" title="借用のルール" sub="&mut は同時に 1 つ" />
);

const TwoMut = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.TWO_MUT}
        highlight={[5, 6]}
        at={at(0.06)}
        fontSize={28}
        width={1100}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.3) && (
        <Terminal
          lines={pick(L("two_mut_build"), [2, 5, 6, 7, 8])}
          at={at(0.32)}
          perLine={at(0.03)}
          fontSize={28}
          width={1600}
          bad={/second mutable borrow/}
        />
      )}
    </Center>
  );
};

const DataRace = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["1", "2 つ以上のポインタが、同時に同じデータに触る", 0.35],
    ["2", "少なくとも 1 つが書き込む", 0.55],
    ["3", "触る順番を調整するしくみがない", 0.72],
  ];
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={56}>
          データ競合
        </Box>
        <Title d={at(0.06)} size={40} color={C.dim}>
          data race
        </Title>
        <Sticker delay={at(0.12)} rotate={-2} size={36}>
          コンパイル時に防ぐ
        </Sticker>
      </Row>
      <Gap h={50} />
      <Col gap={24}>
        {rows.map(([n, t, d]) => (
          <Row key={n} gap={24}>
            <Box d={at(d)} size={36} style={mono0}>
              {n}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              {t}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const DataRaceUb = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={48}>
          データ競合
        </Box>
        <Arrow d={at(0.06)} />
        <Box d={at(0.1)} size={48} style={{ borderColor: C.red }}>
          何が起きるか<span style={{ color: C.red }}>決まっていない</span>
        </Box>
      </Row>
      <Gap h={50} />
      <Box d={at(0.55)} size={44}>
        実行中に追いかけるのが <span style={{ color: C.red }}>難しい</span>
      </Box>
      <Gap h={50} />
      <Sticker delay={at(0.8)} rotate={-2} size={44}>
        Rust は、そもそもコンパイルさせない
      </Sticker>
    </Center>
  );
};

const Separate = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.SEPARATE}
        steps={[
          { lines: [5, 6, 7], at: at(0.06) },
          { lines: [9], at: at(0.5) },
        ]}
        fontSize={32}
        width={1700}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} size={40}>
          <Code>{"{ }"}</Code> で <Code>r1</Code> のスコープを分ける
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>
          同時でなければ OK
        </Box>
      </Row>
    </Center>
  );
};

const Mixed = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.MIXED}
        highlight={[5, 6, 7]}
        at={at(0.06)}
        fontSize={26}
        width={1100}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.3) && (
        <Terminal
          lines={pick(L("mixed_build"), [2, 5, 6, 8, 9])}
          at={at(0.32)}
          perLine={at(0.03)}
          fontSize={28}
          width={1600}
          bad={/mutable borrow occurs/}
        />
      )}
    </Center>
  );
};

const ManyReaders = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        {[0.04, 0.08, 0.12].map((d) => (
          <Box key={d} d={at(d)} size={48} style={mono0}>
            &amp;s
          </Box>
        ))}
        <Arrow d={at(0.18)} />
        <Box d={at(0.22)} hot size={48}>
          何個でも OK
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.4)} size={48} style={mono0}>
          &amp;s
        </Box>
        <Title d={at(0.42)} size={48}>
          ＋
        </Title>
        <Box d={at(0.44)} size={48} style={mono0}>
          &amp;mut s
        </Box>
        <Arrow d={at(0.48)} />
        <Box d={at(0.5)} size={48} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>同時はだめ</span>
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.7)} rotate={-2} size={40}>
        読むだけなら、だれも邪魔しない
      </Sticker>
    </Center>
  );
};

const ScopeEnds = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.SCOPE_ENDS}
        steps={[
          { lines: [5, 6, 7], at: at(0.06) },
          { lines: [10, 11], at: at(0.55) },
        ]}
        fontSize={30}
        width={1150}
      />
      <Col>
        <Box d={at(0.2)} size={34}>
          <Code>r1</Code>・<Code>r2</Code> は <Code>println!</Code> まで
        </Box>
        <Box d={at(0.55)} hot size={34}>
          そのあとなら <Code>r3</Code> を作れる
        </Box>
        <Terminal
          lines={pick(L("scope_ends_run"), [0, 4, 5])}
          at={at(0.7)}
          perLine={at(0.03)}
          fontSize={30}
          width={560}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

const Early = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={44} style={{ color: C.dim }}>
          もどかしい…
        </Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} hot size={44}>
          バグを、コンパイル時に
        </Box>
      </Row>
      <Gap h={50} />
      <Terminal
        lines={pick(L("mixed_build"), [2, 3])}
        at={at(0.6)}
        perLine={at(0.03)}
        fontSize={30}
        width={1500}
        hot={/-->/}
      />
      <Gap h={40} />
      <Sticker delay={at(0.75)} rotate={-2} size={40}>
        場所つきで教えてくれる
      </Sticker>
    </Center>
  );
};

/* ---------- 4. ダングリング参照 ---------- */

const Ch4 = () => (
  <ChapterCard no="4" title="ダングリング参照" sub="dangle() が &s を返す" />
);

const Dangle = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.DANGLE}
        highlight={[5, 8]}
        at={at(0.08)}
        fontSize={23}
        width={1100}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.4) && (
        <Terminal
          lines={pick(L("dangle_build"), [2, 3, 5, 6, 8])}
          at={at(0.42)}
          perLine={at(0.03)}
          fontSize={24}
          width={1750}
          bad={/no value for it to be borrowed from/}
        />
      )}
    </Center>
  );
};

const DangleWhy = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.DANGLE_NOTE}
        steps={[
          { lines: [8], at: at(0.04) },
          { lines: [11, 12], at: at(0.12) },
          { lines: [10], at: at(0.5) },
        ]}
        fontSize={32}
        width={1700}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={40}>
          <Code>s</Code> は drop
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={40} style={{ borderColor: C.red }}>
          参照は <span style={{ color: C.red }}>もう無い場所</span> を指す
        </Box>
      </Row>
    </Center>
  );
};

const Dangling = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <Row gap={36}>
        <VarBox
          name="&String"
          d={at(0.02)}
          cells={[["ptr", "●→", true]]}
          color={C.fire}
        />
        <Arrow d={at(0.06)} />
        <div
          style={{
            width: 360,
            height: 220,
            border: `4px dashed ${C.red}`,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: sans,
            fontWeight: 900,
            fontSize: 40,
            color: C.red,
            transform: `scale(${pop(f, at(0.1))})`,
          }}
        >
          片付け済み
        </div>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.2)} hot size={48}>
          ダングリング参照
        </Box>
        <Title d={at(0.24)} size={48}>
          ＝ 宙ぶらりんの参照
        </Title>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.6)} rotate={-2} size={40}>
        参照より先に値が消えるのを、許さない
      </Sticker>
    </Center>
  );
};

const NoDangle = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.NO_DANGLE}
          steps={[
            { lines: [6], at: at(0.04) },
            { lines: [9], at: at(0.4) },
          ]}
          fontSize={36}
          width={900}
        />
        <Col>
          <Box d={at(0.1)} size={38}>
            <Code>String</Code> そのものを返す
          </Box>
          <Box d={at(0.45)} hot size={38}>
            持ち主が外へ move
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      <Terminal
        lines={pick(L("no_dangle_run"), [0, 10, 11])}
        at={at(0.6)}
        perLine={at(0.03)}
        fontSize={28}
        width={1300}
      />
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Rules = () => {
  const at = useAt();
  const rules: [string, React.ReactNode, number][] = [
    [
      "1",
      <>
        可変の参照 1 つ{"　"}<span style={{ color: C.dim }}>か</span>
        {"　"}不変の参照いくつでも
      </>,
      0.1,
    ],
    ["2", <>参照は、常に有効</>, 0.6],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={64} color={C.fire}>
        参照のルール
      </Title>
      <Gap h={50} />
      <Col gap={36}>
        {rules.map(([n, t, d]) => (
          <Row key={n} gap={24}>
            <Box d={at(d)} hot size={44} style={mono0}>
              {n}
            </Box>
            <Title d={at(d + 0.03)} size={52}>
              {t}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["&", "借りる", 0.02],
    ["drop", "しない", 0.12],
    ["&mut", "変えるなら", 0.3],
    ["可変は 1 つ", "同時に", 0.5],
    ["宙ぶらりん", "作れない", 0.72],
  ];
  return (
    <Center>
      <Row gap={44}>
        {parts.map(([c, k, d]) => (
          <Col key={c} gap={20} center>
            <Box
              d={at(d)}
              hot
              size={46}
              style={/^[a-z&]/.test(c) ? mono0 : undefined}
            >
              {c}
            </Box>
            <Title d={at(d + 0.04)} size={34}>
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
        <Box d={at(0.04)} hot size={60}>
          <Code>&amp;</Code> で参照を渡して、貸す
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          持ち主は変わらない
        </Box>
        <Box d={at(0.6)} size={44}>
          返してもらう手間もない
        </Box>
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
        次回：スライス
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  reference: Reference,
  refRun: RefRun,
  refDiagram: RefDiagram,
  annotated: Annotated,
  borrowing: Borrowing,
  ch2: Ch2,
  changeError: ChangeError,
  immutable: Immutable,
  mutRef: MutRef,
  ch3: Ch3,
  twoMut: TwoMut,
  dataRace: DataRace,
  dataRaceUb: DataRaceUb,
  separate: Separate,
  mixed: Mixed,
  manyReaders: ManyReaders,
  scopeEnds: ScopeEnds,
  early: Early,
  ch4: Ch4,
  dangle: Dangle,
  dangleWhy: DangleWhy,
  dangling: Dangling,
  noDangle: NoDangle,
  rules: Rules,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
