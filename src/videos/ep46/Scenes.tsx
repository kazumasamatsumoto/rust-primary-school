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

/** cargo test の記録から、コマンドと「running 1 test」からの 2 行だけを出す（字は変えない） */
const testPart = (k: keyof typeof LOGS) => {
  const log = L(k);
  const i = log.findIndex((l) => /^running 1 test/.test(l));
  return [log[0], log[i], log[i + 1]];
};
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

const P = (k: keyof typeof LOGS, i: number, idx: number[]) => idx.map((j) => LOGS[k][i][j]);

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center row>
      <Box d={at(0.02)} size={52} style={mono0}>
        crates.io
      </Box>
      <Col gap={40} center>
        <Row gap={20}>
          <Arrow d={at(0.08)} />
          <Box d={at(0.1)} size={40}>
            借りる（rand など）
          </Box>
        </Row>
        <Row gap={20}>
          <div style={{ transform: "scaleX(-1)" }}>
            <Arrow d={at(0.55)} />
          </div>
          <Box d={at(0.6)} hot size={40}>
            自分のクレートを配る
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={84}>
        自分のクレートを
        <br />
        <span style={{ color: C.fire }}>ほかの人に使ってもらう</span>には？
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
        第 14 章 Publishing a Crate to Crates.io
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

/* ---------- 1. ドキュメントコメント ---------- */

const Ch1 = () => <ChapterCard no="1" title="ドキュメントコメント" sub="documentation comments" />;

const Triple = () => {
  const at = useAt();
  return (
    <Center>
      <Col gap={36}>
        <Row gap={30}>
          <Box d={at(0.02)} size={52} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>
            //
          </Box>
          <Title d={at(0.05)} size={44}>
            ふつうのコメント
          </Title>
        </Row>
        <Row gap={30}>
          <Box d={at(0.3)} hot size={52} style={{ ...mono0, minWidth: 200, textAlign: "center" }}>
            ///
          </Box>
          <Title d={at(0.33)} size={44}>
            説明書用のコメント
          </Title>
        </Row>
      </Col>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.6)} size={38}>
          Markdown で書ける
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} size={38}>
          HTML の説明書になる
        </Box>
      </Row>
    </Center>
  );
};

const Listing = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel
        snippet={K.DOC}
        steps={[
          { lines: [11], at: at(0.05) },
          { lines: [1], at: at(0.25) },
          { lines: [3, 5, 6, 7, 8, 9, 10], at: at(0.45) },
        ]}
        fontSize={29}
        width={1200}
        maxLines={13}
      />
    </Center>
  );
};

const CargoDoc = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力" lines={B("doc", 2)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} hot={/Generated/} />
      <Gap h={40} />
      <Row gap={24}>
        <File d={at(0.35)}>target/doc</File>
        <Box d={at(0.6)} hot size={40} style={mono0}>
          cargo doc --open
        </Box>
        <Arrow d={at(0.64)} />
        <Box d={at(0.68)} size={38}>
          ブラウザで開く
        </Box>
      </Row>
    </Center>
  );
};

const Sections = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ["# Panics", "パニックする場合", 0.2],
    ["# Errors", "返すエラーの種類と条件", 0.4],
    ["# Safety", "unsafe な関数の、安全でない理由", 0.6],
  ];
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        よく使う見出し（<span style={mono0}># Examples</span> のほかに）
      </Title>
      <Gap h={50} />
      <Col gap={28}>
        {rows.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={38} style={{ ...mono0, minWidth: 300, textAlign: "center", padding: "12px 24px" }}>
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

const DocTest = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（cargo test の一部）" lines={P("doc", 1, [0, 6, 7, 8, 9])} at={at(0.3)} perLine={at(0.05)} fontSize={30} width={1500} hot={/Doc-tests|\.\.\. ok/} />
    </Center>
  );
};

const Change = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元で変えた後の add_one" lines={B("docfail", 0)} at={at(0.04)} perLine={at(0.04)} fontSize={40} width={1000} hot={/x \+ 2/} />
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.5)}>例のほう：</Label>
        <Box d={at(0.55)} size={38} style={mono0}>
          assert_eq!(6, answer);
        </Box>
        <Label d={at(0.6)}>のまま</Label>
      </Row>
    </Center>
  );
};

const Failed = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("docfail", 1, [0, 6, 8, 14, 15, 16, 20])} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} bad={/FAILED/} hot={/left|right/} />
      <Gap h={40} />
      <Ok d={at(0.6)} ok size={38}>
        説明書と中身のずれを、テストが見つける
      </Ok>
    </Center>
  );
};

