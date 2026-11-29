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
const OUT =
  /^(condition was|number |The |the value|\d!$|LIFTOFF|count = |remaining = |End count)/;
const L = (k: keyof typeof LOGS) => [...LOGS[k][0]];
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);
const kw: React.CSSProperties = { ...mono0, color: C.kw };

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={120} color={C.fire}>
        制御フロー
      </Title>
      <Gap h={60} />
      <Row gap={40}>
        <Box d={at(0.15)} size={50}>
          条件で <span style={{ color: C.gold }}>分ける</span>
        </Box>
        <Title d={at(0.4)} size={50}>
          ＋
        </Title>
        <Box d={at(0.45)} size={50}>
          何度も <span style={{ color: C.gold }}>くり返す</span>
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.7)} rotate={-3} size={46}>
        どの言語にもある基本
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        「<span style={{ color: C.fire }}>もし</span>」と「
        <span style={{ color: C.fire }}>くり返し</span>」はどう書く？
      </Title>
      <Gap h={70} />
      <Title d={at(0.5)} size={84}>
        いちばん使う <span style={{ color: C.gold }}>ループ</span> は？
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
        第 3 章 Control Flow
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

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Col gap={24} center>
          <Title d={at(0.04)} size={44} color={C.dim}>
            分ける
          </Title>
          <Box d={at(0.1)} hot size={64} style={mono0}>
            if
          </Box>
        </Col>
        <Col gap={24} center>
          <Title d={at(0.4)} size={44} color={C.dim}>
            くり返す
          </Title>
          <Row gap={24}>
            {["loop", "while", "for"].map((k, i) => (
              <Box key={k} d={at(0.45 + i * 0.08)} size={64} style={kw}>
                {k}
              </Box>
            ))}
          </Row>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 1. if で分ける ---------- */

const Ch1 = () => (
  <ChapterCard no="1" title="if で分ける" sub="if number < 5 { … } else { … }" />
);

const IfCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.IF_TRUE}
        steps={[
          { lines: [4], at: at(0.08) },
          { lines: [5], at: at(0.4) },
          { lines: [6, 7], at: at(0.7) },
        ]}
        fontSize={44}
        width={1100}
      />
      <Col>
        <Box d={at(0.1)} size={38}>
          条件：<span style={mono0}>number &lt; 5</span>
        </Box>
        <Box d={at(0.4)} hot size={38}>
          本当 → 上のブロック
        </Box>
        <Box d={at(0.7)} size={38}>
          うそ → <span style={kw}>else</span> のブロック
        </Box>
      </Col>
    </Center>
  );
};

const IfRun = () => {
  const f = useCurrentFrame();
  const at = useAt();
  const left = (c: React.ReactNode) => (
    <div style={{ width: 480, display: "flex", justifyContent: "flex-end" }}>
      {c}
    </div>
  );
  return (
    <Center>
      <Col gap={36}>
        <Row gap={30}>
          {left(<CodePanel snippet={K.IF_3} at={at(0.02)} fontSize={36} width={480} />)}
          <Terminal
            lines={L("if_true_run")}
            at={at(0.03)}
            perLine={at(0.03)}
            fontSize={30}
            width={1150}
            hot={OUT}
          />
        </Row>
        <Row gap={30}>
          {left(
            f >= at(0.5) && (
              <CodePanel snippet={K.IF_FALSE} at={at(0.5)} fontSize={36} width={480} />
            ),
          )}
          <div style={{ width: 1150 }}>
            {f >= at(0.5) && (
              <Terminal
                lines={L("if_false_run")}
                at={at(0.52)}
                perLine={at(0.03)}
                fontSize={30}
                width={1150}
                hot={OUT}
              />
            )}
          </div>
        </Row>
      </Col>
    </Center>
  );
};

const BoolCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.BOOL}
        highlight={[4]}
        at={at(0.45)}
        fontSize={48}
        width={1000}
      />
      <Col>
        <Sticker delay={at(0.05)} rotate={-2} size={40}>
          条件は必ず bool
        </Sticker>
        <Box d={at(0.45)} size={40}>
          <span style={mono0}>if number</span> と書くと？
        </Box>
      </Col>
    </Center>
  );
};

