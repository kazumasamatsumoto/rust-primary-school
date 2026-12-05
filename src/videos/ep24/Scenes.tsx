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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Label d={at(0.02)}>ほかの言語</Label>
        <Box d={at(0.05)} size={48} style={mono0}>
          s[0]
        </Box>
        <Arrow d={at(0.15)} />
        <Ok d={at(0.2)} ok size={44}>
          1 文字目
        </Ok>
      </Row>
      <Gap h={60} />
      <Row gap={40}>
        <Label d={at(0.5)}>Rust</Label>
        <Box d={at(0.53)} size={48} style={mono0}>
          s[0]
        </Box>
        <Arrow d={at(0.6)} />
        <Ok d={at(0.65)} ok={false} size={44}>
          エラー
        </Ok>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        Rust の文字列は、なぜ
        <br />
        <span style={{ color: C.fire }}>添字で 1 文字</span>を取り出せない？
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
        第 8 章 Storing UTF-8 Encoded Text with Strings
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

/* ---------- 1. 文字列とは・作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="文字列とは・作る" sub="&str と String" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.02)} hot size={60} style={mono0}>
            &str
          </Box>
          <Label d={at(0.06)}>文字列スライス</Label>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.2)} hot size={60} style={mono0}>
            String
          </Box>
          <Label d={at(0.24)}>伸ばせる・変えられる</Label>
        </Col>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Box d={at(0.55)} size={38}>
          中身は UTF-8 のバイトの並び
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={44} style={mono0}>
          {"Vec<u8>"}
        </Box>
      </Row>
    </Center>
  );
};

const L811 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L811} highlight={[3]} at={at(0.1)} fontSize={52} width={1200} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} size={38}>
          <Code>String::new()</Code> で空の文字列
        </Box>
        <Label d={at(0.6)}>
          <Code>Vec::new()</Code> と同じ形
        </Label>
      </Row>
    </Center>
  );
};

const L812 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30}>
        <CodePanel snippet={K.L812} highlight={[5, 8]} at={at(0.1)} fontSize={32} width={1050} />
        <CodePanel snippet={K.L813} highlight={[3]} at={at(0.3)} fontSize={32} width={1050} />
      </Col>
      <Col gap={30}>
        <Box d={at(0.12)} size={34} style={mono0}>
          .to_string()
        </Box>
        <Box d={at(0.32)} size={34} style={mono0}>
          String::from()
        </Box>
        <Box d={at(0.5)} hot size={34}>
          同じことをする
        </Box>
        <Label d={at(0.7)}>選ぶのは好みと読みやすさ</Label>
      </Col>
    </Center>
  );
};

const L814 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L814} highlight={[8]} at={at(0.1)} fontSize={34} width={1100} />
      <Gap h={30} />
      <Ok d={at(0.55)} ok size={38}>
        中身は UTF-8：どれも正しい String
      </Ok>
    </Center>
  );
};

/* ---------- 2. 足す ---------- */

const Ch2 = () => <ChapterCard no="2" title="文字列に足す" sub="push_str・push・+・format!" />;

const L815 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L815} highlight={[4]} at={at(0.1)} fontSize={48} width={1200} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={36}>
          <Code>push_str</Code>：文字列スライスを後ろに
        </Box>
        <Terminal lines={run("pushprint").slice(0, 3)} at={at(0.5)} perLine={at(0.04)} fontSize={30} width={640} title="Terminal（手元で println! を足した）" hot={/^foobar$/} />
      </Row>
    </Center>
  );
};

const L816 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L816} highlight={[5, 6]} at={at(0.1)} fontSize={44} width={1200} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.12)} hot size={34}>
          所有権を取らない
        </Box>
        <Terminal lines={run("l816")} at={at(0.45)} perLine={at(0.04)} fontSize={30} width={640} hot={/^s2 is/} />
      </Row>
    </Center>
  );
};

const L817 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L817} highlight={[4]} at={at(0.1)} fontSize={48} width={1200} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.15)} size={36}>
          <Code>push</Code>：1 文字（<Code>char</Code>）だけ
        </Box>
        <Terminal lines={[...run("pushprint").slice(0, 2), run("pushprint")[3]]} at={at(0.45)} perLine={at(0.04)} fontSize={30} width={640} title="Terminal（手元で println! を足した）" hot={/^lol$/} />
      </Row>
    </Center>
  );
};