const Inner = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Row gap={24}>
        <Box d={at(0.02)} hot size={44} style={mono0}>
          //!
        </Box>
        <Title d={at(0.05)} size={40}>
          それを<span style={{ color: C.fire }}>含むもの</span>の説明
        </Title>
      </Row>
      <Gap h={40} />
      <CodePanel snippet={K.CRATEDOC} steps={[{ lines: [2, 3, 4, 5], at: at(0.35) }]} fontSize={36} width={1400} />
      <Gap h={20} />
      <Label d={at(0.6)}>lib.rs の頭 ＝ クレート全体の説明</Label>
    </Center>
  );
};

/* ---------- 2. pub use で入口を作る ---------- */

const Ch2 = () => <ChapterCard no="2" title="pub use で入口を作る" sub="re-exporting" />;

const Art = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} title="art">
        <Row gap={40}>
          <Frame d={at(0.25)} color={C.fn} title="kinds">
            <Col gap={16}>
              <File d={at(0.3)} size={34}>
                PrimaryColor
              </File>
              <File d={at(0.34)} size={34}>
                SecondaryColor
              </File>
            </Col>
          </Frame>
          <Frame d={at(0.55)} color={C.fn} title="utils">
            <File d={at(0.6)} size={34}>
              mix
            </File>
          </Frame>
        </Row>
      </Frame>
    </Center>
  );
};

const OldUse = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.OLDUSE} steps={[{ lines: [1, 2], at: at(0.2) }]} fontSize={48} width={1200} />
      <Gap h={50} />
      <Box d={at(0.5)} size={38}>
        中の作り（kinds・utils）を知っていないと書けない
      </Box>
    </Center>
  );
};

const PubUse = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.PUBUSE} steps={[{ lines: [6, 7, 8], at: at(0.15) }]} fontSize={44} width={1300} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} hot size={40}>
          再エクスポート
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} size={38}>
          奥にあるものを、一番上でも公開する
        </Box>
      </Row>
    </Center>
  );
};

const NewUse = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.OLDUSE} highlight={[]} fontSize={40} width={1200} />
      <Gap h={20} />
      <Arrow d={at(0.15)} down />
      <Gap h={20} />
      <CodePanel snippet={K.NEWUSE} steps={[{ lines: [2, 3], at: at(0.25) }]} fontSize={40} width={1200} />
    </Center>
  );
};

const Built = () => {
  const at = useAt();
  const done = (i: number) => only(B("art", i), /^\$|Compiling|Finished/);
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（pub use を足した art で、Listing 14-4 の長い use）" lines={done(1)} at={at(0.04)} perLine={at(0.04)} fontSize={30} width={1500} />
      <Gap h={24} />
      <Terminal title="手元の出力（同じ art で、Listing 14-6 の短い use）" lines={done(2)} at={at(0.3)} perLine={at(0.04)} fontSize={30} width={1500} />
      <Gap h={20} />
      <Label d={at(0.5)}>mix の引数を使っていないという warning は省略</Label>
    </Center>
  );
};

const Decouple = () => {
  const at = useAt();
  return (
    <Center row>
      <Col gap={20} center>
        <Label d={at(0.02)}>中の作り</Label>
        <Box d={at(0.05)} size={36} style={mono0}>
          art::kinds::PrimaryColor
        </Box>
        <Label d={at(0.1)}>そのまま</Label>
      </Col>
      <Arrow d={at(0.4)} />
      <Col gap={20} center>
        <Label d={at(0.42)}>使う人への見せ方</Label>
        <Box d={at(0.45)} hot size={36} style={mono0}>
          art::PrimaryColor
        </Box>
        <Label d={at(0.5)}>別に整える</Label>
      </Col>
    </Center>
  );
};

/* ---------- 3. crates.io に公開する ---------- */

const Ch3 = () => <ChapterCard no="3" title="crates.io に公開する" sub="cargo publish" />;

const Account = () => {
  const at = useAt();
  return (
    <Center>
      <Seq items={["crates.io に GitHub でログイン", "API トークン", "cargo login"]} d={at(0.02)} step={0.15} size={38} />
      <Gap h={50} />
      <Ok d={at(0.65)} ok={false} size={42}>
        トークンは秘密。人に見せない
      </Ok>
    </Center>
  );
};

const DryRun = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={56} style={mono0}>
        cargo publish --dry-run
      </Box>
      <Gap h={50} />
      <Row gap={24}>
        <Ok d={at(0.5)} ok={false} size={38}>
          本当には上げない
        </Ok>
        <Ok d={at(0.6)} ok size={38}>
          確かめるだけ
        </Ok>
      </Row>
    </Center>
  );
};

