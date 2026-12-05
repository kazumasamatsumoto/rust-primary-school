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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("new", 0).slice(0, 2)} at={at(0.04)} perLine={at(0.04)} fontSize={36} width={1400} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} hot size={48}>
          パッケージ
        </Box>
        <Title d={at(0.55)} size={60} color={C.fire}>
          では
        </Title>
        <Box d={at(0.6)} size={48}>
          クレート？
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
        パッケージとクレートは
        <br />
        <span style={{ color: C.fire }}>何がちがう</span>？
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
      <Sticker delay={at(0.2)} size={40}>
        第 7 章 Packages and Crates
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

/* ---------- 1. クレート ---------- */

const Ch1 = () => <ChapterCard no="1" title="クレート" sub="コンパイラが一度に扱うまとまり" />;

const CrateDef = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        クレート ＝ コンパイラが一度に扱う、いちばん小さなまとまり
      </Box>
      <Gap h={70} />
      <Row gap={30}>
        <File d={at(0.5)}>main.rs</File>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={40} style={mono0}>
          rustc
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} size={40}>
          1 つのクレート
        </Box>
      </Row>
    </Center>
  );
};

const Modules = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <div style={{ border: `3px solid ${C.gold}`, borderRadius: 28, padding: "30px 50px", opacity: pop(f, at(0.04)) }}>
        <Title d={at(0.04)} size={44} color={C.gold}>
          クレート
        </Title>
        <Gap h={24} />
        <Row gap={24}>
          {["モジュール", "モジュール", "モジュール"].map((s, i) => (
            <Box key={i} d={at(0.15 + i * 0.05)} size={38}>
              {s}
            </Box>
          ))}
        </Row>
      </div>
      <Gap h={30} />
      <Title d={at(0.3)} size={38} color={C.dim}>
        モジュール ＝ コードを分ける入れ物
      </Title>
      <Gap h={30} />
      <Box d={at(0.6)} size={38}>
        別のファイルに書いて、一緒にコンパイルできる
      </Box>
    </Center>
  );
};

const TwoKinds = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={64}>
        クレートは 2 種類
      </Title>
      <Gap h={60} />
      <Row gap={60}>
        <Box d={at(0.3)} hot size={52}>
          バイナリクレート
        </Box>
        <Box d={at(0.5)} size={52}>
          ライブラリクレート
        </Box>
      </Row>
    </Center>
  );
};

const Binary = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        バイナリクレート
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.12)} size={38}>
          実行ファイルにできる
        </Box>
        <Box d={at(0.25)} size={38}>
          ツール・サーバーなど
        </Box>
      </Row>
      <Gap h={24} />
      <Row gap={24}>
        <Box d={at(0.5)} size={38}>
          必ず <Code>fn main</Code> がある
        </Box>
        <Box d={at(0.7)} size={38} style={{ borderColor: C.gold }}>
          ここまで作ったのは全部これ
        </Box>
      </Row>
    </Center>
  );
};

const Library = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} size={52} style={{ borderColor: C.gold }}>
        ライブラリクレート
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.12)} size={38}>
          <Code>main</Code> がない
        </Box>
        <Box d={at(0.2)} size={38}>
          実行ファイルにならない
        </Box>
      </Row>
      <Gap h={24} />
      <Row gap={24}>
        <Box d={at(0.5)} size={38}>
          いくつものプロジェクトで共有する機能
        </Box>
        <Box d={at(0.75)} hot size={38}>
          例：<Code>rand</Code>
        </Box>
      </Row>
    </Center>
  );
};

const CrateWord = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={48}>
          「クレート」
        </Box>
        <Arrow d={at(0.15)} />
        <Box d={at(0.2)} hot size={48}>
          たいていライブラリクレート
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.6)} size={48}>
        ＝ ふつうの「ライブラリ」と同じ意味
      </Title>
    </Center>
  );
};

const CrateRoot = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        クレートルート
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.12)} size={40}>
          コンパイラが読み始めるソースファイル
        </Box>
      </Row>
      <Gap h={30} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <Box d={at(0.55)} size={40}>
        クレートの根っこのモジュールになる
      </Box>
    </Center>
  );
};

/* ---------- 2. パッケージ ---------- */

const Ch2 = () => <ChapterCard no="2" title="パッケージ" sub="クレートの束と Cargo.toml" />;

const PackageDef = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <div style={{ border: `3px solid ${C.fire}`, borderRadius: 28, padding: "30px 50px", opacity: pop(f, at(0.04)) }}>
        <Title d={at(0.04)} size={44} color={C.fire}>
          パッケージ
        </Title>
        <Gap h={24} />
        <Row gap={24}>
          <Box d={at(0.12)} hot size={38}>
            クレート
          </Box>
          <Box d={at(0.16)} hot size={38}>
            クレート
          </Box>
          <Title d={at(0.2)} size={40} color={C.dim}>
            …
          </Title>
          <Box d={at(0.5)} size={38} style={mono0}>
            Cargo.toml
          </Box>
        </Row>
      </div>
      <Gap h={40} />
      <Row gap={40}>
        <Title d={at(0.2)} size={38} color={C.dim}>
          1 つ以上のクレートの束
        </Title>
        <Title d={at(0.55)} size={38} color={C.dim}>
          Cargo.toml ＝ 作り方
        </Title>
      </Row>
    </Center>
  );
};

