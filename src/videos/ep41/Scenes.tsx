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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.SHIRT} steps={[{ lines: [13], at: at(0.08) }]} fontSize={32} width={1500} maxLines={6} />
      <Gap h={50} />
      <Box d={at(0.35)} hot size={56} style={mono0}>
        || self.most_stocked()
      </Box>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        関数にはできなくて
        <br />
        <span style={{ color: C.fire }}>クロージャにできることは？</span>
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
        第 13 章 Closures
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

/* ---------- 1. クロージャとは ---------- */

const Ch1 = () => <ChapterCard no="1" title="クロージャとは" sub="closures" />;

const What = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={56}>
        名前のない関数
      </Box>
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.3)} ok size={36}>
          変数に入れられる
        </Ok>
        <Ok d={at(0.4)} ok size={36}>
          引数として渡せる
        </Ok>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.65)} size={36}>
          ここで作る
        </Box>
        <Arrow d={at(0.7)} />
        <Box d={at(0.75)} size={36}>
          別の場所で呼ぶ
        </Box>
      </Row>
    </Center>
  );
};

const Shirt = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.SHIRT} steps={[{ lines: [2, 3, 4, 5], at: at(0.05) }, { lines: [7, 8, 9], at: at(0.3) }]} fontSize={28} width={1050} maxLines={12} />
      <Col gap={24}>
        <Box d={at(0.35)} size={32}>
          好きな色がある
        </Box>
        <Arrow d={at(0.45)} down />
        <Box d={at(0.5)} hot size={32}>
          その色
        </Box>
        <Box d={at(0.65)} size={32}>
          好きな色がない
        </Box>
        <Arrow d={at(0.72)} down />
        <Box d={at(0.76)} hot size={32}>
          在庫のいちばん多い色
        </Box>
      </Col>
    </Center>
  );
};

const Unwrap = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.SHIRT} steps={[{ lines: [12, 13, 14], at: at(0.05) }]} fontSize={30} width={1500} maxLines={6} />
      <Gap h={40} />
      <Col gap={22}>
        <Row gap={30}>
          <Box d={at(0.35)} size={34} style={{ ...mono0, minWidth: 260, textAlign: "center" }}>
            Some(x)
          </Box>
          <Arrow d={at(0.38)} />
          <Box d={at(0.41)} size={34}>
            中の値を返す
          </Box>
        </Row>
        <Row gap={30}>
          <Box d={at(0.62)} size={34} style={{ ...mono0, minWidth: 260, textAlign: "center" }}>
            None
          </Box>
          <Arrow d={at(0.65)} />
          <Box d={at(0.68)} hot size={34}>
            クロージャを呼んで、その値を返す
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const Pipes = () => {
  const at = useAt();
  return (
    <Center>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
        <Col gap={20} center>
          <Box d={at(0.02)} hot size={64} style={mono0}>
            ||
          </Box>
          <Label d={at(0.1)}>引数（ここは空）</Label>
        </Col>
        <div style={{ width: 30 }} />
        <Col gap={20} center>
          <Box d={at(0.5)} size={64} style={mono0}>
            self.most_stocked()
          </Box>
          <Label d={at(0.55)}>本体</Label>
        </Col>
      </div>
      <Gap h={60} />
      <Label d={at(0.75)}>縦棒 2 本の間に引数を書く</Label>
    </Center>
  );
};

const Run1 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={L("l1301")} at={at(0.04)} perLine={at(0.04)} fontSize={36} width={1400} hot={/^The user/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.4)} size={34}>
          <Code>Some(Red)</Code> → 赤
        </Box>
        <Box d={at(0.6)} hot size={34}>
          <Code>None</Code> → 在庫の多い青
        </Box>
      </Row>
    </Center>
  );
};

const Capture = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.02)} hot size={44} style={mono0}>
          || self.most_stocked()
        </Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} size={40}>
          <Code>self</Code> への参照を取り込む
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Ok d={at(0.5)} ok size={36}>
          クロージャ：取り込める
        </Ok>
        <Ok d={at(0.62)} ok={false} size={36}>
          関数：取り込めない
        </Ok>
      </Row>
    </Center>
  );
};

/* ---------- 2. 型は推論される ---------- */

const Ch2 = () => <ChapterCard no="2" title="型は推論される" sub="type inference" />;

const Annot = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Row gap={30}>
        <Box d={at(0.02)} size={34}>
          たいてい推論
        </Box>
        <Box d={at(0.2)} size={34}>
          書いてもいい
        </Box>
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.L1302} steps={[{ lines: [6], at: at(0.45) }]} fontSize={34} width={1300} />
    </Center>
  );
};

