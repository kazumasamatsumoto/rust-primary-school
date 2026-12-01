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
const pick = (log: readonly string[], idx: number[]) => idx.map((i) => log[i]);
/** cargo run の行と、最後の Finished・Running だけ */
const ends = (log: readonly string[]) => [log[0], log[1], log[log.length - 2], log[log.length - 1]];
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

/* ---------- 図の部品 ---------- */

/** 文字列を 1 バイトずつ横に並べる。上に番号。from..to を金色に、mark の番号を橙に */
const Bytes: React.FC<{
  text: string;
  d: number;
  from?: number;
  to?: number;
  mark?: number;
  cell?: number;
}> = ({ text, d, from = -1, to = -1, mark = -1, cell = 78 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", transform: `scale(${pop(f, d)})` }}>
      {[...text].map((ch, i) => {
        const hot = i >= from && i < to;
        const isMark = i === mark;
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontFamily: mono, fontSize: 26, color: isMark ? C.fire : hot ? C.gold : C.dim, height: 40 }}>
              {i}
            </div>
            <div
              style={{
                width: cell,
                height: cell,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: mono,
                fontWeight: 800,
                fontSize: cell * 0.5,
                color: hot ? "#111" : C.text,
                background: hot ? C.gold : isMark ? `${C.fire}55` : C.panel,
                border: `2px solid ${isMark ? C.fire : C.line}`,
                marginLeft: -2,
              }}
            >
              {ch === " " ? "␣" : ch}
            </div>
          </div>
        );
      })}
    </div>
  );
};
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
        minWidth: 300,
        transform: `scale(${pop(f, d)})`,
      }}
    >
      <div style={{ padding: "8px 16px", fontFamily: mono, fontWeight: 800, fontSize: 34, color }}>{name}</div>
      {cells.map(([k, v, hot]) => (
        <div key={k} style={{ display: "flex", borderTop: `2px solid ${C.line}` }}>
          <div style={{ width: 190, padding: "8px 16px", fontFamily: mono, fontSize: 30, color: C.dim }}>{k}</div>
          <div
            style={{
              flex: 1,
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
      ))}
    </div>
  );
};

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Bytes text="hello world" d={at(0.04)} from={0} to={5} />
      <Gap h={60} />
      <Row gap={36}>
        <Box d={at(0.2)} size={52} style={mono0}>
          first_word
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={52} style={mono0}>
          hello
        </Box>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        <span style={{ color: C.fire }}>String の一部</span>を
        <br />
        返すには？
      </Title>
      <Gap h={60} />
      <Sticker delay={at(0.5)} size={48}>
        元の String と、ずれないように
      </Sticker>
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
        第 4 章 The Slice Type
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

/* ---------- 1. 位置を返してみる ---------- */

const Ch1 = () => (
  <ChapterCard no="1" title="位置を返してみる" sub="fn first_word(s: &String) -> usize" />
);

const Signature = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SIGNATURE} highlight={[21]} at={at(0.05)} fontSize={56} width={1300} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.1)} size={40}>
          <Code>{"&String"}</Code> ＝ 借りるだけ
        </Box>
        <Box d={at(0.5)} size={40} style={{ borderColor: C.red }}>
          <Code>?</Code> <span style={{ color: C.red }}>一部を表す方法がない</span>
        </Box>
      </Row>
    </Center>
  );
};

const IndexFn = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.INDEX_FN}
        steps={[
          { lines: [1], at: at(0.05) },
          { lines: [2], at: at(0.45) },
        ]}
        fontSize={34}
        width={1100}
      />
      <Col>
        <Box d={at(0.1)} hot size={38}>
          戻り値は <Code>usize</Code>（位置）
        </Box>
        <Box d={at(0.5)} size={38}>
          <Code>as_bytes</Code> → バイトの並び
        </Box>
      </Col>
    </Center>
  );
};