const BoolError = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={L("bool_build")}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={32}
        width={1600}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={40} style={mono0}>
          expected `bool`, found integer
        </Box>
        <Box d={at(0.6)} size={40}>
          数を勝手に bool に変えない
        </Box>
      </Row>
    </Center>
  );
};

const NotZero = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.NOT_ZERO}
        highlight={[4]}
        at={at(0.3)}
        fontSize={34}
        width={1500}
      />
      <Gap h={30} />
      <Row gap={30}>
        <Terminal
          lines={pick(L("not_zero_run"), [0, 3, 4])}
          at={at(0.5)}
          perLine={at(0.03)}
          fontSize={30}
          width={900}
          hot={OUT}
        />
        <Box d={at(0.35)} hot size={38}>
          <span style={mono0}>number != 0</span> と、はっきり書く
        </Box>
      </Row>
    </Center>
  );
};

const ElseIfCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.ELSE_IF}
        steps={[
          { lines: [6, 8], at: at(0.08) },
          { lines: [4], at: at(0.55) },
          { lines: [6], at: at(0.68) },
          { lines: [8], at: at(0.8) },
        ]}
        fontSize={32}
        width={1200}
        maxLines={13}
      />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          <span style={{ ...kw, color: "#111" }}>else if</span> をつなぐ
        </Box>
        <Box d={at(0.5)} size={38}>
          <span style={mono0}>number = 6</span>
        </Box>
        <Box d={at(0.55)} size={38}>
          4・3・2 で割り切れる？
        </Box>
        <Sticker delay={at(0.6)} rotate={-2} size={36}>
          上から順に調べる
        </Sticker>
      </Col>
    </Center>
  );
};

const ElseIfRun = () => {
  const at = useAt();
  const rows: [string, string, boolean][] = [
    ["% 4 == 0", "うそ", false],
    ["% 3 == 0", "本当 → 動く", true],
    ["% 2 == 0", "調べない", false],
  ];
  return (
    <Center>
      <Terminal
        lines={L("else_if_run")}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={32}
        width={1500}
        hot={OUT}
      />
      <Gap h={40} />
      <Row gap={30}>
        {rows.map(([c, k, hot], i) => (
          <Box
            key={c}
            d={at(0.45 + i * 0.1)}
            hot={hot}
            size={36}
            style={hot ? undefined : { color: C.dim }}
          >
            <span style={mono0}>{c}</span>：{k}
          </Box>
        ))}
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.75)} rotate={-2} size={38}>
        最初に本当になった所だけ
      </Sticker>
    </Center>
  );
};

/* ---------- 2. if は式 ---------- */

const Ch2 = () => (
  <ChapterCard no="2" title="if は式" sub="let number = if condition { 5 } else { 6 };" />
);

const LetIfCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.LET_IF}
        highlight={[3]}
        at={at(0.08)}
        fontSize={48}
        width={1500}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.1)} size={40}>
          <span style={kw}>let</span> の右側に <span style={kw}>if</span>
        </Box>
        <Box d={at(0.5)} hot size={40}>
          true なら 5、そうでなければ 6
        </Box>
      </Row>
    </Center>
  );
};

const LetIfRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={L("let_if_run")}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={34}
        width={1500}
        hot={OUT}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.35)} size={40} style={mono0}>
          {"{ 5 }"}
        </Box>
        <Arrow d={at(0.45)} />
        <Box d={at(0.5)} hot size={40}>
          選ばれたブロックの値 ＝ if 全体の値
        </Box>
      </Row>
    </Center>
  );
};

const ArmsError = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.ARMS}
        highlight={[4]}
        at={at(0.06)}
        fontSize={26}
        width={1500}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.4) && (
        <Terminal
          lines={pick(L("arms_build"), [2, 3, 5, 6, 7, 8])}
          at={at(0.42)}
          perLine={at(0.03)}
          fontSize={26}
          width={1500}
        />
      )}
    </Center>
  );
};

const ArmsWhy = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={50} style={mono0}>
          number
        </Box>
        <Title d={at(0.08)} size={46}>
          の型は
        </Title>
        <Box d={at(0.12)} hot size={50}>
          1 つだけ
        </Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.25)} size={42} color={C.dim}>
        コンパイルの時に決まる
      </Title>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.55)} size={44} style={mono0}>
          {"{ 5 }"}
        </Box>
        <Box d={at(0.6)} size={44} style={mono0}>
          {"{ 6 }"}
        </Box>
        <Arrow d={at(0.65)} />
        <Sticker delay={at(0.7)} rotate={-2} size={42}>
          どのブロックも同じ型に
        </Sticker>
      </Row>
    </Center>
  );
};

