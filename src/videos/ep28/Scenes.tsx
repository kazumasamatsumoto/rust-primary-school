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



/** n 番目の「$ コマンド」と、Running から下（警告は飛ばす） */
const runB = (k: keyof typeof LOGS, n: number) => {
  const l = B(k, n);
  const i = l.findIndex((x) => /Running/.test(x));
  return i < 0 ? l : [l[0], ...l.slice(i)];
};
/** パニックの行と、そのすぐ下のメッセージ */
const PANIC = /panicked at|^Guess value must/;

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.03)} size={44}>
        失敗するかもしれない関数
      </Box>
      <Gap h={50} />
      <Row gap={50}>
        <Box d={at(0.3)} size={48} style={{ ...mono0, borderColor: C.red }}>
          <span style={{ color: C.red }}>panic!</span>
        </Box>
        <Title d={at(0.4)} size={56} color={C.dim}>
          or
        </Title>
        <Box d={at(0.5)} hot size={48} style={mono0}>
          Result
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
        失敗するかもしれないとき、
        <br />
        <span style={{ ...mono0, color: C.red }}>panic!</span> と <span style={{ ...mono0, color: C.gold }}>Result</span>、
        <br />
        <span style={{ color: C.fire }}>どう選ぶ？</span>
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
        第 9 章 To panic! or Not to panic!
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

/* ---------- 1. 決めるのは誰か ---------- */

const Ch1 = () => <ChapterCard no="1" title="決めるのは誰か" sub="panic! は呼んだ側の代わりに決める" />;

/** 呼ばれた関数と呼んだ側を並べ、間を何が渡るかを見せる */
const Caller: React.FC<{ mid: React.ReactNode; d: number; note: React.ReactNode; nd: number }> = ({ mid, d, note, nd }) => {
  const at = useAt();
  return (
    <Row gap={40}>
      <Col gap={16} center>
        <Box d={at(0.04)} size={40}>
          呼んだ側
        </Box>
        <Label d={at(nd)}>{note}</Label>
      </Col>
      <Col gap={10} center>
        <Title d={d} size={60} color={C.fire}>
          ←
        </Title>
        {mid}
      </Col>
      <Box d={at(0.08)} size={40}>
        失敗しうる関数
      </Box>
    </Row>
  );
};

const Decide = () => {
  const at = useAt();
  return (
    <Center>
      <Caller
        d={at(0.1)}
        mid={
          <Box d={at(0.12)} size={34} style={{ ...mono0, borderColor: C.red }}>
            <span style={{ color: C.red }}>panic!</span>
          </Box>
        }
        nd={0.5}
        note="選べない"
      />
      <Gap h={70} />
      <Ok d={at(0.6)} ok={false} size={40}>
        「もう無理」を、代わりに決めてしまう
      </Ok>
    </Center>
  );
};

const Default = () => {
  const at = useAt();
  return (
    <Center>
      <Caller
        d={at(0.05)}
        mid={
          <Box d={at(0.06)} hot size={34} style={mono0}>
            Result
          </Box>
        }
        nd={0.15}
        note="選べる"
      />
      <Gap h={50} />
      <Row gap={30}>
        <Ok d={at(0.25)} ok size={34}>
          立て直す
        </Ok>
        <Ok d={at(0.35)} ok size={34}>
          panic! にする
        </Ok>
      </Row>
      <Gap h={50} />
      <Box d={at(0.65)} hot size={44}>
        失敗しうる関数は、まず Result
      </Box>
    </Center>
  );
};

/* ---------- 2. panic! でいい場面 ---------- */

const Ch2 = () => <ChapterCard no="2" title="panic! でいい場面" sub="例・試作・テスト" />;

const Three: React.FC<{ hot: number }> = ({ hot }) => {
  const at = useAt();
  const items = ["例のコード", "試作", "テスト"];
  return (
    <Row gap={30}>
      {items.map((t, i) => (
        <Box key={t} d={at(0.02 + i * 0.03)} hot={i === hot} size={40} style={{ opacity: i === hot ? 1 : 0.45 }}>
          {t}
        </Box>
      ))}
    </Row>
  );
};

const Examples = () => {
  const at = useAt();
  return (
    <Center>
      <Three hot={0} />
      <Gap h={70} />
      <Row gap={24}>
        <Label d={at(0.15)}>エラー処理まで書くと</Label>
        <Arrow d={at(0.25)} />
        <Box d={at(0.28)} size={36}>
          伝えたいことがぼやける
        </Box>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.6)} hot size={38} style={mono0}>
          .unwrap()
        </Box>
        <Label d={at(0.63)}>「あとで、ここで扱う」の置き場所</Label>
      </Row>
    </Center>
  );
};

