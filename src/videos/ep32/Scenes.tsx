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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.03)} size={40}>
          コードを直す
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.12)} size={40}>
          全部を手で動かす
        </Box>
        <Arrow d={at(0.16)} />
        <Box d={at(0.2)} size={40}>
          また直す…
        </Box>
      </Row>
      <Gap h={60} />
      <Box d={at(0.62)} hot size={44}>
        確かめる係も、コードで書ける
      </Box>
      <Gap h={30} />
      <Row gap={24}>
        <Label d={at(0.7)}>準備する</Label>
        <Label d={at(0.74)}>→ 動かす</Label>
        <Label d={at(0.78)}>→ 結果を確かめる</Label>
      </Row>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        書いたコードが正しく動くか
        <br />
        <span style={{ color: C.fire }}>Rust ではどうやって確かめる？</span>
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
        第 11 章 How to Write Tests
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

/* ---------- 1. テスト関数の形 ---------- */

const Ch1 = () => <ChapterCard no="1" title="テスト関数の形" sub="#[test]" />;

const L1101 = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={24}>
        <Terminal lines={only(B("new", 0), /^\$|Creating/)} at={at(0.02)} perLine={at(0.04)} fontSize={28} width={760} hot={/Creating/} />
        <Box d={at(0.6)} hot size={36} style={mono0}>
          #[test]
        </Box>
        <Label d={at(0.63)}>この印が付いた関数が、テスト</Label>
      </Col>
      <CodePanel snippet={K.L1101} steps={[{ lines: [1, 2, 3], at: at(0.3) }, { lines: [9, 10], at: at(0.6) }, { lines: [11, 12], at: at(0.8) }]} fontSize={24} width={900} maxLines={14} />
    </Center>
  );
};

const L1101Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={only(B("l1101", 0), /^\$|^running|^test |Doc-tests/)} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1600} hot={/it_works \.\.\. ok|^test result: ok\. 1 passed/} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={34} style={mono0}>
          tests::it_works ... ok
        </Box>
        <Box d={at(0.6)} size={34} style={mono0}>
          1 passed; 0 failed
        </Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.75)}>Doc-tests は、ドキュメントの中のコードのテスト（第 14 章）</Label>
    </Center>
  );
};

const L1103 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1103} steps={[{ lines: [9, 10], at: at(0.05) }, { lines: [15, 16, 17], at: at(0.25) }]} fontSize={34} width={960} />
      <Col gap={24}>
        <Box d={at(0.25)} size={34} style={mono0}>
          panic!(...)
        </Box>
        <Ok d={at(0.4)} ok={false} size={32}>
          パニックしたら、テストは失敗
        </Ok>
        <Label d={at(0.7)}>テストは、それぞれ新しいスレッドで動く</Label>
      </Col>
    </Center>
  );
};

const L1103Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={testB("l1103")} at={at(0.04)} perLine={at(0.04)} fontSize={26} width={1650} bad={/FAILED/} hot={/panicked at|^Make this/} />
    </Center>
  );
};

/* ---------- 2. assert! ---------- */

const Ch2 = () => <ChapterCard no="2" title="assert! で確かめる" sub="assert!(条件)" />;

const L1106 = () => {
  const at = useAt();
  return (
    <Center row pb={270}>
      <Col gap={16}>
        <CodePanel snippet={K.L1105} highlight={[9]} at={at(0.02)} fontSize={26} width={900} />
        <CodePanel snippet={K.L1106} steps={[{ lines: [29], at: at(0.1) }, { lines: [16], at: at(0.6) }]} fontSize={22} width={900} maxLines={9} />
      </Col>
      <Col gap={24}>
        <Ok d={at(0.12)} ok size={32}>
          true → 何もしない（通る）
        </Ok>
        <Ok d={at(0.3)} ok={false} size={32}>
          false → panic! する（失敗）
        </Ok>
        <Box d={at(0.6)} hot size={32} style={mono0}>
          use super::*;
        </Box>
        <Label d={at(0.63)}>外のモジュールのものを、全部使えるように</Label>
      </Col>
    </Center>
  );
};

const N02 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N02} highlight={[46]} at={at(0.05)} fontSize={26} width={880} maxLines={13} />
      <Col gap={24}>
        <Box d={at(0.3)} hot size={32} style={mono0}>
          !smaller.can_hold(&amp;larger)
        </Box>
        <Label d={at(0.33)}>false を ! で反転して true に</Label>
        <Terminal lines={wrap(testB("n02"), 48)} at={at(0.5)} perLine={at(0.03)} fontSize={22} width={860} hot={/\.\.\. ok/} />
      </Col>
    </Center>
  );
};

const N03 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.N03} highlight={[11]} at={at(0.05)} fontSize={30} width={1300} />
      <Gap h={24} />
      <Terminal lines={brief("n03")} at={at(0.3)} perLine={at(0.04)} fontSize={24} width={1650} bad={/FAILED/} hot={/^assertion failed/} />
    </Center>
  );
};

