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


/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const word = (t: string, d: number, color: string) => <span style={{ color, opacity: pop(f, d) }}>{t}</span>;
  return (
    <Center>
      <div style={{ ...mono0, fontSize: 80 }}>
        {word("$ minigrep ", at(0.02), C.text)}
        {word("needle ", at(0.18), C.gold)}
        {word("haystack", at(0.26), C.gold)}
      </div>
      <Gap h={30} />
      <Row gap={200}>
        <Arrow d={at(0.3)} down />
        <Arrow d={at(0.32)} down />
      </Row>
      <Gap h={20} />
      <Box d={at(0.4)} size={44}>
        後ろに並べた言葉（引数）
      </Box>
      <Gap h={50} />
      <Sticker delay={at(0.65)} size={52} color={C.red}>
        自分のプログラムで受け取りたい
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        プログラムに渡した引数は
        <br />
        <span style={{ color: C.fire }}>どうやって受け取る？</span>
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
        第 12 章 Accepting Command Line Arguments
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

/* ---------- 1. minigrep を作る ---------- */

const Ch1 = () => <ChapterCard no="1" title="minigrep を作る" sub="An I/O Project" />;

const Grep = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Box d={at(0.05)} size={36}>
            探す文字列
          </Box>
          <Box d={at(0.1)} size={36}>
            ファイルのパス
          </Box>
        </Col>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} hot size={52} style={mono0}>
          grep
        </Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} size={36}>
          文字列を含む行を出す
        </Box>
      </Row>
      <Gap h={50} />
      <Sticker delay={at(0.55)} size={40} color={C.fire}>
        その小さな版 minigrep を作る
      </Sticker>
    </Center>
  );
};

const Recap12 = () => {
  const at = useAt();
  const items: [string, string][] = [
    ["モジュール", "第 7 章"],
    ["ベクタと文字列", "第 8 章"],
    ["エラー処理", "第 9 章"],
    ["トレイトとライフタイム", "第 10 章"],
    ["テスト", "第 11 章"],
  ];
  return (
    <Center>
      <Col gap={18} center>
        {items.map(([k, v], i) => (
          <Row key={k} gap={24}>
            <Box d={at(0.04 + i * 0.08)} size={36} style={{ minWidth: 560, textAlign: "center", padding: "14px 28px" }}>
              {k}
            </Box>
            <div style={{ width: 130 }}>
              <Title d={at(0.06 + i * 0.08)} size={32} color={C.dim}>
                {v}
              </Title>
            </div>
          </Row>
        ))}
      </Col>
      <Gap h={36} />
      <Sticker delay={at(0.7)} size={40} color={C.fire}>
        1 つのプログラムで使う、復習の章
      </Sticker>
    </Center>
  );
};

const NewProj = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap(B("new", 0), 88)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1720} hot={/Creating/} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={40} style={mono0}>
          minigrep
        </Box>
        <Label d={at(0.45)}>もともとある grep と区別するための名前</Label>
      </Row>
    </Center>
  );
};

const DashDash = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const part = (t: string, color: string, d: number) => <span style={{ color, opacity: pop(f, d) }}>{t}</span>;
  return (
    <Center>
      <div style={{ ...mono0, fontSize: 60 }}>
        {part("$ cargo run ", C.text, at(0.02))}
        {part("-- ", C.fire, at(0.12))}
        {part("searchstring example-filename.txt", C.gold, at(0.3))}
      </div>
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.1)} hot size={36} style={mono0}>
            --
          </Box>
          <Label d={at(0.14)}>ここで区切る</Label>
        </Col>
        <Arrow d={at(0.32)} />
        <Col gap={14} center>
          <Box d={at(0.35)} size={36}>
            後ろは、自分のプログラムへの引数
          </Box>
          <Label d={at(0.4)}>cargo へのものではない</Label>
        </Col>
      </Row>
    </Center>
  );
};

const SelfMade = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.04)} size={38} style={{ opacity: 0.5 }}>
            crates.io のライブラリ
          </Box>
          <Label d={at(0.08)}>引数を扱うものもある</Label>
        </Col>
        <Arrow d={at(0.4)} />
        <Col gap={14} center>
          <Box d={at(0.45)} hot size={38}>
            自分で書く
          </Box>
          <Label d={at(0.5)}>学ぶために</Label>
        </Col>
      </Row>
    </Center>
  );
};

const TwoArgs = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.03)} size={48} style={mono0}>
        minigrep
      </Box>
      <Gap h={30} />
      <Row gap={200}>
        <Arrow d={at(0.2)} down />
        <Arrow d={at(0.22)} down />
      </Row>
      <Gap h={20} />
      <Row gap={40}>
        <Col gap={14} center>
          <Box d={at(0.4)} hot size={40}>
            探す文字列
          </Box>
          <Label d={at(0.44)}>1 つ目</Label>
        </Col>
        <Col gap={14} center>
          <Box d={at(0.5)} hot size={40}>
            ファイルのパス
          </Box>
          <Label d={at(0.54)}>2 つ目</Label>
        </Col>
      </Row>
      <Gap h={40} />
      <Label d={at(0.1)}>最初の仕事：2 つの引数を受け取る</Label>
    </Center>
  );
};