const CargoPkg = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <div style={{ border: `3px solid ${C.fire}`, borderRadius: 28, padding: "30px 50px", opacity: pop(f, at(0.04)) }}>
        <Title d={at(0.04)} size={44} color={C.fire}>
          Cargo パッケージ
        </Title>
        <Gap h={24} />
        <Row gap={24}>
          <Col gap={10} center>
            <Box d={at(0.2)} hot size={38}>
              バイナリクレート
            </Box>
            <Label d={at(0.24)}>いつものコマンド</Label>
          </Col>
          <Arrow d={at(0.5)} />
          <Col gap={10} center>
            <Box d={at(0.55)} size={38}>
              ライブラリクレート
            </Box>
            <Label d={at(0.59)}>それが使う</Label>
          </Col>
        </Row>
      </div>
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["バイナリクレート", "いくつでも", 0.1],
    ["ライブラリクレート", "多くて 1 つ", 0.4],
    ["クレート全部で", "少なくとも 1 つ", 0.7],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={56}>
        パッケージの決まり
      </Title>
      <Gap h={50} />
      <Col gap={24}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} size={40} style={{ minWidth: 480, textAlign: "center" }}>
              {k}
            </Box>
            <Box d={at(d + 0.04)} hot size={40}>
              {v}
            </Box>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

/* ---------- 3. cargo new の中身 ---------- */

const Ch3 = () => <ChapterCard no="3" title="cargo new の中身" sub="src/main.rs と src/lib.rs" />;

const CargoNew = () => {
  const at = useAt();
  const lines = [...B("new", 0).slice(0, 2), ...B("new", 1), ...B("new", 2)];
  return (
    <Center>
      <Terminal lines={lines} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1400} hot={/^(Cargo\.toml|src|main\.rs)$/} />
    </Center>
  );
};

const Toml = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("new", 3)} at={at(0.04)} perLine={at(0.03)} fontSize={36} width={1100} />
      <Gap h={40} />
      <Box d={at(0.5)} size={40} style={{ borderColor: C.red }}>
        <Code>src/main.rs</Code> は<span style={{ color: C.red }}>どこにも書いていない</span>
      </Box>
    </Center>
  );
};

const MainRoot = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={40} color={C.dim}>
        Cargo の決まり
      </Title>
      <Gap h={40} />
      <Row gap={30}>
        <File d={at(0.1)} hot size={48}>
          src/main.rs
        </File>
        <Arrow d={at(0.2)} />
        <Box d={at(0.3)} size={40}>
          バイナリクレートのクレートルート
        </Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.55)} size={40}>
        名前はパッケージと同じ（<Code>my-project</Code>）
      </Title>
    </Center>
  );
};

const LibRoot = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={40} color={C.dim}>
        Cargo の決まり
      </Title>
      <Gap h={40} />
      <Row gap={30}>
        <File d={at(0.1)} size={44}>
          src/main.rs
        </File>
        <Arrow d={at(0.12)} />
        <Box d={at(0.14)} size={38}>
          バイナリクレート
        </Box>
      </Row>
      <Gap h={30} />
      <Row gap={30}>
        <File d={at(0.25)} hot size={44}>
          src/lib.rs
        </File>
        <Arrow d={at(0.3)} />
        <Box d={at(0.35)} size={38}>
          ライブラリクレート
        </Box>
      </Row>
      <Gap h={40} />
      <Title d={at(0.6)} size={38}>
        どちらも、そのファイルがクレートルート
      </Title>
    </Center>
  );
};

const PassRustc = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Box d={at(0.04)} size={44} style={mono0}>
          cargo
        </Box>
        <Arrow d={at(0.12)} />
        <Col gap={16}>
          <File d={at(0.16)} size={38}>
            src/main.rs
          </File>
          <File d={at(0.2)} size={38}>
            src/lib.rs
          </File>
        </Col>
        <Arrow d={at(0.3)} />
        <Box d={at(0.34)} size={44} style={mono0}>
          rustc
        </Box>
        <Arrow d={at(0.5)} />
        <Col gap={16}>
          <Box d={at(0.55)} hot size={38}>
            バイナリ
          </Box>
          <Box d={at(0.6)} hot size={38}>
            ライブラリ
          </Box>
        </Col>
      </Row>
    </Center>
  );
};

const OnlyBin = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("run", 0)} at={at(0.04)} perLine={at(0.04)} fontSize={34} width={1400} hot={/^Hello/} />
      <Gap h={50} />
      <Row gap={30}>
        <File d={at(0.3)} size={40}>
          src/main.rs だけ
        </File>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>
          バイナリクレート <Code>my-project</Code> が 1 つ
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. クレートを増やす ---------- */