const IterEnum = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.INDEX_FN}
        steps={[
          { lines: [4], at: at(0.04) },
          { lines: [5, 6], at: at(0.5) },
          { lines: [10], at: at(0.78) },
        ]}
        fontSize={34}
        width={1100}
      />
      <Col>
        <Box d={at(0.08)} size={36}>
          <Code>iter</Code> → 1 つずつ
        </Box>
        <Box d={at(0.2)} size={36}>
          <Code>enumerate</Code> → 番号つき
        </Box>
        <Box d={at(0.3)} size={36}>
          <Code>(i, &amp;item)</Code> に分ける
        </Box>
        <Box d={at(0.55)} hot size={36}>
          空白なら <Code>i</Code>
        </Box>
        <Box d={at(0.8)} hot size={36}>
          無ければ <Code>s.len()</Code>
        </Box>
      </Col>
    </Center>
  );
};

const IndexDiagram = () => {
  const at = useAt();
  return (
    <Center>
      <Bytes text="hello world" d={at(0.04)} mark={5} cell={100} />
      <Gap h={70} />
      <Row gap={30}>
        <Box d={at(0.3)} size={48}>
          空白は 5 番目
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={48} style={mono0}>
          first_word → 5
        </Box>
      </Row>
    </Center>
  );
};

const ClearIt = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.CLEAR_MAIN}
        steps={[
          { lines: [17], at: at(0.05) },
          { lines: [19], at: at(0.5) },
        ]}
        fontSize={32}
        width={1600}
      />
    </Center>
  );
};

const IndexRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(L("index_run"), [0, 1, 2, 10, 11])}
        at={at(0.04)}
        perLine={at(0.04)}
        fontSize={30}
        width={1500}
      />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.4)} size={44}>
          <Code>word</Code> ＝ 5 のまま
        </Box>
        <Box d={at(0.6)} size={44} style={{ borderColor: C.red }}>
          <Code>s</Code> ＝ <span style={{ color: C.red }}>空っぽ</span>
        </Box>
      </Row>
    </Center>
  );
};

const OutOfSync = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Label d={at(0.02)}>word</Label>
          <Box d={at(0.04)} size={80} style={mono0}>
            5
          </Box>
        </Col>
        <Title d={at(0.12)} size={80} color={C.red}>
          ✕
        </Title>
        <Col gap={16} center>
          <Label d={at(0.14)}>s</Label>
          <Box d={at(0.16)} size={80} style={mono0}>
            ""
          </Box>
        </Col>
      </Row>
      <Gap h={40} />
      <Title d={at(0.25)} size={48}>
        つながっていない、ただの数
      </Title>
      <Gap h={40} />
      <Sticker delay={at(0.6)} size={44} color={C.fire}>
        ずれに気をつけるのは、自分
      </Sticker>
    </Center>
  );
};

const SecondWord = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SECOND_WORD} highlight={[101]} at={at(0.05)} fontSize={50} width={1400} />
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.25)} size={40}>
          始まり
        </Box>
        <Box d={at(0.3)} size={40}>
          終わり
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={40} style={{ borderColor: C.red }}>
          ずれる値が <span style={{ color: C.red }}>さらに増える</span>
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. 文字列スライス ---------- */

const Ch2 = () => <ChapterCard no="2" title="文字列スライス" sub="&s[0..5]" />;

const SliceCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.SLICE}
        steps={[
          { lines: [5], at: at(0.45) },
          { lines: [6], at: at(0.7) },
        ]}
        fontSize={44}
        width={1200}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.1)} hot size={40}>
          String の一部への参照
        </Box>
        <Terminal lines={ends(L("slice_run"))} at={at(0.3)} perLine={at(0.03)} fontSize={24} width={900} />
      </Row>
    </Center>
  );
};

const Range = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        <Code>
          [<span style={{ color: C.fn }}>始まり</span>..<span style={{ color: C.fire }}>終わり</span>]
        </Code>
      </Title>
      <Gap h={50} />
      <Bytes text="hello world" d={at(0.2)} from={6} to={11} cell={90} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} size={38}>
          <Code>&amp;s[6..11]</Code> ＝ 6 〜 10
        </Box>
        <Box d={at(0.6)} hot size={38}>
          終わり ＝ 最後の 1 つ先
        </Box>
      </Row>
    </Center>
  );
};