/* ---------- 2. 引数を読む ---------- */

const Ch2 = () => <ChapterCard no="2" title="引数を読む" sub="std::env::args" />;

const L1201 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1201} steps={[{ lines: [4], at: at(0.08) }, { lines: [5], at: at(0.65) }]} fontSize={34} width={1000} />
      <Col gap={24}>
        <Box d={at(0.1)} size={34} style={mono0}>
          env::args()
        </Box>
        <Box d={at(0.35)} size={34} style={mono0}>
          .collect()
        </Box>
        <Label d={at(0.38)}>ベクタにまとめる</Label>
        <Box d={at(0.65)} hot size={34} style={mono0}>
          dbg!(args)
        </Box>
      </Col>
    </Center>
  );
};

const Iter = () => {
  const at = useAt();
  const vals = ["値", "値", "値"];
  return (
    <Center>
      <Row gap={30}>
        <Col gap={14} center>
          <Box d={at(0.04)} size={40} style={mono0}>
            env::args()
          </Box>
          <Label d={at(0.08)}>イテレータ</Label>
        </Col>
        <Arrow d={at(0.12)} />
        <Row gap={14}>
          {vals.map((v, i) => (
            <Box key={i} d={at(0.15 + i * 0.06)} size={34} style={{ padding: "14px 22px" }}>
              {v}
            </Box>
          ))}
        </Row>
        <Arrow d={at(0.5)} />
        <Col gap={14} center>
          <Box d={at(0.55)} hot size={40} style={mono0}>
            .collect()
          </Box>
          <Label d={at(0.58)}>全部ベクタに集める</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Label d={at(0.3)}>イテレータ = 値を 1 つずつ順に出すもの（くわしくは第 13 章）</Label>
    </Center>
  );
};

const UseMod = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={16} center>
          <Ok d={at(0.04)} ok size={38}>
            <span style={mono0}>use std::env;</span>
          </Ok>
          <Box d={at(0.12)} size={34} style={mono0}>
            env::args()
          </Box>
          <Label d={at(0.5)}>どこの args か分かる</Label>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.25)} size={38} style={{ ...mono0, opacity: 0.55 }}>
            use std::env::args;
          </Box>
          <Box d={at(0.3)} size={34} style={{ ...mono0, opacity: 0.55 }}>
            args()
          </Box>
          <Label d={at(0.55)}>この中の関数と間違えやすい</Label>
        </Col>
      </Row>
      <Gap h={50} />
      <Box d={at(0.7)} hot size={34}>
        親のモジュールを持ち込めば、ほかの関数も使える
      </Box>
    </Center>
  );
};

const Annotate = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={40} style={mono0}>
          .collect()
        </Box>
        <Arrow d={at(0.1)} />
        <Row gap={20}>
          <Box d={at(0.14)} size={34} style={mono0}>
            Vec ？
          </Box>
          <Box d={at(0.2)} size={34}>
            ほかの入れ物 ？
          </Box>
        </Row>
      </Row>
      <Gap h={30} />
      <Label d={at(0.3)}>どの入れ物が欲しいか、Rust には分からない</Label>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={44} style={mono0}>
        let args: Vec&lt;String&gt; = …
      </Box>
    </Center>
  );
};

const Unicode = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.04)} size={40} style={mono0}>
            env::args
          </Box>
          <Label d={at(0.08)}>String を出す</Label>
          <Ok d={at(0.2)} ok={false} size={32}>
            正しくない Unicode でパニック
          </Ok>
        </Col>
        <Arrow d={at(0.5)} />
        <Col gap={16} center>
          <Box d={at(0.55)} hot size={40} style={mono0}>
            env::args_os
          </Box>
          <Label d={at(0.6)}>OsString を出す</Label>
          <Ok d={at(0.65)} ok size={32}>
            そういう引数も受けられる
          </Ok>
        </Col>
      </Row>
      <Gap h={40} />
      <Label d={at(0.8)}>この章では、扱いやすい env::args を使う</Label>
    </Center>
  );
};

/* ---------- 3. 動かしてみる ---------- */

const Ch3 = () => <ChapterCard no="3" title="動かしてみる" sub="dbg!(args)" />;

const Run0 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1201", 0)} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/args =|^\s+"|^\]/} />
      <Gap h={30} />
      <Box d={at(0.55)} hot size={36}>
        引数なしでも、1 つ入っている
      </Box>
    </Center>
  );
};

const DbgLine = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const part = (t: string, color: string, d: number) => <span style={{ color, opacity: pop(f, d) }}>{t}</span>;
  return (
    <Center>
      <div style={{ ...mono0, fontSize: 70 }}>
        {part("[", C.dim, at(0.02))}
        {part("src/main.rs", C.gold, at(0.1))}
        {part(":", C.dim, at(0.02))}
        {part("5", C.fn, at(0.25))}
        {part(":", C.dim, at(0.02))}
        {part("5", C.fire, at(0.32))}
        {part("] args = [", C.dim, at(0.02))}
      </div>
      <Gap h={50} />
      <Row gap={40}>
        <Box d={at(0.12)} hot size={34}>ファイル</Box>
        <Box d={at(0.27)} size={34} style={{ borderColor: C.fn }}>行</Box>
        <Box d={at(0.34)} size={34} style={{ borderColor: C.fire }}>列</Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.65)}>どこで出したかが、すぐ分かる</Label>
    </Center>
  );
};