const Prototype = () => {
  const at = useAt();
  return (
    <Center>
      <Three hot={1} />
      <Gap h={70} />
      <Label d={at(0.1)}>扱い方を、まだ決めていない</Label>
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.35)} hot size={38} style={mono0}>
          unwrap
        </Box>
        <Box d={at(0.4)} hot size={38} style={mono0}>
          expect
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.63)} size={36}>
          あとで直す場所の目印
        </Box>
      </Row>
    </Center>
  );
};

const Tests = () => {
  const at = useAt();
  return (
    <Center>
      <Three hot={2} />
      <Gap h={70} />
      <Row gap={24}>
        <Box d={at(0.12)} size={36}>
          どこかで失敗
        </Box>
        <Arrow d={at(0.25)} />
        <Ok d={at(0.3)} ok={false} size={36}>
          テストごと失敗
        </Ok>
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Label d={at(0.6)}>テストを失敗にする仕組み</Label>
        <Box d={at(0.63)} size={40} style={{ ...mono0, borderColor: C.red }}>
          <span style={{ color: C.red }}>panic!</span>
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 3. コンパイラより人が知っているとき ---------- */

const Ch3 = () => <ChapterCard no="3" title="コンパイラより、人が知っているとき" sub="expect に理由を書く" />;

const Ip = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.IP} steps={[{ lines: [5], at: at(0.1) }, { lines: [6], at: at(0.35) }, { lines: [7], at: at(0.6) }]} fontSize={42} width={1400} />
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.1)} size={34} style={mono0}>
          "127.0.0.1"
        </Box>
        <Label d={at(0.13)}>決め打ち</Label>
        <Arrow d={at(0.35)} />
        <Box d={at(0.38)} size={34} style={mono0}>
          IpAddr
        </Box>
        <Arrow d={at(0.6)} />
        <Box d={at(0.63)} hot size={34}>
          expect に理由
        </Box>
      </Row>
    </Center>
  );
};

const IpRun = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={wrap([...B("ip", 0).slice(0, 7), ...B("ip", 0).slice(-2)], 100)} at={at(0.03)} perLine={at(0.04)} fontSize={28} width={1600} hot={/Running/} />
      <Gap h={40} />
      <Row gap={30}>
        <Label d={at(0.5)}>警告は</Label>
        <Box d={at(0.52)} size={34} style={mono0}>
          unused variable: `home`
        </Box>
        <Ok d={at(0.7)} ok size={34}>
          止まらない
        </Ok>
      </Row>
    </Center>
  );
};

const NoExpect = () => {
  const at = useAt();
  const log = B("noexpect", 0);
  return (
    <Center>
      <Label d={at(0.02)}>試しに expect を外した（手元で変えた）</Label>
      <Gap h={20} />
      <Terminal lines={[...log.slice(0, 7), log.at(-1)!]} at={at(0.05)} perLine={at(0.04)} fontSize={28} width={1600} bad={/^error/} hot={/expected `IpAddr`/} />
      <Gap h={30} />
      <Row gap={24}>
        <Box d={at(0.5)} size={34} style={mono0}>
          parse()
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.58)} hot size={34} style={mono0}>
          Result
        </Box>
        <Label d={at(0.62)}>文字列が正しくても</Label>
      </Row>
    </Center>
  );
};

const User = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Col gap={20} center>
          <Box d={at(0.03)} size={36} style={mono0}>
            "127.0.0.1"
          </Box>
          <Label d={at(0.06)}>決め打ち</Label>
          <Box d={at(0.1)} hot size={34} style={mono0}>
            expect
          </Box>
        </Col>
        <Col gap={20} center>
          <Box d={at(0.2)} size={36}>
            ユーザーの入力
          </Box>
          <Label d={at(0.23)}>失敗はありうる</Label>
          <Box d={at(0.3)} size={34}>
            きちんと扱う
          </Box>
        </Col>
      </Row>
      <Gap h={60} />
      <Row gap={24}>
        <Label d={at(0.6)}>expect の言葉が、目印になる</Label>
      </Row>
      <Gap h={16} />
      <Box d={at(0.65)} size={28} style={mono0}>
        "Hardcoded IP address should be valid"
      </Box>
    </Center>
  );
};

/* ---------- 4. 目安 ---------- */

const Ch4 = () => <ChapterCard no="4" title="どちらにするかの目安" sub="悪い状態・予想できる失敗・契約" />;