const SliceDiagram = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={30}>
          <VarBox
            name="s"
            d={at(0.04)}
            cells={[
              ["ptr", "● → 0"],
              ["len", "11"],
              ["capacity", "11"],
            ]}
          />
          <VarBox
            name="world"
            d={at(0.2)}
            color={C.gold}
            cells={[
              ["ptr", "● → 6", true],
              ["len", "5", true],
            ]}
          />
        </Col>
        <Arrow d={at(0.25)} />
        <Col gap={16} center>
          <Label d={at(0.1)}>ヒープの中身</Label>
          <Bytes text="hello world" d={at(0.12)} from={6} to={11} cell={84} />
        </Col>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.5)} rotate={-2} size={44}>
        スライス ＝ 始まりの場所 ＋ 長さ
      </Sticker>
    </Center>
  );
};

const Shorthand = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <CodePanel snippet={K.SHORT_START} highlight={[149]} at={at(0.1)} fontSize={36} width={540} />
        <Box d={at(0.12)} size={34}>
          前を省く
        </Box>
      </Col>
      <Col gap={20} center>
        <CodePanel snippet={K.SHORT_END} highlight={[161]} at={at(0.45)} fontSize={36} width={540} />
        <Box d={at(0.47)} size={34}>
          後ろを省く
        </Box>
      </Col>
      <Col gap={20} center>
        <CodePanel snippet={K.SHORT_ALL} highlight={[173]} at={at(0.7)} fontSize={36} width={540} />
        <Box d={at(0.72)} hot size={34}>
          両方 ＝ 全体
        </Box>
      </Col>
    </Center>
  );
};

const Utf8 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={48}>
          この節は <Code>ASCII</Code> だけが前提
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          文字の途中で切る
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>エラーで止まる</span>
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.7)} size={34} color={C.dim}>
        くわしくは第 8 章（UTF-8 の文字列）
      </Title>
    </Center>
  );
};

const SliceFn = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.SLICE_FN} highlight={[2]} at={at(0.3)} fontSize={34} width={1100} />
      <Col>
        <Box d={at(0.35)} hot size={44}>
          <Code>&amp;str</Code>
        </Box>
        <Box d={at(0.45)} size={38}>
          ＝ 文字列スライス
        </Box>
      </Col>
    </Center>
  );
};

const SliceReturn = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.SLICE_FN}
        steps={[
          { lines: [7], at: at(0.04) },
          { lines: [11], at: at(0.3) },
        ]}
        fontSize={34}
        width={1100}
      />
      <Col>
        <Box d={at(0.06)} size={36}>
          空白なら <Code>&amp;s[0..i]</Code>
        </Box>
        <Box d={at(0.32)} size={36}>
          無ければ <Code>&amp;s[..]</Code>
        </Box>
        <Sticker delay={at(0.55)} rotate={-2} size={36}>
          元のデータとつながる
        </Sticker>
      </Col>
    </Center>
  );
};

/* ---------- 3. ずれをコンパイラが止める ---------- */

const Ch3 = () => <ChapterCard no="3" title="ずれをコンパイラが止める" sub="s.clear(); // error!" />;

const SliceError = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.SLICE_ERROR}
        steps={[
          { lines: [17], at: at(0.05) },
          { lines: [19], at: at(0.3) },
        ]}
        fontSize={28}
        width={1200}
      />
      <Gap h={24} />
      {useCurrentFrame() >= at(0.5) && (
        <Terminal
          lines={pick(L("slice_error_build"), [2])}
          at={at(0.52)}
          perLine={at(0.03)}
          fontSize={30}
          width={1700}
          bad={/E0502/}
        />
      )}
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal
        lines={pick(L("slice_error_build"), [5, 6, 7, 8, 9, 10, 11, 12])}
        at={at(0.04)}
        perLine={at(0.04)}
        fontSize={30}
        width={1500}
        hot={/mutable borrow occurs/}
        bad={/immutable borrow/}
      />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={38}>
          <Code>clear</Code> ＝ 可変の参照が要る
        </Box>
        <Box d={at(0.55)} size={38} style={{ borderColor: C.red }}>
          <Code>word</Code> ＝ 不変の参照が<span style={{ color: C.red }}>まだ使われる</span>
        </Box>
      </Row>
    </Center>
  );
};

