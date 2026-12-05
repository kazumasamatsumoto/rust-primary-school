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

/** 生きる範囲を横の棒で見せる */
const Bar: React.FC<{ label: React.ReactNode; d: number; from: number; to: number; color?: string }> = ({ label, d, from: a, to: b, color = C.fn }) => {
  const f = useCurrentFrame();
  const s = pop(f, d);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ ...mono0, fontSize: 36, color: C.text, width: 260, textAlign: "right" }}>{label}</div>
      <div style={{ position: "relative", width: 1000, height: 54 }}>
        <div style={{ position: "absolute", left: a * 1000, width: (b - a) * 1000 * s, height: 54, background: color, borderRadius: 14, opacity: s }} />
      </div>
    </div>
  );
};


/** n 番目の「$ コマンド」と、running から下（Doc-tests より前。RUST_BACKTRACE の案内と最後の error 行は飛ばす） */
const testB = (k: keyof typeof LOGS, n = 0) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /^running/.test(x));
  const j = l.findIndex((x) => /Doc-tests/.test(x));
  return [l[0], ...l.slice(i, j < 0 ? undefined : j)].filter((x) => !/RUST_BACKTRACE|^error: test failed/.test(x));
};

/** 失敗の出力を短く: 「$」・各テストの結果・パニックの中身・最後の結果だけ（長い行は折り返す） */
const brief = (k: keyof typeof LOGS, max = 110) =>
  wrap(testB(k).filter((x) => !/^running|^failures:|^---- |^    tests::/.test(x)), max);

/** n 番目の「$ コマンド」と、running から下（Doc-tests より前。警告・RUST_BACKTRACE の案内・最後の error 行は飛ばす） */
const runT = (k: keyof typeof LOGS) => testB(k, 0);

/** ファイルの並び（フォルダは字下げ） */
const Tree: React.FC<{ items: [string, number, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.05, size = 36 }) => (
  <Col gap={14}>
    {items.map(([name, depth, hot], i) => (
      <div key={name + depth} style={{ marginLeft: depth * 60 }}>
        <File d={d + i * step} hot={hot} size={size}>
          {name}
        </File>
      </div>
    ))}
  </Col>
);

/** 節の見出し（Running と Doc-tests）と、各テストの行だけ */
const heads = (k: keyof typeof LOGS) => only(B(k, 0), /^\$|Running|Doc-tests|^test |^running 0/);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={14}>
        {Array.from({ length: 9 }, (_, i) => (
          <Box key={i} d={at(0.02 + i * 0.03)} size={30} style={{ padding: "16px 22px" }}>
            #[test]
          </Box>
        ))}
      </Row>
      <Gap h={50} />
      <Box d={at(0.3)} size={44} style={mono0}>
        $ cargo test
      </Box>
      <Gap h={50} />
      <Sticker delay={at(0.65)} size={52} color={C.red}>
        どこに書けばいい？
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        テストは
        <br />
        <span style={{ color: C.fire }}>どこに、どう置く？</span>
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
        第 11 章 Test Organization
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

/* ---------- 1. 2 種類のテスト ---------- */

const Ch1 = () => <ChapterCard no="1" title="2 種類のテスト" sub="unit tests / integration tests" />;

const Kind: React.FC<{ d: number; name: string; en: string; rows: string[]; color: string }> = ({ d, name, en, rows, color }) => {
  const at = useAt();
  return (
    <Frame d={d} color={color} title={en}>
      <Title d={d} size={56}>
        {name}
      </Title>
      <Gap h={24} />
      <Col gap={16}>
        {rows.map((r, i) => (
          <Box key={r} d={d + at(0.06) * (i + 1)} size={32} style={{ minWidth: 640 }}>
            {r}
          </Box>
        ))}
      </Col>
    </Frame>
  );
};

const Kinds = () => {
  const at = useAt();
  return (
    <Center row>
      <Kind d={at(0.03)} name="単体テスト" en="unit tests" color={C.gold} rows={["小さく、的を絞る", "1 つのモジュールだけ"]} />
      <Kind d={at(0.4)} name="統合テスト" en="integration tests" color={C.fn} rows={["ライブラリの外から", "ほかのコードと同じ使い方"]} />
    </Center>
  );
};