const V1V4 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.V1V4} steps={[{ lines: [132], at: at(0.04) }, { lines: [133], at: at(0.2) }, { lines: [134], at: at(0.42) }, { lines: [135], at: at(0.62) }]} fontSize={40} width={1500} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.04)} size={30}>関数</Box>
        <Box d={at(0.2)} size={30}>型を全部書く</Box>
        <Box d={at(0.42)} size={30}>型を省く</Box>
        <Box d={at(0.62)} size={30}>波かっこも省く</Box>
      </Row>
    </Center>
  );
};

const L1303 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1303} steps={[{ lines: [3], at: at(0.1) }, { lines: [5], at: at(0.4) }, { lines: [6], at: at(0.7) }]} fontSize={32} width={1100} />
      <Col gap={24}>
        <Box d={at(0.1)} size={34} style={mono0}>
          |x| x
        </Box>
        <Box d={at(0.4)} hot size={34}>
          ① <Code>String</Code>
        </Box>
        <Box d={at(0.7)} size={34} style={{ borderColor: C.red }}>
          ② 整数の <Code>5</Code>
        </Box>
      </Col>
    </Center>
  );
};

const Err1303 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={pick("l1303", [0, 2, 3, 4, 5, 6, 10, 11, 12, 13])} at={at(0.02)} perLine={at(0.02)} fontSize={28} width={1600} bad={/expected `String`, found integer/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.45)} hot size={32}>
          最初の呼び出しで <Code>String</Code> に決まる
        </Box>
        <Box d={at(0.7)} size={32}>
          そのまま固定
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. 取り込み方は 3 つ ---------- */

const Ch3 = () => <ChapterCard no="3" title="取り込み方は 3 つ" sub="borrow / borrow mut / move" />;

const Three = () => {
  const at = useAt();
  const items: [string, string, number][] = [
    ["不変の借用", "&", 0.05],
    ["可変の借用", "&mut", 0.18],
    ["所有権を奪う", "move", 0.31],
  ];
  return (
    <Center>
      <Row gap={30}>
        {items.map(([k, v, d]) => (
          <Col key={k} gap={16} center>
            <Box d={at(d)} hot size={40}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40} color={C.fn}>
              <span style={mono0}>{v}</span>
            </Title>
          </Col>
        ))}
      </Row>
      <Gap h={60} />
      <Label d={at(0.65)}>どれになるかは、本体の中身で決まる</Label>
    </Center>
  );
};

const L1304 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1304} steps={[{ lines: [5], at: at(0.05) }, { lines: [8], at: at(0.35) }]} fontSize={26} width={960} />
      <Col gap={20}>
        <Terminal lines={pick("l1304", [0, ...range(3, 8)])} at={at(0.5)} perLine={at(0.03)} fontSize={26} width={760} hot={/^(Before|From|After)/} />
        <Box d={at(0.6)} hot size={30}>
          不変の参照は、いくつあってもいい
        </Box>
      </Col>
    </Center>
  );
};

const L1305 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1305} steps={[{ lines: [5], at: at(0.1) }]} fontSize={32} width={1400} />
      <Gap h={40} />
      <Box d={at(0.5)} hot size={36}>
        <Code>list.push(7)</Code> → 可変の参照を取り込む
      </Box>
    </Center>
  );
};

const Run1305 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1305} steps={[{ lines: [6], at: at(0.05) }, { lines: [8], at: at(0.6) }]} fontSize={26} width={960} />
      <Col gap={20}>
        <Box d={at(0.05)} size={30} style={{ borderColor: C.red }}>
          ここに <Code>println!</Code> は置けない
        </Box>
        <Terminal lines={pick("l1305", [0, ...range(3, 6)])} at={at(0.6)} perLine={at(0.04)} fontSize={26} width={760} hot={/^(Before|After)/} />
      </Col>
    </Center>
  );
};

const Move = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.L1306} steps={[{ lines: [7], at: at(0.08) }]} fontSize={28} width={1400} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.3)} hot size={34}>
          <Code>move</Code> → 所有権を奪う
        </Box>
        <Box d={at(0.65)} size={34}>
          新しいスレッドに渡すとき
        </Box>
      </Row>
    </Center>
  );
};

const WhyMove = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Row gap={30}>
        <Box d={at(0.02)} size={34}>
          <Code>main</Code> が先に終わる
        </Box>
        <Arrow d={at(0.1)} />
        <Box d={at(0.14)} size={34}>
          <Code>list</Code> を捨てる
        </Box>
        <Arrow d={at(0.22)} />
        <Box d={at(0.26)} size={34} style={{ borderColor: C.red }}>
          参照が無効に
        </Box>
      </Row>
      <Gap h={40} />
      <Terminal lines={L("l1306")} at={at(0.55)} perLine={at(0.03)} fontSize={32} width={1300} hot={/^(Before|From)/} />
    </Center>
  );
};

/* ---------- 4. 3 つの Fn トレイト ---------- */