const BadState = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.03)} size={40} style={{ ...mono0, borderColor: C.red }}>
          <span style={{ color: C.red }}>panic!</span>
        </Box>
        <Label d={at(0.06)}>が向くのは</Label>
        <Box d={at(0.1)} hot size={44}>
          悪い状態（bad state）
        </Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.3)}>前提・保証・約束が破られた状態</Label>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.55)} size={34}>
          ありえない値
        </Box>
        <Box d={at(0.62)} size={34}>
          矛盾した値
        </Box>
        <Box d={at(0.69)} size={34}>
          欠けた値
        </Box>
      </Row>
    </Center>
  );
};

const Plus = () => {
  const at = useAt();
  const rows: [string, number][] = [
    ["予想外のこと（入力ミスのように、ときどき起きることではない）", 0.12],
    ["この先のコードが、悪い状態でないことに頼る", 0.35],
    ["型で表す、よい方法がない", 0.6],
  ];
  return (
    <Center>
      <Label d={at(0.02)}>さらに、次のどれか</Label>
      <Gap h={40} />
      <Col gap={26}>
        {rows.map(([t, d], i) => (
          <Row key={t} gap={24}>
            <Box d={at(d)} hot size={32} style={{ padding: "10px 22px" }}>
              {i + 1}
            </Box>
            <Title d={at(d + 0.03)} size={40}>
              {t}
            </Title>
          </Row>
        ))}
      </Col>
    </Center>
  );
};

const Expected = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Label d={at(0.02)}>失敗が予想できるなら</Label>
        <Box d={at(0.05)} hot size={44} style={mono0}>
          Result
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={40}>
        <Col gap={16} center>
          <Box d={at(0.3)} size={36}>
            パーサー
          </Box>
          <Label d={at(0.33)}>壊れたデータを渡された</Label>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.55)} size={36}>
            HTTP のリクエスト
          </Box>
          <Label d={at(0.58)}>回数制限にかかった</Label>
        </Col>
      </Row>
    </Center>
  );
};

const Contract = () => {
  const at = useAt();
  return (
    <Center>
      <Box d={at(0.03)} hot size={44}>
        契約（contract）
      </Box>
      <Gap h={30} />
      <Label d={at(0.15)}>入力が条件を満たすときだけ、動きを約束する</Label>
      <Gap h={50} />
      <Row gap={24}>
        <Box d={at(0.45)} size={34}>
          破った
        </Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.53)} size={34}>
          呼んだ側のバグ
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.68)} size={34} style={{ ...mono0, borderColor: C.red }}>
          <span style={{ color: C.red }}>panic!</span>
        </Box>
      </Row>
      <Gap h={40} />
      <Label d={at(0.8)}>例: 範囲の外のメモリを読む → 標準ライブラリが panic!（安全のため）</Label>
    </Center>
  );
};

const Types = () => {
  const at = useAt();
  return (
    <Center>
      <Label d={at(0.02)}>全部の関数で確かめるのは、面倒</Label>
      <Gap h={20} />
      <Box d={at(0.2)} hot size={44}>
        型に任せる
      </Box>
      <Gap h={50} />
      <Row gap={50}>
        <Col gap={16} center>
          <Box d={at(0.35)} size={36} style={mono0}>
            Option でない型
          </Box>
          <Label d={at(0.38)}>値は必ずある</Label>
        </Col>
        <Col gap={16} center>
          <Box d={at(0.65)} size={36} style={mono0}>
            u32
          </Box>
          <Label d={at(0.68)}>負にならない</Label>
        </Col>
      </Row>
    </Center>
  );
};

/* ---------- 5. 確かめる型を作る ---------- */

const Ch5 = () => <ChapterCard no="5" title="確かめる型を作る" sub="Listing 9-13 の Guess" />;

const Range = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.RANGE} steps={[{ lines: [25], at: at(0.2) }, { lines: [30, 31, 32], at: at(0.45) }]} fontSize={32} width={1100} />
      <Col gap={26}>
        <Box d={at(0.2)} size={34} style={mono0}>
          i32
        </Box>
        <Label d={at(0.23)}>負の数も受ける</Label>
        <Box d={at(0.45)} hot size={34}>
          1〜100 の外
        </Box>
        <Label d={at(0.48)}>言って continue</Label>
      </Col>
    </Center>
  );
};

const RangeRun = () => {
  const at = useAt();
  const l = runB("range", 0);
  const i = l.indexOf("abc");
  return (
    <Center row>
      <Terminal lines={l.slice(0, i + 2)} at={at(0.03)} perLine={at(0.035)} fontSize={28} width={1100} hot={/^The secret/} title="Terminal（打った値も出している）" />
      <Col gap={26}>
        <Row gap={14}>
          <Box d={at(0.3)} size={32} style={mono0}>
            200 / -5
          </Box>
          <Label d={at(0.33)}>範囲の外</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.6)} size={32} style={mono0}>
            abc
          </Box>
          <Label d={at(0.63)}>黙って聞き直し</Label>
        </Row>
        <Label d={at(0.8)}>（このあと 51 で You win!）</Label>
      </Col>
    </Center>
  );
};