/* ---------- 3. loop ---------- */

const Ch3 = () => <ChapterCard no="3" title="loop" sub="loop / break / ラベル" />;

const LoopCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.LOOP}
        highlight={[2, 3, 4]}
        at={at(0.08)}
        fontSize={56}
        width={900}
      />
      <Col>
        <Box d={at(0.1)} hot size={40}>
          止めるまで、ずっとくり返す
        </Box>
        <Box d={at(0.5)} size={40}>
          <span style={mono0}>again!</span> が流れ続ける
        </Box>
        <Row gap={20}>
          <Box d={at(0.7)} size={40} style={mono0}>
            ctrl-C
          </Box>
          <Title d={at(0.72)} size={40}>
            で止める
          </Title>
        </Row>
      </Col>
    </Center>
  );
};

const BreakCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.BREAK}
        steps={[
          { lines: [8], at: at(0.1) },
          { lines: [7, 8], at: at(0.55) },
          { lines: [4], at: at(0.85) },
        ]}
        fontSize={30}
        width={1050}
        maxLines={13}
      />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          <span style={{ ...kw, color: "#111" }}>break</span> で抜ける
        </Box>
        <Box d={at(0.3)} size={38}>
          値を持って抜けられる
        </Box>
        <Box d={at(0.55)} size={38}>
          <span style={mono0}>counter == 10</span> →{" "}
          <span style={mono0}>counter * 2</span>
        </Box>
      </Col>
    </Center>
  );
};

const BreakRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={L("break_value_run")}
        at={at(0.03)}
        perLine={at(0.03)}
        fontSize={34}
        width={1500}
        hot={OUT}
      />
      <Gap h={50} />
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.4)} hot size={44} style={mono0}>
            break
          </Box>
          <Title d={at(0.44)} size={38}>
            ループを抜ける
          </Title>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.65)} size={44} style={mono0}>
            return
          </Box>
          <Title d={at(0.69)} size={38}>
            関数ごと抜ける
          </Title>
        </Col>
      </Row>
    </Center>
  );
};

const LabelsCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.LABELS}
        steps={[
          { lines: [7], at: at(0.05) },
          { lines: [10], at: at(0.25) },
          { lines: [3], at: at(0.55) },
          { lines: [13], at: at(0.75) },
        ]}
        fontSize={34}
        width={1100}
        maxLines={12}
      />
      <Col>
        <Box d={at(0.25)} size={36}>
          <span style={mono0}>break;</span> → 内側だけ抜ける
        </Box>
        <Box d={at(0.55)} hot size={36}>
          ラベル <span style={mono0}>'counting_up</span>
        </Box>
        <Box d={at(0.75)} size={36}>
          <span style={mono0}>break 'counting_up;</span> → 外側
        </Box>
        <Sticker delay={at(0.6)} rotate={-2} size={32}>
          ラベルは ' で始める
        </Sticker>
      </Col>
    </Center>
  );
};

const LabelsRun = () => {
  const at = useAt();
  const log = L("labels_run");
  return (
    <Center row>
      <Terminal
        lines={log.slice(4)}
        at={at(0.03)}
        perLine={at(0.06)}
        fontSize={36}
        width={700}
        hot={/^(count|End)/}
        title="cargo run の出力"
      />
      <Col>
        <Box d={at(0.15)} size={38}>
          内側：<span style={mono0}>remaining = 9</span> で抜ける
        </Box>
        <Box d={at(0.35)} size={38}>
          外側に戻って <span style={mono0}>count</span> を 1 増やす
        </Box>
        <Box d={at(0.6)} hot size={38}>
          <span style={mono0}>count = 2</span> で外側ごと抜ける
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- 4. while と for ---------- */

const Ch4 = () => <ChapterCard no="4" title="while と for" sub="while 条件 { … } / for element in a { … }" />;

const WhileCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.WHILE}
        highlight={[4]}
        at={at(0.08)}
        fontSize={34}
        width={900}
      />
      <Col>
        <Box d={at(0.1)} hot size={36}>
          条件が本当のあいだ、くり返す
        </Box>
        <Terminal
          lines={pick(L("while_run"), [0, 4, 5, 6, 7])}
          at={at(0.4)}
          perLine={at(0.06)}
          fontSize={36}
          width={600}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

const WhileArray = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.WHILE_ARRAY}
        steps={[
          { lines: [3, 6], at: at(0.08) },
          { lines: [5], at: at(0.5) },
        ]}
        fontSize={38}
        width={1100}
      />
      <Col>
        <Box d={at(0.1)} size={36}>
          添え字 <span style={mono0}>index</span> を 0 から増やす
        </Box>
        <Box d={at(0.5)} size={36} style={{ borderColor: C.red }}>
          条件を間違えると <span style={{ color: C.red }}>パニック</span>
        </Box>
        <Box d={at(0.7)} size={36} style={{ borderColor: C.red }}>
          毎回の確認で <span style={{ color: C.red }}>遅い</span>
        </Box>
      </Col>
    </Center>
  );
};