const Ch4 = () => <ChapterCard no="4" title="Fn トレイト" sub="FnOnce / FnMut / Fn" />;

const Traits = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["FnOnce", "1 回は呼べる（どのクロージャも）", 0.02],
    ["FnMut", "取り込んだ値を変えてもいい・何度でも", 0.33],
    ["Fn", "変えない・何度でも", 0.62],
  ];
  return (
    <Center>
      <Col gap={26}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ ...mono0, minWidth: 260, textAlign: "center" }}>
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

const UnwrapDef = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.UNWRAP} steps={[{ lines: [313], at: at(0.2) }, { lines: [317], at: at(0.55) }]} fontSize={28} width={1100} />
      <Col gap={20}>
        <Box d={at(0.2)} hot size={34} style={mono0}>
          F: FnOnce() -&gt; T
        </Box>
        <Arrow d={at(0.5)} down />
        <Box d={at(0.55)} size={32}>
          <Code>None</Code> のときに 1 回だけ
        </Box>
      </Col>
    </Center>
  );
};

const L1307 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1307} steps={[{ lines: [14], at: at(0.08) }]} fontSize={24} width={960} maxLines={13} />
      <Col gap={16}>
        <Terminal lines={pick("l1307", [0, ...range(15, 30)])} at={at(0.3)} perLine={at(0.015)} fontSize={20} width={640} hot={/width/} />
        <Label d={at(0.4)}>警告と Compiling などの行は省略</Label>
      </Col>
    </Center>
  );
};

const L1308 = () => {
  const at = useAt();
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1308} steps={[{ lines: [15], at: at(0.05) }, { lines: [18], at: at(0.3) }]} fontSize={26} width={1150} maxLines={13} />
      <Col gap={20}>
        <Box d={at(0.3)} hot size={32} style={mono0}>
          push(value)
        </Box>
        <Label d={at(0.35)}>value をベクタへ移す</Label>
        <Arrow d={at(0.6)} down />
        <Box d={at(0.65)} size={32} style={{ borderColor: C.red }}>
          2 回目には value がない
        </Box>
      </Col>
    </Center>
  );
};

const Err1308 = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal lines={pick("l1308", [0, 1, 2, 3, 4, 9, 10, 11, 12, 13])} at={at(0.02)} perLine={at(0.02)} fontSize={28} width={1600} bad={/^error|`value` is moved here/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} size={32}>
          このクロージャは <Code>FnOnce</Code> だけ
        </Box>
        <Box d={at(0.6)} hot size={32}>
          <Code>sort_by_key</Code> は <Code>FnMut</Code> を求める
        </Box>
      </Row>
    </Center>
  );
};

const L1309 = () => {
  const at = useAt();
  const log = L("l1309");
  const run = log.findIndex((l) => /Running/.test(l));
  return (
    <Center row pb={250}>
      <CodePanel snippet={K.L1309} steps={[{ lines: [14, 15, 16, 17, 18], at: at(0.08) }]} fontSize={24} width={960} maxLines={16} />
      <Col gap={16}>
        <Terminal lines={[log[0], ...log.slice(run)]} at={at(0.4)} perLine={at(0.015)} fontSize={20} width={640} hot={/sorted in/} />
        <Box d={at(0.7)} hot size={30}>
          可変の参照 → <Code>FnMut</Code>
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["|x| x + 1", "名前のない関数・型は推論", 0.02],
    ["& / &mut / move", "取り込み方は 3 つ", 0.3],
    ["FnOnce / FnMut / Fn", "呼べる回数が決まる", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 500, textAlign: "center", padding: "12px 24px" }}>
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
  const rows: [string, React.ReactNode, number][] = [
    ["① 取り込む", "定義した場所の値を取り込める", 0.08],
    ["② 渡せる", <><Code>self</Code> への参照ごと、別の関数へ</>, 0.5],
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
            <Box d={at(d)} hot size={36} style={{ minWidth: 280, textAlign: "left", padding: "14px 24px" }}>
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

const Outro = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={44} color={C.dim}>
        教材
      </Title>
      <Gap h={16} />
      <Title d={at(0.05)} size={64}>
        The Rust Programming Language 第 13 章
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
        次回：イテレータ（第 13 章）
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
  shirt: Shirt,
  unwrap: Unwrap,
  pipes: Pipes,
  run1: Run1,
  capture: Capture,
  ch2: Ch2,
  annot: Annot,
  v1v4: V1V4,
  l1303: L1303,
  err1303: Err1303,
  ch3: Ch3,
  three: Three,
  l1304: L1304,
  l1305: L1305,
  run1305: Run1305,
  move: Move,
  whymove: WhyMove,
  ch4: Ch4,
  traits: Traits,
  unwrapdef: UnwrapDef,
  l1307: L1307,
  l1308: L1308,
  err1308: Err1308,
  l1309: L1309,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
