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

/** キーと値の組（ハッシュマップの中身を表す） */
const Pair: React.FC<{ k: string; v: string; d: number; hot?: boolean; size?: number; dim?: boolean }> = ({ k, v, d, hot, size = 40, dim }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${pop(f, d)})`, opacity: dim ? 0.45 : 1 }}>
      <div style={{ ...mono0, fontSize: size, color: C.gold, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 16, padding: "12px 26px", minWidth: size * 5, textAlign: "center" }}>{k}</div>
      <div style={{ fontSize: size, color: C.fire }}>→</div>
      <div style={{ ...mono0, fontSize: size, color: hot ? "#111" : C.text, background: hot ? C.gold : C.panel, border: `3px solid ${hot ? C.gold : C.line}`, borderRadius: 16, padding: "12px 26px", minWidth: size * 2.4, textAlign: "center" }}>{v}</div>
    </div>
  );
};
/** パニックの行（thread 'main' … panicked at）と、そのすぐ下のメッセージ */
const PANIC = /panicked at|^crash and burn|^index out of bounds/;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Cells values={[1, 2, 3]} d={at(0.05)} size={56} index />
      <Gap h={110} />
      <Row gap={30}>
        <Box d={at(0.25)} size={44} style={mono0}>
          v[99]
        </Box>
        <Arrow d={at(0.3)} />
        <Label d={at(0.33)}>100 番目は、ない</Label>
      </Row>
      <Gap h={50} />
      <Box d={at(0.65)} hot size={52}>
        Rust はプログラムを止める（パニック）
      </Box>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        パニックしたとき、<span style={{ color: C.fire }}>原因の場所</span>は
        <br />
        どうやって見つける？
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
        第 9 章 Unrecoverable Errors with panic!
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

/* ---------- 1. panic! で止まる ---------- */

const Ch1 = () => <ChapterCard no="1" title="panic! で止まる" sub="メッセージ・場所・終了コード" />;

const TwoWays = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52}>
        パニックへの道は 2 つ
      </Title>
      <Gap h={60} />
      <Row gap={50}>
        <Col gap={20} center>
          <Box d={at(0.25)} size={40}>
            まずい操作
          </Box>
          <Label d={at(0.3)}>例：配列の終わりの外を読む</Label>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.6)} hot size={40} style={mono0}>
            panic!(...)
          </Box>
          <Label d={at(0.65)}>マクロを自分で呼ぶ</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Default = () => {
  const at = useAt();
  const steps: [string, number][] = [
    ["失敗のメッセージを出す", 0.05],
    ["スタックを巻き戻して片付ける", 0.22],
    ["終わる", 0.4],
  ];
  return (
    <Center>
      <Label d={at(0.02)}>既定の動き</Label>
      <Gap h={30} />
      <Row gap={20}>
        {steps.map(([s, d], i) => (
          <Row key={s} gap={20}>
            {i > 0 && <Arrow d={at(d - 0.02)} />}
            <Box d={at(d)} size={38}>
              {s}
            </Box>
          </Row>
        ))}
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Label d={at(0.65)}>環境変数で</Label>
        <Box d={at(0.68)} hot size={36}>
          呼び出しの道筋（コールスタック）も出せる
        </Box>
      </Row>
    </Center>
  );
};

const Crash = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.CRASH} highlight={[2]} at={at(0.05)} fontSize={36} width={760} />
      <Col gap={24}>
        <Terminal lines={[...L("crash"), ...B("crash", 1)]} at={at(0.15)} perLine={at(0.04)} fontSize={28} width={1000} bad={PANIC} hot={/^101$/} />
        <Row gap={20}>
          <Label d={at(0.7)}>終了コード</Label>
          <Box d={at(0.72)} hot size={36} style={mono0}>
            101
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

const Where = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["src/main.rs", "ファイル", 0.15],
    ["2", "行目", 0.3],
    ["5", "文字目", 0.42],
  ];
  return (
    <Center>
      <Terminal lines={L("crash").slice(4, 6)} at={at(0.02)} perLine={at(0.02)} fontSize={30} width={1300} bad={PANIC} />
      <Gap h={30} />
      <Row gap={40}>
        {parts.map(([k, v, d]) => (
          <Col key={k} gap={14} center>
            <Box d={at(d)} hot size={44} style={mono0}>
              {k}
            </Box>
            <Label d={at(d + 0.03)}>{v}</Label>
          </Col>
        ))}
      </Row>
      <Gap h={24} />
      <CodePanel snippet={K.CRASH} highlight={[2]} at={at(0.65)} fontSize={24} width={640} />
    </Center>
  );
};

const Elsewhere = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Frame d={at(0.02)} title="自分のコード" color={C.fn}>
          <Box d={at(0.08)} size={34} style={mono0}>
            v[99]
          </Box>
        </Frame>
        <Arrow d={at(0.15)} />
        <Frame d={at(0.2)} title="他人のコード（標準ライブラリなど）" color={C.fire}>
          <Box d={at(0.26)} hot size={34} style={mono0}>
            panic!
          </Box>
        </Frame>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Label d={at(0.6)}>出る場所は</Label>
        <Box d={at(0.64)} size={38}>
          他人のコードのファイルと行
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 2. 巻き戻すか、すぐ止めるか ---------- */

const Ch2 = () => <ChapterCard no="2" title="巻き戻すか、すぐ止めるか" sub="unwind と abort" />;

const Stack: React.FC<{ d: number; clean: boolean }> = ({ d, clean }) => {
  const f = useCurrentFrame();
  const names = ["main", "a", "b"];
  return (
    <Col gap={10} center>
      {[...names].reverse().map((n, i) => (
        <div key={n} style={{ ...mono0, fontSize: 32, width: 260, textAlign: "center", padding: "12px 0", borderRadius: 12, background: C.panel, border: `3px solid ${clean ? "#4ade80" : C.line}`, color: C.text, opacity: clean ? 1 - 0.7 * pop(f, d + i * 12) : 1 }}>
          {n} のデータ
        </div>
      ))}
    </Col>
  );
};

const Unwind = () => {
  const at = useAt();
  return (
    <Center row>
      <Stack d={at(0.3)} clean />
      <Col gap={28}>
        <Box d={at(0.02)} hot size={44}>
          巻き戻し（unwind）
        </Box>
        <Label d={at(0.15)}>スタックをさかのぼり、関数ごとに片付ける</Label>
        <Row gap={20}>
          <Ok d={at(0.6)} ok size={32}>
            きれいに片付く
          </Ok>
          <Ok d={at(0.7)} ok={false} size={32}>
            手間が多い
          </Ok>
        </Row>
      </Col>
    </Center>
  );
};

const Abort = () => {
  const at = useAt();
  return (
    <Center row>
      <Stack d={at(0.3)} clean={false} />
      <Col gap={28}>
        <Box d={at(0.02)} hot size={44}>
          中止（abort）
        </Box>
        <Label d={at(0.12)}>片付けずに、すぐ終わる</Label>
        <Row gap={20}>
          <Label d={at(0.3)}>メモリは</Label>
          <Box d={at(0.33)} size={34}>
            OS が片付ける
          </Box>
        </Row>
        <Ok d={at(0.6)} ok size={32}>
          できるプログラムを小さくしたいときに
        </Ok>
      </Col>
    </Center>
  );
};

const Toml = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.TOML} highlight={[8, 9]} at={at(0.1)} fontSize={36} width={900} />
      <Col gap={24}>
        <Box d={at(0.2)} size={34} style={mono0}>
          [profile.release]
        </Box>
        <Label d={at(0.25)}>リリースのビルドだけ</Label>
        <Box d={at(0.4)} hot size={34} style={mono0}>
          panic = 'abort'
        </Box>
      </Col>
    </Center>
  );
};

const AbortRun = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Col gap={16} center>
          <Label d={at(0.02)}>既定の巻き戻し（cargo run）</Label>
          <Terminal lines={[...L("crash").slice(4), ...B("crash", 1)]} at={at(0.04)} perLine={at(0.02)} fontSize={24} width={850} bad={PANIC} hot={/^\d+$/} />
        </Col>
        <Col gap={16} center>
          <Label d={at(0.15)}>abort（cargo run --release）</Label>
          <Terminal lines={[...L("abort").slice(4), ...B("abort", 1)]} at={at(0.18)} perLine={at(0.03)} fontSize={24} width={850} bad={PANIC} hot={/^\d+$/} />
        </Col>
      </Row>
      <Gap h={40} />
      <Row gap={30}>
        <Label d={at(0.45)}>メッセージは同じ</Label>
        <Box d={at(0.6)} size={36} style={mono0}>
          101
        </Box>
        <Arrow d={at(0.63)} />
        <Box d={at(0.66)} hot size={36} style={mono0}>
          134
        </Box>
        <Label d={at(0.7)}>終了コードが違う</Label>
      </Row>
    </Center>
  );
};

/* ---------- 3. ベクタの外を読む ---------- */

const Ch3 = () => <ChapterCard no="3" title="ベクタの外を読む" sub="Listing 9-1" />;

const L901 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L901} highlight={[4]} at={at(0.15)} fontSize={40} width={820} />
      <Col gap={40} center>
        <Cells values={[1, 2, 3]} d={at(0.05)} size={48} index />
        <Gap h={10} />
        <Row gap={20}>
          <Box d={at(0.4)} hot size={40} style={mono0}>
            v[99]
          </Box>
          <Label d={at(0.45)}>= 100 番目</Label>
        </Row>
        <Label d={at(0.7)}>番号は 0 から</Label>
      </Col>
    </Center>
  );
};

const Nothing = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={44} style={mono0}>
          v[i]
        </Box>
        <Arrow d={at(0.06)} />
        <Label d={at(0.1)}>要素を返すはず</Label>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Cells values={[1, 2, 3, "?"]} d={at(0.3)} size={48} hot={[3]} color={C.line} />
        <Label d={at(0.4)}>… 99 番</Label>
      </Row>
      <Gap h={50} />
      <Box d={at(0.6)} hot size={40}>
        正しく返せる要素が、どこにもない
      </Box>
    </Center>
  );
};

const Overread = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <Title d={at(0.02)} size={52} color={C.dim}>
          C 言語だと
        </Title>
        <Box d={at(0.06)} size={40}>
          未定義動作（決まりのない動き）
        </Box>
      </Row>
      <Gap h={50} />
      <Row gap={0}>
        <Cells values={[1, 2, 3]} d={at(0.25)} size={44} />
        <Cells values={["??", "??", "??"]} d={at(0.32)} size={44} color={C.red} dim />
      </Row>
      <Gap h={20} />
      <Label d={at(0.35)}>持ち主の違うメモリまで読める</Label>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} hot size={38}>
          バッファオーバーリード
        </Box>
        <Arrow d={at(0.65)} />
        <Ok d={at(0.7)} ok={false} size={36}>
          攻撃の入り口
        </Ok>
      </Row>
    </Center>
  );
};

const L901Run = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("l901")} at={at(0.04)} perLine={at(0.03)} fontSize={34} width={1500} bad={PANIC} />
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.35)} size={36}>
          長さ <Code>3</Code>・番号 <Code>99</Code>
        </Box>
        <Box d={at(0.55)} hot size={36}>
          <Code>src/main.rs:4:6</Code>
        </Box>
        <Label d={at(0.6)}>4 行目</Label>
      </Row>
    </Center>
  );
};

/* ---------- 4. バックトレース ---------- */

const Ch4 = () => <ChapterCard no="4" title="バックトレース" sub="RUST_BACKTRACE=1" />;

const Note = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={L("l901").slice(-1)} at={at(0.02)} perLine={at(0.02)} fontSize={34} width={1500} hot={/^note/} />
      <Gap h={50} />
      <Box d={at(0.2)} hot size={48} style={mono0}>
        RUST_BACKTRACE=1
      </Box>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.5)} size={40}>
          バックトレース
        </Box>
        <Arrow d={at(0.55)} />
        <Label d={at(0.58)}>ここまでに呼ばれた関数の一覧</Label>
      </Row>
    </Center>
  );
};

const btLines = () => L("l902").filter((l) => !/Finished|Running/.test(l));

const L902 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={btLines()} at={at(0.03)} perLine={at(0.02)} fontSize={18} width={1760} bad={PANIC} hot={/^\s+\d+: /} />
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["0〜5", "自分が呼んだコード（標準ライブラリ）", C.dim, 0.45],
    ["6", "panic::main  ./src/main.rs:4:6", C.gold, 0.2],
    ["7", "自分を呼んだコード", C.dim, 0.6],
  ];
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.02)} size={40}>
          上から読む
        </Box>
        <Arrow d={at(0.05)} />
        <Box d={at(0.08)} hot size={40}>
          自分の書いたファイルを探す
        </Box>
      </Row>
      <Gap h={60} />
      <Col gap={20}>
        {rows.map(([n, t, c, d]) => (
          <Row key={n} gap={30}>
            <Box d={at(d)} size={34} style={{ ...mono0, minWidth: 180, textAlign: "center", padding: "12px 20px" }}>
              {n}
            </Box>
            <Title d={at(d + 0.03)} size={38} color={c}>
              {t}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Line6 = () => {
  const at = useAt();
  const bt = btLines();
  const i = bt.findIndex((l) => /panic::main/.test(l));
  return (
    <Center>
      <Terminal lines={bt.slice(i - 2, i + 2)} at={at(0.02)} perLine={at(0.02)} fontSize={28} width={1760} hot={/panic::main|\.\/src\/main\.rs/} />
      <Gap h={40} />
      <CodePanel snippet={K.L901} highlight={[4]} at={at(0.4)} fontSize={34} width={760} />
    </Center>
  );
};

const Symbols = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={46}>
        ファイルと行には、デバッグシンボルが要る
      </Box>
      <Gap h={60} />
      <Row gap={30}>
        <Ok d={at(0.35)} ok size={36}>
          <Code>cargo build</Code> / <Code>cargo run</Code>
        </Ok>
        <Label d={at(0.4)}>--release なしなら、最初から入っている</Label>
      </Row>
    </Center>
  );
};

const Release = () => {
  const at = useAt();
  const lines = L("release").filter((l) => !/Compiling|Finished|Running/.test(l));
  return (
    <Center>
      <Terminal lines={lines} at={at(0.03)} perLine={at(0.03)} fontSize={26} width={1500} bad={PANIC} hot={/^\s+\d+: /} title="Terminal（手元で --release）" />
      <Gap h={28} />
      <Row gap={30}>
        <Ok d={at(0.5)} ok size={34}>
          関数の名前は出た
        </Ok>
        <Ok d={at(0.62)} ok={false} size={34}>
          ファイルと行は出なかった
        </Ok>
      </Row>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.02)} hot size={44}>
        ベクタの範囲の外を求めない
      </Box>
      <Gap h={60} />
      <Col gap={24}>
        <Row gap={24}>
          <Label d={at(0.3)}>①</Label>
          <Box d={at(0.32)} size={36}>
            どの値で、何をして止まったか
          </Box>
        </Row>
        <Row gap={24}>
          <Label d={at(0.6)}>②</Label>
          <Box d={at(0.62)} size={36}>
            本当はどうすべきか
          </Box>
        </Row>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["panic!", "メッセージ → 巻き戻し → 終わる", 0.02],
    ["panic = 'abort'", "片付けずに、すぐ終わる", 0.3],
    ["v[99]", "ベクタの外は読ませない（止める）", 0.6],
  ];
  return (
    <Center>
      <Col gap={26}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 420, textAlign: "center", padding: "12px 24px" }}>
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
    ["① ファイル:行:列", "まずメッセージの場所", 0.1],
    ["② RUST_BACKTRACE=1", "他人のコードの中なら", 0.35],
    ["③ 上から読む", "自分のファイルが最初に出た行", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 560, textAlign: "left", padding: "14px 24px" }}>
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
        The Rust Programming Language 第 9 章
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
        次回：Result で立て直せるエラー
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  twoways: TwoWays,
  default: Default,
  crash: Crash,
  where: Where,
  elsewhere: Elsewhere,
  ch2: Ch2,
  unwind: Unwind,
  abort: Abort,
  toml: Toml,
  abortrun: AbortRun,
  ch3: Ch3,
  l901: L901,
  nothing: Nothing,
  overread: Overread,
  l901run: L901Run,
  ch4: Ch4,
  note: Note,
  l902: L902,
  read: Read,
  line6: Line6,
  symbols: Symbols,
  release: Release,
  fix: Fix,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