const Both = () => {
  const at = useAt();
  return (
    <Center row>
      <Kind d={at(0.03)} name="単体テスト" en="unit tests" color={C.gold} rows={["非公開の関数も試せる", "1 つのモジュールずつ"]} />
      <Kind d={at(0.35)} name="統合テスト" en="integration tests" color={C.fn} rows={["公開したもの（pub）だけ", "いくつものモジュールを一緒に"]} />
    </Center>
  );
};

/* ---------- 2. 単体テスト ---------- */

const Ch2 = () => <ChapterCard no="2" title="単体テスト" sub="#[cfg(test)] mod tests" />;

const UnitWhere = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.03)} color={C.gold} title="src/lib.rs">
        <Col gap={16}>
          <Box d={at(0.1)} size={36} style={{ ...mono0, minWidth: 700 }}>
            pub fn add(…) {"{ … }"}
          </Box>
          <Box d={at(0.4)} hot size={36} style={{ ...mono0, minWidth: 700 }}>
            mod tests {"{ … }"}
          </Box>
        </Col>
      </Frame>
      <Gap h={30} />
      <Label d={at(0.45)}>試すコードと同じファイルに、tests というモジュール</Label>
    </Center>
  );
};

const L1101 = () => {
  const at = useAt();
  return (
    <Center row pb={270}>
      <CodePanel snippet={K.L1101} steps={[{ lines: [6], at: at(0.1) }, { lines: [5], at: at(0.6) }]} fontSize={27} width={900} maxLines={14} />
      <Col gap={24}>
        <Box d={at(0.12)} size={36} style={mono0}>
          mod tests
        </Box>
        <Box d={at(0.6)} hot size={36} style={mono0}>
          #[cfg(test)]
        </Box>
        <Label d={at(0.63)}>モジュールの上に付ける</Label>
      </Col>
    </Center>
  );
};

const Cfg = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const part = (t: string, color: string, d: number) => <span style={{ color, opacity: pop(f, d) }}>{t}</span>;
  return (
    <Center>
      <div style={{ ...mono0, fontSize: 90 }}>
        {part("#[", C.dim, at(0.02))}
        {part("cfg", C.gold, at(0.02))}
        {part("(", C.dim, at(0.02))}
        {part("test", C.fn, at(0.35))}
        {part(")]", C.dim, at(0.02))}
      </div>
      <Gap h={50} />
      <Row gap={50}>
        <Col gap={14} center>
          <Box d={at(0.08)} hot size={36} style={mono0}>
            cfg
          </Box>
          <Label d={at(0.12)}>configuration（設定）</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.38)} size={36} style={mono0}>
            test
          </Box>
          <Label d={at(0.42)}>テストのときの設定</Label>
        </Col>
      </Row>
      <Gap h={40} />
      <Box d={at(0.7)} size={38}>
        <span style={mono0}>cargo test</span> のときだけコンパイル
      </Box>
      <Gap h={16} />
      <Label d={at(0.8)}>cargo build には入らない → 時間と大きさの節約</Label>
    </Center>
  );
};

const Private = () => {
  const at = useAt();
  return (
    <Center row pb={290}>
      <CodePanel snippet={K.L1112} steps={[{ lines: [5, 6, 7], at: at(0.08) }, { lines: [15], at: at(0.6) }]} fontSize={21} width={900} maxLines={18} />
      <Col gap={24}>
        <Box d={at(0.1)} size={34} style={mono0}>
          fn internal_adder
        </Box>
        <Label d={at(0.2)}>pub が無い → 非公開</Label>
        <Ok d={at(0.6)} ok size={32}>
          テストから呼べる
        </Ok>
      </Col>
    </Center>
  );
};

const Super = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.03)} color={C.gold} title="src/lib.rs（親）">
        <Col gap={16}>
          <Box d={at(0.08)} size={34} style={{ ...mono0, minWidth: 760 }}>
            pub fn add_two
          </Box>
          <Box d={at(0.12)} hot size={34} style={{ ...mono0, minWidth: 760 }}>
            fn internal_adder
          </Box>
          <Frame d={at(0.25)} color={C.fn} title="mod tests（子）">
            <Box d={at(0.6)} hot size={34} style={mono0}>
              use super::*;
            </Box>
          </Frame>
        </Col>
      </Frame>
      <Gap h={24} />
      <Label d={at(0.65)}>super は親のモジュール。* で全部を持ち込む</Label>
    </Center>
  );
};