const Name = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("publish", 1, [0, 1, 2])} at={at(0.04)} perLine={at(0.05)} fontSize={32} width={1500} hot={/already exists/} />
      <Gap h={50} />
      <Box d={at(0.4)} hot size={44}>
        名前は早い者勝ち
      </Box>
    </Center>
  );
};

const NoMeta = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（一部）" lines={P("publish", 1, [0, 3])} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={1600} hot={/description, license/} />
      <Gap h={50} />
      <Label d={at(0.45)}>本によると、このまま本当に公開すると</Label>
      <Gap h={20} />
      <Ok d={at(0.5)} ok={false} size={38}>
        description と license がない、というエラー
      </Ok>
    </Center>
  );
};

const Meta = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.META} steps={[{ lines: [373], at: at(0.1) }, { lines: [374], at: at(0.4) }]} fontSize={32} width={1600} />
      <Gap h={30} />
      <Label d={at(0.6)}>MIT OR Apache-2.0 ＝ Rust 自身と同じライセンスの付け方</Label>
    </Center>
  );
};

const MetaOut = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <Terminal title="手元の出力（足す前・一部）" lines={P("publish", 1, [3])} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1600} />
      <Gap h={24} />
      <Terminal title="手元の出力（足した後・一部）" lines={P("publish", 3, [0, 3, 12])} at={at(0.25)} perLine={at(0.08)} fontSize={30} width={1600} hot={/no documentation|aborting/} />
    </Center>
  );
};

const Permanent = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={52} style={mono0}>
        cargo publish
      </Box>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.15)} ok={false} size={38}>
          取り消せない
        </Ok>
        <Ok d={at(0.3)} ok={false} size={38}>
          同じ版は上書きできない
        </Ok>
      </Row>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.55)} size={38}>
          直したら <Code>version</Code> を上げる
        </Box>
        <Arrow d={at(0.62)} />
        <Box d={at(0.68)} hot size={38} style={mono0}>
          cargo publish
        </Box>
      </Row>
    </Center>
  );
};

const Yank = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.YANK} steps={[{ lines: [463], at: at(0.05) }, { lines: [465], at: at(0.2) }]} fontSize={36} width={1100} />
      <Gap h={40} />
      <Col gap={20}>
        <Ok d={at(0.3)} ok={false} size={36}>
          新しいプロジェクトは、その版を選ばない
        </Ok>
        <Ok d={at(0.6)} ok size={36}>
          Cargo.lock がある今のプロジェクトは壊れない
        </Ok>
      </Col>
    </Center>
  );
};

const Secret = () => {
  const at = useAt();
  return (
    <Center pb={250}>
      <CodePanel snippet={K.UNYANK} steps={[{ lines: [472], at: at(0.05) }, { lines: [474], at: at(0.15) }]} fontSize={36} width={1100} />
      <Gap h={40} />
      <Ok d={at(0.35)} ok={false} size={38}>
        yank はコードを消さない
      </Ok>
      <Gap h={20} />
      <Box d={at(0.65)} hot size={38}>
        うっかり上げた秘密は、すぐ取り替える
      </Box>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["///", "説明書。例はテストにもなる", 0.02],
    ["pub use", "使いやすい入口", 0.3],
    ["Cargo.toml", "description と license", 0.55],
    ["cargo publish", "crates.io に上げる", 0.75],
  ];
  return (
    <Center>
      <Col gap={24}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 380, textAlign: "center", padding: "12px 24px" }}>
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

const Answer = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={56} color={C.fire}>
        答え
      </Title>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.06)} size={38}>
          説明書
        </Box>
        <Box d={at(0.15)} size={38}>
          使いやすい入口
        </Box>
        <Box d={at(0.25)} size={38}>
          説明とライセンス
        </Box>
      </Row>
      <Gap h={40} />
      <Arrow d={at(0.5)} down />
      <Gap h={20} />
      <Box d={at(0.6)} hot size={52} style={mono0}>
        cargo publish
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
        The Rust Programming Language 第 14 章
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
        次回：Cargo のワークスペース（第 14 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  triple: Triple,
  listing: Listing,
  cargodoc: CargoDoc,
  sections: Sections,
  doctest: DocTest,
  change: Change,
  failed: Failed,
  inner: Inner,
  ch2: Ch2,
  art: Art,
  olduse: OldUse,
  pubuse: PubUse,
  newuse: NewUse,
  built: Built,
  decouple: Decouple,
  ch3: Ch3,
  account: Account,
  dryrun: DryRun,
  name: Name,
  nometa: NoMeta,
  meta: Meta,
  metaout: MetaOut,
  permanent: Permanent,
  yank: Yank,
  secret: Secret,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