const Run2 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1201", 1)} at={at(0.04)} perLine={at(0.05)} fontSize={34} width={1500} hot={/needle"|haystack"/} />
      <Gap h={30} />
      <Box d={at(0.55)} size={36}>
        渡した順に、後ろに並ぶ
      </Box>
    </Center>
  );
};

const ProgName = () => {
  const at = useAt();
  const items: [string, string, boolean][] = [
    ["\"target/debug/minigrep\"", "プログラムの名前", true],
    ["\"needle\"", "1 つ目の引数", false],
    ["\"haystack\"", "2 つ目の引数", false],
  ];
  return (
    <Center>
      <Col gap={20}>
        {items.map(([k, v, hot], i) => (
          <Row key={k} gap={30}>
            <Title d={at(0.03 + i * 0.05)} size={36} color={C.dim}>
              <span style={mono0}>[{i}]</span>
            </Title>
            <Box d={at(0.03 + i * 0.05)} hot={hot} size={34} style={{ ...mono0, minWidth: 620 }}>
              {k}
            </Box>
            <Title d={at(0.05 + i * 0.05)} size={36}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.35)}>C 言語と同じ。メッセージに名前を出すときに便利</Label>
      <Gap h={20} />
      <Box d={at(0.7)} size={34}>
        この章では使わない
      </Box>
    </Center>
  );
};

/* ---------- 4. 変数に入れる ---------- */

const Ch4 = () => <ChapterCard no="4" title="変数に入れる" sub="query と file_path" />;

const L1202 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L1202} steps={[{ lines: [6, 7], at: at(0.1) }, { lines: [9, 10], at: at(0.6) }]} fontSize={30} width={1000} maxLines={11} />
      <Col gap={24}>
        <Box d={at(0.12)} hot size={34} style={mono0}>
          query
        </Box>
        <Box d={at(0.2)} hot size={34} style={mono0}>
          file_path
        </Box>
        <Label d={at(0.62)}>確かめるために出す</Label>
      </Col>
    </Center>
  );
};

const Index = () => {
  const at = useAt();
  const rows: [string, string, number, boolean][] = [
    ["args[0]", "プログラムの名前（使わない）", 0.03, false],
    ["&args[1]", "query ＝ 探す文字列", 0.25, true],
    ["&args[2]", "file_path ＝ ファイルのパス", 0.4, true],
  ];
  return (
    <Center>
      <Col gap={24}>
        {rows.map(([k, v, d, hot]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot={hot} size={36} style={{ ...mono0, minWidth: 300, textAlign: "center", opacity: hot ? 1 : 0.55 }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
              {v}
            </Title>
          </Row>
        ))}
      </Col>
      <Gap h={40} />
      <Label d={at(0.7)}>&amp; を付けて、参照で持つ</Label>
    </Center>
  );
};

const L1202Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l1202", 0)} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1500} hot={/^Searching|^In file/} />
      <Gap h={30} />
      <Ok d={at(0.6)} ok size={36}>
        正しい変数に入った
      </Ok>
    </Center>
  );
};

const NoArgs = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap(B("noargs", 0), 80)} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1720} bad={/panicked|index out of bounds/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.45)} size={34}>
          長さ 1 のベクタで 1 番を取った
        </Box>
        <Box d={at(0.7)} hot size={34}>
          エラー処理は、あとで足す
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["cargo run -- …", "引数を渡す", 0.02],
    ["env::args().collect()", "Vec<String> にまとめる", 0.3],
    ["args[0]", "プログラムの名前", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={32} style={{ ...mono0, minWidth: 560, textAlign: "center", padding: "12px 24px" }}>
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
  const rows: [string, string, number][] = [
    ["① まとめる", "env::args().collect() で Vec<String> に", 0.1],
    ["② 取り出す", "&args[1] と &args[2]", 0.45],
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
            <Box d={at(d)} hot size={36} style={{ minWidth: 300, textAlign: "left", padding: "14px 24px" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={44}>
              <span style={mono0}>{v}</span>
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
        The Rust Programming Language 第 12 章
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
        次回：ファイルを読む（第 12 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  grep: Grep,
  recap12: Recap12,
  newproj: NewProj,
  twoargs: TwoArgs,
  dashdash: DashDash,
  selfmade: SelfMade,
  ch2: Ch2,
  l1201: L1201,
  iter: Iter,
  usemod: UseMod,
  annotate: Annotate,
  unicode: Unicode,
  ch3: Ch3,
  run0: Run0,
  dbgline: DbgLine,
  run2: Run2,
  progname: ProgName,
  ch4: Ch4,
  l1202: L1202,
  index: Index,
  l1202run: L1202Run,
  noargs: NoArgs,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