const L1112Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(B("l1112", 0), /^\$|Running|^running|^test |Doc-tests/)} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1720} hot={/internal \.\.\. ok|^test result: ok\. 1 passed/} />
      <Gap h={30} />
      <Label d={at(0.5)}>非公開の関数を直接試すかは、考え方しだい。Rust はどちらもできる</Label>
    </Center>
  );
};

/* ---------- 3. 統合テスト ---------- */

const Ch3 = () => <ChapterCard no="3" title="統合テスト" sub="tests/" />;

const TestsDir = () => {
  const at = useAt();
  return (
    <Center row pb={260}>
      <Tree
        items={[
          ["adder/", 0],
          ["Cargo.toml", 1],
          ["src/", 1],
          ["lib.rs", 2],
          ["tests/", 1, true],
          ["integration_test.rs", 2, true],
        ]}
        d={at(0.03)}
        step={0.06}
        size={28}
      />
      <Col gap={24}>
        <Box d={at(0.4)} hot size={36}>
          src の隣に tests
        </Box>
        <Label d={at(0.6)}>Cargo がここを探す</Label>
      </Col>
    </Center>
  );
};

const L1113 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1113} steps={[{ lines: [1], at: at(0.25) }, { lines: [3], at: at(0.7) }]} fontSize={34} width={900} />
      <Col gap={24}>
        <Box d={at(0.05)} size={34}>
          1 ファイル = 1 つのクレート
        </Box>
        <Box d={at(0.25)} hot size={34} style={mono0}>
          use adder::add_two;
        </Box>
        <Label d={at(0.3)}>ライブラリを持ち込む</Label>
        <Ok d={at(0.7)} ok={false} size={32}>
          <span style={mono0}>#[cfg(test)]</span> は要らない
        </Ok>
      </Col>
    </Center>
  );
};

const L1113Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={heads("l1113")} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1720} hot={/Running|Doc-tests/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.5)} hot size={32}>
          ① 単体テスト
        </Box>
        <Box d={at(0.6)} hot size={32}>
          ② 統合テスト
        </Box>
        <Box d={at(0.7)} hot size={32}>
          ③ ドキュメントのテスト
        </Box>
      </Row>
    </Center>
  );
};

const Sections = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.03)} ok={false} size={36}>
          単体テスト
        </Ok>
        <Arrow d={at(0.1)} />
        <Box d={at(0.15)} size={36} style={{ opacity: 0.35 }}>
          統合テスト
        </Box>
        <Arrow d={at(0.18)} />
        <Box d={at(0.2)} size={36} style={{ opacity: 0.35 }}>
          ドキュメントのテスト
        </Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.25)}>失敗した節の後ろは、動かない</Label>
      <Gap h={40} />
      <Box d={at(0.6)} size={34}>
        手元で単体テストを失敗させたら、統合テストの節は出なかった
      </Box>
    </Center>
  );
};

const OnlyInt = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("onlyint", 0)} at={at(0.25)} perLine={at(0.05)} fontSize={30} width={1720} hot={/--test integration_test|^test it_adds_two/} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.04)} size={34}>
          ファイルごとに 1 つの節
        </Box>
        <Box d={at(0.6)} hot size={34} style={mono0}>
          --test ファイルの名前
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 共通のコード ---------- */

const Ch4 = () => <ChapterCard no="4" title="テストで使う共通のコード" sub="tests/common/mod.rs" />;

const Common = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <File d={at(0.03)} size={36}>
          tests/
        </File>
        <File d={at(0.1)} hot size={36}>
          common.rs
        </File>
        <File d={at(0.16)} size={36}>
          integration_test.rs
        </File>
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.COMMON} at={at(0.3)} highlight={[1]} fontSize={34} width={1500} />
      <Gap h={24} />
      <Label d={at(0.5)}>いくつものテストで使う下準備</Label>
    </Center>
  );
};

const CommonRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={heads("common")} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1720} hot={/tests\/common\.rs|^running 0 tests/} />
      <Gap h={24} />
      <Label d={at(0.65)}>テストが 1 つもない common の節が出た</Label>
    </Center>
  );
};