/* ---------- 3. assert_eq! と assert_ne! ---------- */

const Ch3 = () => <ChapterCard no="3" title="assert_eq! と assert_ne!" sub="等しい？ 等しくない？" />;

const L1107 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1107} steps={[{ lines: [1, 2, 3], at: at(0.05) }, { lines: [11, 12], at: at(0.3) }]} fontSize={26} width={880} maxLines={14} />
      <Col gap={24}>
        <Box d={at(0.3)} hot size={32} style={mono0}>
          assert_eq!(result, 4)
        </Box>
        <Label d={at(0.33)}>2 つが等しければ通る</Label>
        <Terminal lines={wrap(testB("l1107"), 48)} at={at(0.55)} perLine={at(0.03)} fontSize={22} width={820} hot={/\.\.\. ok/} />
      </Col>
    </Center>
  );
};

const N04 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.N04} highlight={[3]} at={at(0.05)} fontSize={36} width={1100} />
      <Gap h={24} />
      <Terminal lines={brief("n04")} at={at(0.2)} perLine={at(0.04)} fontSize={24} width={1650} bad={/FAILED/} hot={/^assertion|left: 5|right: 4/} />
    </Center>
  );
};

const LeftRight = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.03)} size={36} style={mono0}>
          assert_eq!(result, 4)
        </Box>
        <Title d={at(0.08)} size={48}>
          ＝
        </Title>
        <Box d={at(0.1)} size={36} style={mono0}>
          assert_eq!(4, result)
        </Box>
      </Row>
      <Gap h={20} />
      <Label d={at(0.15)}>expected / actual ではなく、left / right。順番は自由</Label>
      <Gap h={60} />
      <Box d={at(0.4)} hot size={40} style={mono0}>
        assert_ne!
      </Box>
      <Gap h={20} />
      <Row gap={24}>
        <Ok d={at(0.45)} ok size={32}>
          等しくなければ通る
        </Ok>
        <Ok d={at(0.5)} ok={false} size={32}>
          等しければ失敗
        </Ok>
      </Row>
      <Gap h={20} />
      <Label d={at(0.7)}>「何になるか」より「何にならないか」が分かるときに</Label>
    </Center>
  );
};

const Traits = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.03)} hot size={40} style={mono0}>
            PartialEq
          </Box>
          <Label d={at(0.06)}>== と != で比べる</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.25)} hot size={40} style={mono0}>
            Debug
          </Box>
          <Label d={at(0.28)}>失敗したとき、値を出す</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.5)}>数や標準ライブラリの型は、たいてい実装ずみ</Label>
      <Gap h={24} />
      <Box d={at(0.65)} size={38} style={mono0}>
        #[derive(PartialEq, Debug)]
      </Box>
      <Gap h={14} />
      <Label d={at(0.68)}>自分で作った構造体・列挙型に付ける</Label>
    </Center>
  );
};

/* ---------- 4. 失敗のメッセージ ---------- */

const Ch4 = () => <ChapterCard no="4" title="失敗のメッセージ" sub="assert!(条件, &quot;…{}…&quot;)" />;

const N05 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N05} steps={[{ lines: [1, 2, 3], at: at(0.05) }, { lines: [11, 12], at: at(0.5) }]} fontSize={26} width={900} maxLines={14} />
      <Col gap={24}>
        <Box d={at(0.05)} size={32} style={mono0}>
          Hello Carol!
        </Box>
        <Label d={at(0.25)}>Hello の部分は、変わるかもしれない</Label>
        <Box d={at(0.5)} hot size={32} style={mono0}>
          result.contains(&quot;Carol&quot;)
        </Box>
        <Label d={at(0.53)}>名前が入っているかだけ確かめる</Label>
        <Terminal lines={wrap(testB("n05"), 48)} at={at(0.6)} perLine={at(0.03)} fontSize={20} width={760} hot={/\.\.\. ok/} />
      </Col>
    </Center>
  );
};

const N06 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.N06} highlight={[3]} at={at(0.05)} fontSize={36} width={1100} />
      <Gap h={24} />
      <Terminal lines={brief("n06")} at={at(0.2)} perLine={at(0.04)} fontSize={24} width={1650} bad={/FAILED/} hot={/^assertion failed/} />
    </Center>
  );
};

const N07 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.N07} highlight={[15]} at={at(0.05)} fontSize={22} width={1300} />
      <Gap h={24} />
      <Terminal lines={brief("n07")} at={at(0.4)} perLine={at(0.04)} fontSize={22} width={1650} bad={/FAILED/} hot={/value was/} />
    </Center>
  );
};

/* ---------- 5. should_panic ---------- */

const Ch5 = () => <ChapterCard no="5" title="パニックを確かめる" sub="#[should_panic]" />;