const ForCode = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FOR}
        highlight={[4]}
        at={at(0.08)}
        fontSize={40}
        width={1000}
      />
      <Col>
        <Box d={at(0.1)} hot size={36}>
          要素を 1 つずつ取り出す
        </Box>
        <Terminal
          lines={pick(L("for_run"), [0, 4, 5, 6, 7, 8])}
          at={at(0.35)}
          perLine={at(0.04)}
          fontSize={30}
          width={600}
          hot={OUT}
        />
        <Sticker delay={at(0.7)} rotate={-2} size={34}>
          配列の外に出る心配なし
        </Sticker>
      </Col>
    </Center>
  );
};

const ForRange = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.FOR_RANGE}
        highlight={[2]}
        at={at(0.3)}
        fontSize={40}
        width={1000}
      />
      <Col>
        <Box d={at(0.05)} size={36}>
          回数を決めるときも <span style={kw}>for</span>
        </Box>
        <Box d={at(0.4)} hot size={36}>
          <span style={mono0}>(1..4)</span> を <span style={mono0}>.rev()</span> で逆に
        </Box>
        <Terminal
          lines={pick(L("for_range_run"), [0, 4, 5, 6, 7])}
          at={at(0.55)}
          perLine={at(0.05)}
          fontSize={34}
          width={600}
          hot={OUT}
        />
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["if", "条件は bool・値になる", 0.04],
    ["loop", "break で抜ける", 0.5],
    ["while", "条件のあいだ", 0.6],
    ["for", "要素・範囲を回す", 0.7],
  ];
  return (
    <Center>
      <Row gap={40}>
        {parts.map(([c, k, d]) => (
          <Col key={c} gap={20} center>
            <Box d={at(d)} hot size={56} style={mono0}>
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
        <Title d={at(0.04)} size={52}>
          もし
        </Title>
        <Arrow d={at(0.06)} />
        <Box d={at(0.08)} size={52} style={kw}>
          if
        </Box>
        <div style={{ width: 40 }} />
        <Title d={at(0.2)} size={52}>
          くり返し
        </Title>
        <Arrow d={at(0.22)} />
        <Box d={at(0.24)} size={52} style={kw}>
          loop・while・for
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Title d={at(0.5)} size={56}>
          いちばん使うのは
        </Title>
        <Box d={at(0.55)} hot size={64} style={mono0}>
          for
        </Box>
      </Row>
      <Gap h={40} />
      <Sticker delay={at(0.7)} rotate={-2} size={44}>
        安全で短く書ける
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
        The Rust Programming Language 第 3 章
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
        次回：第 4 章 所有権
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  what: What,
  ch1: Ch1,
  ifCode: IfCode,
  ifRun: IfRun,
  boolCode: BoolCode,
  boolError: BoolError,
  notZero: NotZero,
  elseIfCode: ElseIfCode,
  elseIfRun: ElseIfRun,
  ch2: Ch2,
  letIfCode: LetIfCode,
  letIfRun: LetIfRun,
  armsError: ArmsError,
  armsWhy: ArmsWhy,
  ch3: Ch3,
  loopCode: LoopCode,
  breakCode: BreakCode,
  breakRun: BreakRun,
  labelsCode: LabelsCode,
  labelsRun: LabelsRun,
  ch4: Ch4,
  whileCode: WhileCode,
  whileArray: WhileArray,
  forCode: ForCode,
  forRange: ForRange,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