const L818 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L818} highlight={[5]} at={at(0.1)} fontSize={34} width={1500} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.25)} size={36}>
          左は <Code>s1</Code>、右は <Code>&s2</Code>
        </Box>
        <Terminal lines={run("l818print")} at={at(0.55)} perLine={at(0.04)} fontSize={30} width={700} title="Terminal（手元で s3 と s2 を表示）" hot={/^Hello/} />
      </Row>
    </Center>
  );
};

const Add = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ADD} highlight={[180]} at={at(0.05)} fontSize={50} width={1300} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.2)} hot size={34}>
          <Code>self</Code>：& がない → <Code>s1</Code> はムーブ
        </Box>
        <Box d={at(0.5)} size={34}>
          <Code>s: &str</Code>
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.6)} size={34} style={mono0}>
          &String
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.68)} size={34} style={mono0}>
          &str
        </Box>
        <Label d={at(0.72)}>自動で変わる（くわしくは第 15 章）</Label>
      </Row>
    </Center>
  );
};

const S1Moved = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.S1MOVED} highlight={[5]} at={at(0.04)} fontSize={28} width={1100} />
      <Gap h={16} />
      <Terminal lines={L("s1moved").slice(0, 12).filter((l) => !/Compiling|^\s*\|$/.test(l))} at={at(0.12)} perLine={at(0.025)} fontSize={24} width={1500} bad={/^error/} hot={/value moved here|borrowed here after move/} />
    </Center>
  );
};

const Format = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={14}>
        <CodePanel snippet={K.CONCAT} highlight={[7]} at={at(0.04)} fontSize={24} width={960} />
        <CodePanel snippet={K.FORMAT} highlight={[7]} at={at(0.3)} fontSize={24} width={960} />
      </Col>
      <Col gap={24}>
        <Ok d={at(0.08)} ok={false} size={30}>
          + だらけで読みにくい
        </Ok>
        <Box d={at(0.35)} hot size={30}>
          <Code>format!</Code>：<Code>String</Code> が返る
        </Box>
        <Terminal lines={run("format")} at={at(0.6)} perLine={at(0.04)} fontSize={28} width={620} title="Terminal（手元で s と s1 を表示）" hot={/^tic/} />
      </Col>
    </Center>
  );
};

/* ---------- 3. 添字 ---------- */

const Ch3 = () => <ChapterCard no="3" title="添字が使えないわけ" sub="中身はバイト" />;

const L819 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L819} highlight={[4]} at={at(0.04)} fontSize={36} width={1100} />
      <Gap h={20} />
      <Terminal lines={L("l819").slice(0, 10)} at={at(0.12)} perLine={at(0.03)} fontSize={26} width={1500} bad={/^error/} hot={/string indices are ranges/} />
    </Center>
  );
};

const Len = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.LEN} at={at(0.05)} fontSize={30} width={1050} />
      <Col gap={20}>
        <Terminal lines={run("len")} at={at(0.15)} perLine={at(0.06)} fontSize={30} width={520} hot={/^\d+$/} />
        <Label d={at(0.5)}>12 文字なのに 24</Label>
        <Label d={at(0.7)}>こんにちは は 1 文字 3 バイト</Label>
      </Col>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.02)} size={40}>
          З
        </Box>
        <Box d={at(0.04)} size={40}>
          д
        </Box>
        <Label d={at(0.06)}>…</Label>
        <Arrow d={at(0.08)} />
        <Cells values={[208, 151, 208, 180]} d={at(0.1)} size={36} hot={[0]} index />
      </Row>
      <Gap h={50} />
      <Label d={at(0.2)}>З はキリル文字（数字の 3 ではない）</Label>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.35)} size={40} style={mono0}>
          "hi"
        </Box>
        <Arrow d={at(0.38)} />
        <Cells values={[104, 105]} d={at(0.4)} size={36} hot={[0]} />
        <Label d={at(0.45)}>0 番目は h でなく 104</Label>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.7)} size={44}>
        思わぬ値を返す前に、コンパイルで止める
      </Sticker>
    </Center>
  );
};

