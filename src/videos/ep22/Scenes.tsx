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

/** パスを :: でつないだ箱の列 */
const PathRow: React.FC<{ parts: string[]; d: number; step?: number; size?: number; hotLast?: boolean }> = ({ parts, d, step = 0.06, size = 40, hotLast = true }) => (
  <Row gap={10}>
    {parts.map((p, i) => (
      <Row key={i} gap={10}>
        {i > 0 && (
          <Title d={d + i * step} size={size + 6} color={C.fire}>
            <span style={mono0}>::</span>
          </Title>
        )}
        <Box d={d + i * step} hot={hotLast && i === parts.length - 1} size={size} style={mono0}>
          {p}
        </Box>
      </Row>
    ))}
  </Row>
);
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
      <div key={name} style={{ marginLeft: depth * 60 }}>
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
  return (
    <Center>
      <Frame d={at(0.02)} color={C.gold} title="src/lib.rs">
        <Col gap={16}>
          {["mod front_of_house { … }", "mod back_of_house { … }", "mod customer { … }"].map((m, i) => (
            <Box key={m} d={at(0.08 + i * 0.12)} size={36} style={{ ...mono0, minWidth: 640 }}>
              {m}
            </Box>
          ))}
        </Col>
      </Frame>
      <Gap h={30} />
      <Sticker delay={at(0.6)} size={52} color={C.red}>
        1 つのファイルが長い…
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        モジュールを
        <br />
        <span style={{ color: C.fire }}>別のファイルに分ける</span>には？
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
        第 7 章 Separating Modules into Different Files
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

/* ---------- 1. front_of_house を分ける ---------- */

const Ch1 = () => <ChapterCard no="1" title="front_of_house をファイルに分ける" sub="mod 名前; と宣言する" />;

const L717 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L717} highlight={[1, 2, 3, 4, 5]} at={at(0.2)} fontSize={32} width={1050} />
      <Col gap={24}>
        <Label d={at(0.04)}>出発点</Label>
        <File d={at(0.3)} hot size={36}>
          src/lib.rs
        </File>
        <Box d={at(0.6)} size={32}>
          クレートルート ＝<br />
          コンパイラが最初に読むファイル
        </Box>
      </Col>
    </Center>
  );
};

const L721 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L721} highlight={[1]} at={at(0.2)} fontSize={34} width={1000} />
      <Col gap={24}>
        <Label d={at(0.04)}>{"{ … } の中身を消す"}</Label>
        <Arrow d={at(0.15)} down />
        <Box d={at(0.2)} hot size={36} style={mono0}>
          mod front_of_house;
        </Box>
        <Box d={at(0.65)} size={30}>
          main.rs のクレートでも同じ
        </Box>
      </Col>
    </Center>
  );
};

const Err721 = () => {
  const at = useAt();
  const log = B("l721", 0);
  return (
    <Center>
      <Terminal lines={wrap(log.slice(0, 9), 80)} at={at(0.04)} perLine={at(0.03)} fontSize={28} width={1600} bad={/^error/} hot={/help:|create file/} />
    </Center>
  );
};

const L722 = () => {
  const at = useAt();
  return (
    <Center row>
      <Tree
        items={[
          ["src/lib.rs", 0],
          ["src/front_of_house.rs", 0, true],
        ]}
        d={at(0.04)}
        step={0.12}
      />
      <CodePanel snippet={K.L722} at={at(0.35)} fontSize={36} width={900} />
    </Center>
  );
};

const Build722 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...B("l722", 0), ...B("l722", 1)]} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1300} hot={/Finished/} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.45)} size={34} style={mono0}>
          mod front_of_house;
        </Box>
        <Arrow d={at(0.55)} />
        <Label d={at(0.58)}>同じ名前のファイルを探す</Label>
        <Arrow d={at(0.62)} />
        <Box d={at(0.66)} hot size={34} style={mono0}>
          front_of_house.rs
        </Box>
      </Row>
    </Center>
  );
};

const Once = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={16} center>
          <Label d={at(0.02)}>宣言する場所（1 回だけ）</Label>
          <Box d={at(0.05)} hot size={36} style={mono0}>
            mod front_of_house;
          </Box>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.45)}>ほかのファイルからは、パスで呼ぶ</Label>
          <PathRow parts={["crate", "front_of_house", "hosting"]} d={at(0.5)} step={0.04} size={32} />
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.3)} size={44}>
        mod で読み込むのは、モジュールツリーで 1 回
      </Sticker>
    </Center>
  );
};

const Include = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={30} center>
        <Ok d={at(0.04)} ok={false} size={44}>
          mod は include ではない
        </Ok>
        <Ok d={at(0.4)} ok size={44}>
          ファイルを、モジュールツリーの 1 か所に置く宣言
        </Ok>
      </Col>
    </Center>
  );
};