const Ch4 = () => <ChapterCard no="4" title="クレートを増やす" sub="src/lib.rs と src/bin" />;

const Both = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center>
      <div style={{ border: `3px solid ${C.fire}`, borderRadius: 28, padding: "30px 50px", opacity: pop(f, at(0.04)) }}>
        <Title d={at(0.04)} size={40} color={C.fire}>
          パッケージ my-project
        </Title>
        <Gap h={24} />
        <Row gap={40}>
          <Col gap={12} center>
            <File d={at(0.1)} size={38}>
              src/main.rs
            </File>
            <Box d={at(0.2)} hot size={36}>
              バイナリ my-project
            </Box>
          </Col>
          <Col gap={12} center>
            <File d={at(0.14)} size={38}>
              src/lib.rs
            </File>
            <Box d={at(0.25)} hot size={36}>
              ライブラリ my-project
            </Box>
          </Col>
        </Row>
      </div>
      <Gap h={40} />
      <Title d={at(0.6)} size={40}>
        クレートは 2 つ。名前はどちらもパッケージと同じ
      </Title>
    </Center>
  );
};

const BinDir = () => {
  const at = useAt();
  return (
    <Center>
      <File d={at(0.04)} hot size={48}>
        src/bin/
      </File>
      <Gap h={40} />
      <Row gap={30}>
        {["a.rs", "b.rs", "c.rs"].map((s, i) => (
          <Col key={s} gap={12} center>
            <File d={at(0.15 + i * 0.06)} size={38}>
              {s}
            </File>
            <Arrow d={at(0.4 + i * 0.05)} down />
            <Box d={at(0.45 + i * 0.05)} size={34}>
              バイナリクレート
            </Box>
          </Col>
        ))}
      </Row>
      <Gap h={30} />
      <Title d={at(0.65)} size={40}>
        1 ファイル ＝ 1 つのバイナリクレート
      </Title>
    </Center>
  );
};

const TryIt = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={B("multi", 0)} at={at(0.04)} perLine={at(0.03)} fontSize={34} width={560} hot={/\.rs$/} />
      <Col gap={20}>
        <CodePanel snippet={K.LIB} highlight={[1]} at={at(0.3)} fontSize={32} width={1000} />
        <CodePanel snippet={K.SECOND} highlight={[2]} at={at(0.6)} fontSize={32} width={1000} />
      </Col>
    </Center>
  );
};

const LibName = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SECOND} highlight={[2]} at={at(0.04)} fontSize={40} width={1200} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={44} style={mono0}>
          my-project
        </Box>
        <Arrow d={at(0.4)} />
        <Box d={at(0.45)} hot size={44} style={mono0}>
          my_project
        </Box>
      </Row>
      <Gap h={30} />
      <Title d={at(0.6)} size={38} color={C.dim}>
        コードの中では、ハイフンがアンダースコアになる
      </Title>
    </Center>
  );
};

const MultiRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap(B("multi", 2))} at={at(0.04)} perLine={at(0.06)} fontSize={34} width={1700} hot={/available binaries/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={40}>
          どれを動かすか決められない
        </Box>
        <Box d={at(0.6)} hot size={40}>
          <Code>my-project</Code> と <Code>second</Code>
        </Box>
      </Row>
    </Center>
  );
};

const BinRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("multi", 3)} at={at(0.04)} perLine={at(0.05)} fontSize={36} width={1500} hot={/^Hello from/} />
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.3)} size={40} style={mono0}>
          --bin second
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={40}>
          ライブラリの <Code>greet</Code> が表示
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["クレート", "コンパイラが扱うまとまり", 0.04],
    ["2 種類", "バイナリ／ライブラリ", 0.25],
    ["パッケージ", "クレートの束 ＋ Cargo.toml", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={40} style={{ minWidth: 300, textAlign: "center" }}>
              {k}
            </Box>
            <Title d={at(d + 0.03)} size={46}>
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
      <Row gap={30}>
        <Box d={at(0.04)} hot size={48}>
          クレート ＝ コンパイルの単位
        </Box>
        <Box d={at(0.15)} hot size={48}>
          パッケージ ＝ その束
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={30}>
        <Box d={at(0.5)} size={40} style={mono0}>
          cargo new
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} size={40}>
          バイナリクレートが 1 つのパッケージ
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
        次回：モジュールでスコープと公開を決める
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  crateDef: CrateDef,
  modules: Modules,
  twoKinds: TwoKinds,
  binary: Binary,
  library: Library,
  crateWord: CrateWord,
  crateRoot: CrateRoot,
  ch2: Ch2,
  packageDef: PackageDef,
  cargoPkg: CargoPkg,
  rule: Rule,
  ch3: Ch3,
  cargoNew: CargoNew,
  toml: Toml,
  mainRoot: MainRoot,
  libRoot: LibRoot,
  passRustc: PassRustc,
  onlyBin: OnlyBin,
  ch4: Ch4,
  both: Both,
  binDir: BinDir,
  tryIt: TryIt,
  libName: LibName,
  multiRun: MultiRun,
  binRun: BinRun,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