const Three = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["バイト（u8）", "18", "[224, 164, 168, 224, 164, 174, …]", 0.1],
    ["char", "6", "['न', 'म', 'स', '्', 'त', 'े']", 0.3],
    ["書記素クラスタ", "4", '["न", "म", "स्", "ते"]', 0.5],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        नमस्ते
      </Title>
      <Gap h={40} />
      <Col gap={24}>
        {rows.map(([k, n, v, d]) => (
          <Row key={k} gap={24}>
            <Box d={at(d)} hot={d === 0.5} size={32} style={{ minWidth: 320, textAlign: "center", padding: "12px 20px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.02)} size={44} color={C.fire}>
              {n}
            </Title>
            <Box d={at(d + 0.04)} size={30} style={{ ...mono0, padding: "12px 20px" }}>
              {v}
            </Box>
          </Row>
        ))}
      </Col>
      <Gap h={30} />
      <Label d={at(0.7)}>人が数える「4 文字」は、書記素クラスタ</Label>
    </Center>
  );
};

/* ---------- 4. 切る・回す ---------- */

const Ch4 = () => <ChapterCard no="4" title="範囲で切る・chars と bytes" sub="何を取り出すか、はっきり" />;

const Slice = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={30}>
        <CodePanel snippet={K.SLICE} highlight={[358]} at={at(0.05)} fontSize={36} width={900} />
        <Terminal lines={run("slice")} at={at(0.5)} perLine={at(0.04)} fontSize={30} width={900} title="Terminal（手元で s を表示）" hot={/^Зд$/} />
      </Col>
      <Col gap={20} center>
        <Label d={at(0.25)}>先頭の 4 バイト</Label>
        <Cells values={[208, 151, 208, 180, 209]} d={at(0.28)} size={30} hot={[0, 1, 2, 3]} index />
        <Gap h={20} />
        <Row gap={20}>
          <Box d={at(0.6)} hot size={36}>
            З
          </Box>
          <Box d={at(0.62)} hot size={36}>
            д
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const NotBoundary = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.NOTB} highlight={[4]} at={at(0.04)} fontSize={36} width={1100} />
      <Gap h={30} />
      <Terminal lines={only(L("notboundary"), /^\$|Running|panicked|end byte|note: run/)} at={at(0.2)} perLine={at(0.04)} fontSize={28} width={1500} bad={/panicked|end byte/} />
      <Gap h={30} />
      <Ok d={at(0.65)} ok={false} size={34}>
        文字の途中で切ると、パニック
      </Ok>
    </Center>
  );
};

const Chars = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CHARS} highlight={[388]} at={at(0.05)} fontSize={40} width={900} />
      <Col gap={24}>
        <Terminal lines={run("chars")} at={at(0.3)} perLine={at(0.05)} fontSize={30} width={620} title="Terminal（手元で main に入れた）" hot={/^[Зд]$/} />
        <Box d={at(0.55)} hot size={34}>
          <Code>char</Code> を 1 つずつ
        </Box>
      </Col>
    </Center>
  );
};

const Bytes = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.BYTES} highlight={[404]} at={at(0.05)} fontSize={40} width={900} />
      <Col gap={24}>
        <Terminal lines={run("bytes")} at={at(0.2)} perLine={at(0.04)} fontSize={30} width={620} title="Terminal（手元で main に入れた）" hot={/^\d+$/} />
        <Box d={at(0.5)} size={30}>
          書記素クラスタは標準ライブラリにない
        </Box>
        <Box d={at(0.7)} hot size={30} style={mono0}>
          crates.io
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["String::from", "作る（to_string・String::new も）", 0.02],
    ["push_str / + / format!", "足す（+ は左をムーブ）", 0.18],
    ["s[0]", "使えない（中身はバイト）", 0.4],
    ["&s[0..4]", "範囲で切る（文字の途中はパニック）", 0.55],
    ["chars / bytes", "何を取り出すかをはっきり", 0.72],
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
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        中身は UTF-8 のバイトの並び
      </Box>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40}>
          З
        </Box>
        <Arrow d={at(0.33)} />
        <Cells values={[208, 151]} d={at(0.36)} size={36} />
        <Label d={at(0.4)}>1 文字 ≠ 1 バイト</Label>
      </Row>
      <Gap h={40} />
      <Label d={at(0.65)}>思わぬ値を返す前に、コンパイルで止める</Label>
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
        次回：ハッシュマップでキーと値をしまう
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
  l811: L811,
  l812: L812,
  l814: L814,
  ch2: Ch2,
  l815: L815,
  l816: L816,
  l817: L817,
  l818: L818,
  add: Add,
  s1moved: S1Moved,
  format: Format,
  ch3: Ch3,
  l819: L819,
  len: Len,
  why: Why,
  three: Three,
  ch4: Ch4,
  slice: Slice,
  notboundary: NotBoundary,
  chars: Chars,
  bytes: Bytes,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