const L1108 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.L1108A} highlight={[7, 8]} at={at(0.03)} fontSize={20} width={1500} />
      <Gap h={20} />
      <Row gap={30}>
        <CodePanel snippet={K.L1108B} highlight={[20]} at={at(0.3)} fontSize={22} width={620} />
        <Col gap={16}>
          <Row gap={20}>
            <Box d={at(0.3)} hot size={30} style={mono0}>
              #[should_panic]
            </Box>
            <Label d={at(0.33)}>パニックしたら通る</Label>
          </Row>
          <Terminal lines={only(testB("l1108"), /^\$|^test tests/)} at={at(0.55)} perLine={at(0.03)} fontSize={20} width={820} hot={/should panic \.\.\. ok/} />
        </Col>
      </Row>
    </Center>
  );
};

const N08 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.N08} highlight={[9]} at={at(0.05)} fontSize={20} width={1300} />
      <Gap h={24} />
      <Terminal lines={brief("n08")} at={at(0.35)} perLine={at(0.04)} fontSize={24} width={1650} bad={/FAILED/} hot={/did not panic/} />
    </Center>
  );
};

const L1109 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.L1109A} steps={[{ lines: [10, 11, 12], at: at(0.05) }, { lines: [14, 15, 16], at: at(0.45) }]} fontSize={20} width={1400} />
      <Gap h={20} />
      <Row gap={30}>
        <CodePanel snippet={K.L1109B} highlight={[29]} at={at(0.45)} fontSize={20} width={860} />
        <Col gap={20}>
          <Ok d={at(0.05)} ok={false} size={28}>
            should_panic だけだと、別の理由でも通る
          </Ok>
          <Box d={at(0.6)} hot size={28}>
            メッセージに、この文字列が入っているか
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const N09 = () => {
  const at = useAt();
  return (
    <Center pb={270}>
      <CodePanel snippet={K.N09} highlight={[10, 14]} at={at(0.05)} fontSize={20} width={1400} />
      <Gap h={14} />
      <Terminal lines={brief("n09").filter((x) => !/panicked at|^Guess value/.test(x))} at={at(0.25)} perLine={at(0.03)} fontSize={21} width={1650} bad={/FAILED/} hot={/did not contain|panic message|expected substring/} />
    </Center>
  );
};

/* ---------- 6. Result ---------- */

const Ch6 = () => <ChapterCard no="6" title="Result を返すテスト" sub="Result<(), String>" />;

const N10 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.N10} steps={[{ lines: [11], at: at(0.05) }, { lines: [14, 15], at: at(0.25) }, { lines: [16, 17], at: at(0.4) }]} fontSize={30} width={1000} />
      <Col gap={24}>
        <Ok d={at(0.25)} ok size={32}>
          通れば Ok(())
        </Ok>
        <Ok d={at(0.4)} ok={false} size={32}>
          だめなら Err(...)
        </Ok>
        <Box d={at(0.55)} hot size={32}>
          中で ? 演算子が使える
        </Box>
        <Terminal lines={wrap(testB("n10"), 46)} at={at(0.6)} perLine={at(0.025)} fontSize={20} width={720} hot={/\.\.\. ok/} />
      </Col>
    </Center>
  );
};

const ResultNote = () => {
  const at = useAt();
  return (
    <Center>
      <Ok d={at(0.05)} ok={false} size={40}>
        Result を返すテストに #[should_panic] は付けられない
      </Ok>
      <Gap h={60} />
      <Label d={at(0.45)}>Err になることを確かめるなら（? は使わずに）</Label>
      <Gap h={20} />
      <Box d={at(0.5)} hot size={44} style={mono0}>
        assert!(value.is_err())
      </Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["#[test]", "この印の関数を、cargo test が動かす", 0.02],
    ["assert!", "true なら通る", 0.2],
    ["assert_eq! / assert_ne!", "等しい・等しくない。値も出る", 0.3],
    ["#[should_panic]", "パニックしたら通る（expected で絞る）", 0.6],
  ];
  return (
    <Center>
      <Col gap={24}>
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
    ["① 書く", "確かめる関数を、コードで書く", 0.1],
    ["② 動かす", "cargo test で、まとめて動かす", 0.35],
    ["③ 見つける", "バグを入れると、すぐ失敗が見える", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ minWidth: 340, textAlign: "left", padding: "14px 24px" }}>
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
        次回：テストの動かし方（第 11 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l1101: L1101,
  l1101run: L1101Run,
  l1103: L1103,
  l1103run: L1103Run,
  ch2: Ch2,
  l1106: L1106,
  n02: N02,
  n03: N03,
  ch3: Ch3,
  l1107: L1107,
  n04: N04,
  leftright: LeftRight,
  traits: Traits,
  ch4: Ch4,
  n05: N05,
  n06: N06,
  n07: N07,
  ch5: Ch5,
  l1108: L1108,
  n08: N08,
  l1109: L1109,
  n09: N09,
  ch6: Ch6,
  n10: N10,
  resultnote: ResultNote,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