const Caught = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={52}>
          不変の参照
        </Box>
        <Title d={at(0.08)} size={52}>
          ＋
        </Title>
        <Box d={at(0.12)} size={52}>
          可変の参照
        </Box>
        <Arrow d={at(0.16)} />
        <Box d={at(0.2)} size={52} style={{ borderColor: C.red }}>
          <span style={{ color: C.red }}>同時に持てない</span>
        </Box>
      </Row>
      <Gap h={70} />
      <Sticker delay={at(0.55)} rotate={-2} size={52}>
        ずれのバグを、動かす前に見つける
      </Sticker>
    </Center>
  );
};

/* ---------- 4. &str と、ほかのスライス ---------- */

const Ch4 = () => <ChapterCard no="4" title="&str と、ほかのスライス" sub="&a[1..3]" />;

const Literal = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LITERAL} highlight={[249]} at={at(0.05)} fontSize={56} width={1200} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.15)} hot size={44}>
          型は <Code>&amp;str</Code>
        </Box>
        <Box d={at(0.4)} size={40}>
          バイナリの中を指す
        </Box>
        <Box d={at(0.6)} size={40}>
          不変の参照 → 変えられない
        </Box>
      </Row>
    </Center>
  );
};

const StrParam = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20}>
        <CodePanel snippet={K.STR_SIG} highlight={[2]} at={at(0.04)} fontSize={40} width={1150} />
        <CodePanel
          snippet={K.USAGE}
          steps={[
            { lines: [20, 21, 24], at: at(0.45) },
            { lines: [30, 31, 35], at: at(0.75) },
          ]}
          fontSize={24}
          width={1150}
          maxLines={11}
        />
      </Col>
      <Col>
        <Box d={at(0.47)} size={36}>
          <Code>String</Code> のスライス・参照
        </Box>
        <Box d={at(0.77)} size={36}>
          リテラル
        </Box>
        <Sticker delay={at(0.78)} rotate={-2} size={34}>
          どれもコンパイルが通る
        </Sticker>
      </Col>
    </Center>
  );
};

const ArraySlice = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <CodePanel
          snippet={K.ARRAY}
          steps={[
            { lines: [309], at: at(0.3) },
            { lines: [311], at: at(0.75) },
          ]}
          fontSize={36}
          width={900}
        />
        <Col>
          <Box d={at(0.35)} hot size={40}>
            <Code>&amp;a[1..3]</Code> ＝ [2, 3]
          </Box>
          <Box d={at(0.6)} size={40}>
            型は <Code>&amp;[i32]</Code>
          </Box>
        </Col>
      </Row>
      <Gap h={30} />
      {useCurrentFrame() >= at(0.5) && (
        <Terminal lines={pick(L("array_run"), [0, 2, 3])} at={at(0.52)} perLine={at(0.03)} fontSize={26} width={1400} title="Terminal（assert_eq! は通った）" />
      )}
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["スライス", "一部を指す参照", 0.04],
    ["中身", "始まりの場所 ＋ 長さ", 0.25],
    ["&str", "文字列スライス", 0.55],
    ["引数", "&str にすると何でも渡せる", 0.75],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ minWidth: 220, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={48}>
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
      <Box d={at(0.04)} hot size={60}>
        スライス <Code>&amp;str</Code> を返す
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={44}>
          元とつながる
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={44}>
          ずれはコンパイラが止める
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
        次回：構造体
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  signature: Signature,
  indexFn: IndexFn,
  iterEnum: IterEnum,
  indexDiagram: IndexDiagram,
  clearIt: ClearIt,
  indexRun: IndexRun,
  outOfSync: OutOfSync,
  secondWord: SecondWord,
  ch2: Ch2,
  sliceCode: SliceCode,
  range: Range,
  sliceDiagram: SliceDiagram,
  shorthand: Shorthand,
  utf8: Utf8,
  sliceFn: SliceFn,
  sliceReturn: SliceReturn,
  ch3: Ch3,
  sliceError: SliceError,
  why: Why,
  caught: Caught,
  ch4: Ch4,
  literal: Literal,
  strParam: StrParam,
  arraySlice: ArraySlice,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