const Tedious = () => {
  const at = useAt();
  const fns = ["fn a(x: i32)", "fn b(x: i32)", "fn c(x: i32)"];
  return (
    <Center>
      <Row gap={30}>
        {fns.map((t, i) => (
          <Col key={t} gap={14} center>
            <Box d={at(0.05 + i * 0.08)} size={34} style={mono0}>
              {t}
            </Box>
            <Box d={at(0.3 + i * 0.08)} size={26} style={{ borderColor: C.red }}>
              1〜100 か確かめる
            </Box>
          </Col>
        ))}
      </Row>
      <Gap h={60} />
      <Ok d={at(0.65)} ok={false} size={40}>
        毎回書くのは大変（遅くもなりうる）
      </Ok>
    </Center>
  );
};

const L913 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L913} steps={[{ lines: [1, 2, 3], at: at(0.08) }, { lines: [7, 8, 9], at: at(0.3) }, { lines: [11], at: at(0.7) }]} fontSize={30} width={1150} maxLines={17} />
      <Col gap={26}>
        <Box d={at(0.08)} hot size={36} style={mono0}>
          Guess
        </Box>
        <Row gap={14}>
          <Ok d={at(0.3)} ok={false} size={30}>
            1〜100 の外
          </Ok>
          <Label d={at(0.33)}>panic!</Label>
        </Row>
        <Row gap={14}>
          <Ok d={at(0.7)} ok size={30}>
            中
          </Ok>
          <Label d={at(0.73)}>Guess を返す</Label>
        </Row>
      </Col>
    </Center>
  );
};

const Getter = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L913} steps={[{ lines: [2], at: at(0.05) }, { lines: [6], at: at(0.35) }, { lines: [14, 15, 16], at: at(0.65) }]} fontSize={30} width={1150} maxLines={17} />
      <Col gap={26}>
        <Row gap={14}>
          <Box d={at(0.05)} size={30} style={mono0}>
            value: i32
          </Box>
          <Label d={at(0.08)}>非公開</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.35)} hot size={30} style={mono0}>
            Guess::new
          </Box>
          <Label d={at(0.38)}>ここを通るしかない</Label>
        </Row>
        <Row gap={14}>
          <Box d={at(0.65)} size={30} style={mono0}>
            value()
          </Box>
          <Label d={at(0.68)}>ゲッター</Label>
        </Row>
      </Col>
    </Center>
  );
};

const L913Run = () => {
  const at = useAt();
  return (
    <Center row>
      <Terminal lines={[...runB("l913", 0), ...B("l913", 1)]} at={at(0.03)} perLine={at(0.03)} fontSize={26} width={1200} bad={PANIC} hot={/^101$/} title="Terminal（打った値も出している）" />
      <Col gap={26}>
        <Ok d={at(0.2)} ok size={30}>
          50 は通った
        </Ok>
        <Ok d={at(0.4)} ok={false} size={30}>
          200 で panic!
        </Ok>
        <Box d={at(0.6)} size={30}>
          終了コード 101
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["Result", "失敗しうる関数は、まず", 0.02],
    ["unwrap / expect", "例・試作・テスト、人が知っているとき", 0.3],
    ["panic!", "約束が破られたとき", 0.6],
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
    ["① Result", "迷ったら、呼んだ側に選ばせる", 0.1],
    ["② panic!", "約束が破られたときだけ", 0.35],
    ["③ Guess", "約束は、型に持たせる", 0.6],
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
            <Box d={at(d)} hot size={34} style={{ ...mono0, minWidth: 320, textAlign: "left", padding: "14px 24px" }}>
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
        次回：ジェネリックなデータ型（第 10 章）
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  decide: Decide,
  default: Default,
  ch2: Ch2,
  examples: Examples,
  prototype: Prototype,
  tests: Tests,
  ch3: Ch3,
  ip: Ip,
  iprun: IpRun,
  noexpect: NoExpect,
  user: User,
  ch4: Ch4,
  badstate: BadState,
  plus: Plus,
  expected: Expected,
  contract: Contract,
  types: Types,
  ch5: Ch5,
  range: Range,
  rangerun: RangeRun,
  tedious: Tedious,
  l913: L913,
  getter: Getter,
  l913run: L913Run,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