/* ---------- 2. hosting を分ける ---------- */

const Ch2 = () => <ChapterCard no="2" title="子の hosting は、フォルダの中へ" sub="親の名前のフォルダを作る" />;

const Foh = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L722} at={at(0.04)} highlight={[1]} fontSize={36} width={1000} />
      <Gap h={20} />
      <Arrow d={at(0.4)} down />
      <Gap h={20} />
      <CodePanel snippet={K.FOH} highlight={[1]} at={at(0.5)} fontSize={36} width={1000} />
    </Center>
  );
};

const Host = () => {
  const at = useAt();
  return (
    <Center row>
      <Tree
        items={[
          ["src/", 0],
          ["lib.rs", 1],
          ["front_of_house.rs", 1],
          ["front_of_house/", 1, true],
          ["hosting.rs", 2, true],
        ]}
        d={at(0.3)}
        step={0.06}
        size={30}
      />
      <Col gap={30}>
        <Box d={at(0.02)} size={34}>
          hosting は front_of_house の子
        </Box>
        <CodePanel snippet={K.HOST} at={at(0.65)} fontSize={34} width={880} />
      </Col>
    </Center>
  );
};

const BuildHost = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...B("hosting", 0), ...B("hosting", 1)]} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1300} hot={/Finished|hosting\.rs/} />
    </Center>
  );
};

const Wrong = () => {
  const at = useAt();
  const log = B("wrong", 1);
  return (
    <Center>
      <Terminal lines={[...B("wrong", 0), ...wrap(log.slice(0, 9), 82)]} at={at(0.04)} perLine={at(0.025)} fontSize={26} width={1600} bad={/^error/} hot={/^src\/hosting\.rs|help:|create file/} />
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const pairs: [string, string, number][] = [
    ["crate", "src/lib.rs", 0.04],
    ["crate::front_of_house", "src/front_of_house.rs", 0.14],
    ["crate::front_of_house::hosting", "src/front_of_house/hosting.rs", 0.24],
  ];
  return (
    <Center>
      <Row gap={24}>
        <div style={{ width: 734 }}>
          <Label d={at(0.02)}>モジュールツリー</Label>
        </div>
        <div style={{ width: 44 }} />
        <div style={{ width: 734 }}>
          <Label d={at(0.02)}>ファイル</Label>
        </div>
      </Row>
      <Gap h={16} />
      <Col gap={18}>
        {pairs.map(([m, f, d]) => (
          <Row key={m} gap={24}>
            <Box d={at(d)} size={30} style={{ ...mono0, minWidth: 660, textAlign: "center" }}>
              {m}
            </Box>
            <Title d={at(d + 0.03)} size={44} color={C.fire}>
              ＝
            </Title>
            <Box d={at(d + 0.05)} hot size={30} style={{ ...mono0, minWidth: 660, textAlign: "center" }}>
              {f}
            </Box>
          </Row>
        ))}
        <Row gap={24}>
          <Box d={at(0.55)} size={30} style={{ ...mono0, minWidth: 660, textAlign: "center", borderColor: C.red }}>
            crate::hosting
          </Box>
          <Title d={at(0.58)} size={44} color={C.red}>
            ＝
          </Title>
          <Box d={at(0.6)} size={30} style={{ ...mono0, minWidth: 660, textAlign: "center", borderColor: C.red }}>
            src/hosting.rs
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- 3. mod.rs ---------- */

const Ch3 = () => <ChapterCard no="3" title="もう 1 つの置き場所 mod.rs" sub="古い形も、今も使える" />;

const Alt = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["front_of_house", "src/front_of_house.rs", "src/front_of_house/mod.rs", 0.04],
    ["hosting", "src/front_of_house/hosting.rs", "src/front_of_house/hosting/mod.rs", 0.45],
  ];
  return (
    <Center>
      <Row gap={30}>
        <div style={{ minWidth: 300 }} />
        <div style={{ minWidth: 640 }}>
          <Label d={at(0.02)}>今の形</Label>
        </div>
        <div style={{ minWidth: 700 }}>
          <Label d={at(0.2)}>古い形（今も使える）</Label>
        </div>
      </Row>
      <Gap h={16} />
      <Col gap={26}>
        {rows.map(([m, now, old, d]) => (
          <Row key={m} gap={30}>
            <Title d={at(d)} size={32} color={C.gold}>
              <span style={{ ...mono0, display: "inline-block", minWidth: 300, textAlign: "right" }}>{m}</span>
            </Title>
            <File d={at(d + 0.03)} hot size={28}>
              <span style={{ display: "inline-block", minWidth: 560 }}>{now}</span>
            </File>
            <File d={at(d + 0.2)} size={28}>
              <span style={{ display: "inline-block", minWidth: 620 }}>{old}</span>
            </File>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const ModRs = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...B("modrs", 0), ...B("modrs", 1)]} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1300} hot={/Finished|mod\.rs/} />
    </Center>
  );
};

const Both = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={[...B("both", 0), ...wrap(B("both", 1).slice(0, 9), 82)]} at={at(0.04)} perLine={at(0.025)} fontSize={26} width={1600} bad={/^error/} hot={/found at both|front_of_house\.rs$|mod\.rs$|"src/} />
    </Center>
  );
};