const ModRs = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        <File d={at(0.03)} size={36}>
          tests/
        </File>
        <File d={at(0.1)} hot size={36}>
          common/mod.rs
        </File>
        <File d={at(0.16)} size={36}>
          integration_test.rs
        </File>
      </Row>
      <Gap h={16} />
      <Label d={at(0.35)}>Rust が分かる、古いほうの名前の付け方</Label>
      <Gap h={30} />
      <CodePanel snippet={K.MODRS} at={at(0.2)} fontSize={34} width={1500} />
      <Gap h={24} />
      <Box d={at(0.65)} hot size={32}>
        フォルダの中のファイルは、別のクレートにならない
      </Box>
    </Center>
  );
};

const UseCommon = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.FIX} steps={[{ lines: [3], at: at(0.08) }, { lines: [7], at: at(0.3) }]} fontSize={34} width={900} maxLines={11} />
      <Col gap={24}>
        <Box d={at(0.1)} hot size={36} style={mono0}>
          mod common;
        </Box>
        <Box d={at(0.32)} size={36} style={mono0}>
          common::setup();
        </Box>
        <Label d={at(0.6)}>モジュールの宣言と同じ書き方</Label>
      </Col>
    </Center>
  );
};

const FixedRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={heads("fixed")} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1720} hot={/Running/} />
      <Gap h={24} />
      <Ok d={at(0.6)} ok size={34}>
        common の節は消えた
      </Ok>
    </Center>
  );
};

/* ---------- 5. バイナリクレート ---------- */

const Ch5 = () => <ChapterCard no="5" title="バイナリクレートのとき" sub="src/main.rs と src/lib.rs" />;

const Binary = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <File d={at(0.03)} size={38}>
          src/main.rs だけ
        </File>
        <Arrow d={at(0.25)} />
        <File d={at(0.2)} size={38}>
          tests/…
        </File>
      </Row>
      <Gap h={24} />
      <Ok d={at(0.3)} ok={false} size={34}>
        use で関数を持ち込めない
      </Ok>
      <Gap h={50} />
      <Box d={at(0.65)} hot size={36}>
        関数を外に出せるのは、ライブラリクレートだけ
      </Box>
    </Center>
  );
};

const MainLib = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <File d={at(0.03)} size={38}>
            src/main.rs
          </File>
          <Label d={at(0.06)}>短く。lib.rs を呼ぶだけ</Label>
        </Col>
        <Arrow d={at(0.1)} />
        <Col gap={16} center>
          <File d={at(0.15)} hot size={38}>
            src/lib.rs
          </File>
          <Label d={at(0.18)}>中身はこっち</Label>
        </Col>
        <Arrow d={at(0.35)} />
        <Col gap={16} center>
          <File d={at(0.4)} size={38}>
            tests/
          </File>
          <Label d={at(0.43)}>use で試せる</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.7)}>lib.rs が動けば、main.rs の少しのコードも動く</Label>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["src/lib.rs", "単体テスト（#[cfg(test)] mod tests）", 0.02],
    ["tests/*.rs", "統合テスト（1 ファイル = 1 クレート）", 0.3],
    ["tests/common/mod.rs", "テストで使う共通のコード", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 520, textAlign: "center", padding: "12px 24px" }}>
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
    ["① 単体テスト", "src の #[cfg(test)] mod tests に", 0.1],
    ["② 統合テスト", "src の隣の tests フォルダに", 0.45],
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
            <Box d={at(d)} hot size={36} style={{ minWidth: 330, textAlign: "left", padding: "14px 24px" }}>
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
        The Rust Programming Language 第 11 章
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
        次回：コマンドライン引数を受け取る（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  kinds: Kinds,
  both: Both,
  ch2: Ch2,
  unitwhere: UnitWhere,
  l1101: L1101,
  cfg: Cfg,
  private: Private,
  super: Super,
  l1112run: L1112Run,
  ch3: Ch3,
  testsdir: TestsDir,
  l1113: L1113,
  l1113run: L1113Run,
  sections: Sections,
  onlyint: OnlyInt,
  ch4: Ch4,
  common: Common,
  commonrun: CommonRun,
  modrs: ModRs,
  usecommon: UseCommon,
  fixedrun: FixedRun,
  ch5: Ch5,
  binary: Binary,
  mainlib: MainLib,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