const Mix = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tabs = ["mod.rs", "mod.rs", "mod.rs", "mod.rs"];
  return (
    <Center>
      <Row gap={30}>
        <Ok d={at(0.02)} ok size={34}>
          別のモジュールなら混ぜてもいい
        </Ok>
        <Ok d={at(0.15)} ok={false} size={34}>
          でも、まぎらわしい
        </Ok>
      </Row>
      <Gap h={60} />
      <Label d={at(0.35)}>エディタのタブ</Label>
      <Gap h={14} />
      <div style={{ display: "flex", gap: 6, borderBottom: `3px solid ${C.line}`, opacity: pop(f, at(0.38)) }}>
        {tabs.map((t, i) => (
          <div key={i} style={{ ...mono0, fontSize: 34, color: i === 0 ? "#111" : C.text, background: i === 0 ? C.gold : C.panel, padding: "16px 34px", borderRadius: "16px 16px 0 0", transform: `scale(${pop(f, at(0.4 + i * 0.06))})` }}>
            {t}
          </div>
        ))}
      </div>
      <Gap h={40} />
      <Sticker delay={at(0.7)} size={44} color={C.red}>
        どれがどれ？
      </Sticker>
    </Center>
  );
};

/* ---------- 4. 変わらないもの ---------- */

const Ch4 = () => <ChapterCard no="4" title="分けても変わらないもの" sub="ツリー・呼び出し・use" />;

const Same = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.LIB} highlight={[5, 6, 7]} at={at(0.3)} fontSize={34} width={1050} />
      <Col gap={24}>
        <Ok d={at(0.06)} ok size={32}>
          モジュールツリーは同じ
        </Ok>
        <Ok d={at(0.35)} ok size={32}>
          呼び出しは書き換えなし
        </Ok>
      </Col>
    </Center>
  );
};

const UseFile = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.LIB}
        steps={[
          { lines: [3], at: at(0.06) },
          { lines: [1], at: at(0.7) },
        ]}
        fontSize={34}
        width={1050}
      />
      <Col gap={24}>
        <Box d={at(0.2)} size={32}>
          <Code>use</Code>：ファイルに関係しない
        </Box>
        <Box d={at(0.7)} hot size={32}>
          <Code>mod</Code>：ファイルを決める
        </Box>
      </Col>
    </Center>
  );
};

const Ch7 = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>第 7 章のまとめ</Label>
      <Gap h={30} />
      <Row gap={20}>
        <Box d={at(0.05)} size={38}>
          パッケージ
        </Box>
        <Arrow d={at(0.08)} />
        <Box d={at(0.11)} size={38}>
          クレート
        </Box>
        <Arrow d={at(0.14)} />
        <Box d={at(0.17)} size={38}>
          モジュール
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.4)} hot size={36}>
          パスで指す
        </Box>
        <Box d={at(0.5)} hot size={36}>
          <Code>use</Code> で近道
        </Box>
        <Box d={at(0.65)} hot size={36}>
          非公開 → <Code>pub</Code> で公開
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["mod 名前;", "宣言。中身は同じ名前のファイル", 0.02],
    ["親/子.rs", "子のモジュールは親の名前のフォルダへ", 0.3],
    ["mod.rs", "古い形。両方置くとエラー", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 340, textAlign: "center", padding: "14px 24px" }}>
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

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        <Code>mod 名前;</Code> と宣言して
      </Box>
      <Gap h={40} />
      <Box d={at(0.4)} hot size={52}>
        中身を、同じ名前のファイルに置く
      </Box>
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
        The Rust Programming Language 第 7 章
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
        次回：ベクタで値の並びをしまう
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  l717: L717,
  l721: L721,
  err721: Err721,
  l722: L722,
  build722: Build722,
  once: Once,
  include: Include,
  ch2: Ch2,
  foh: Foh,
  host: Host,
  buildhost: BuildHost,
  wrong: Wrong,
  why: Why,
  ch3: Ch3,
  alt: Alt,
  modrs: ModRs,
  both: Both,
  mix: Mix,
  ch4: Ch4,
  same: Same,
  usefile: UseFile,
  summary7: Ch7,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
