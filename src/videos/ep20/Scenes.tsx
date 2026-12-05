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

/* ---------- 導入 ---------- */

const Hook = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.dim} title="crate">
        <Frame d={at(0.08)} color={C.gold} title="front_of_house">
          <Frame d={at(0.14)} color={C.fire} title="hosting">
            <Box d={at(0.2)} size={40} style={mono0}>
              add_to_waitlist()
            </Box>
          </Frame>
        </Frame>
      </Frame>
      <Gap h={30} />
      <Sticker delay={at(0.55)} size={52} color={C.red}>
        外から呼ぶと…エラー
      </Sticker>
    </Center>
  );
};

const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={80}>
        モジュールの中の関数は
        <br />
        <span style={{ color: C.fire }}>どうやって呼ぶ</span>？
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
        第 7 章 Paths for Referring to an Item in the Module Tree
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

/* ---------- 1. パスは 2 種類 ---------- */

const Ch1 = () => <ChapterCard no="1" title="パスは 2 種類" sub="絶対パスと相対パス" />;

const Forms = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={48}>
        パス ＝ コードの場所を表す名前
      </Title>
      <Gap h={50} />
      <Row gap={60}>
        <Col gap={18} center>
          <Box d={at(0.2)} hot size={48}>
            絶対パス
          </Box>
          <Label d={at(0.24)}>クレートルートから</Label>
          <Box d={at(0.3)} size={40} style={mono0}>
            crate::…
          </Box>
        </Col>
        <Col gap={18} center>
          <Box d={at(0.5)} hot size={48}>
            相対パス
          </Box>
          <Label d={at(0.54)}>今のモジュールから</Label>
          <Row gap={16}>
            {["self::…", "super::…", "名前::…"].map((s, i) => (
              <Box key={s} d={at(0.65 + i * 0.06)} size={36} style={mono0}>
                {s}
              </Box>
            ))}
          </Row>
        </Col>
      </Row>
    </Center>
  );
};

const Colons = () => {
  const at = useAt();
  return (
    <Center>
      <PathRow parts={["crate", "front_of_house", "hosting", "add_to_waitlist"]} d={at(0.04)} size={38} />
      <Gap h={24} />
      <Label d={at(0.3)}>名前をコロン 2 つでつなぐ</Label>
      <Gap h={60} />
      <Row gap={30}>
        <Label d={at(0.55)}>ほかのクレート</Label>
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} size={40} style={mono0}>
          <span style={{ color: C.gold }}>クレートの名前</span>::…
        </Box>
      </Row>
    </Center>
  );
};

const L703 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L703}
        steps={[
          { lines: [7], at: at(0.1) },
          { lines: [3], at: at(0.4) },
          { lines: [9, 12], at: at(0.7) },
        ]}
        fontSize={32}
        width={1300}
        maxLines={13}
      />
    </Center>
  );
};

const Abs = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L703} highlight={[8, 9]} at={at(0.04)} fontSize={32} width={1300} maxLines={9} />
      <Gap h={30} />
      <Row gap={30}>
        <Box d={at(0.5)} hot size={36} style={mono0}>
          crate
        </Box>
        <Title d={at(0.53)} size={44} color={C.fire}>
          ≒
        </Title>
        <Box d={at(0.56)} size={36} style={mono0}>
          /front_of_house/hosting/add_to_waitlist
        </Box>
      </Row>
    </Center>
  );
};

const Rel = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L703} highlight={[11, 12]} at={at(0.04)} fontSize={32} width={1300} maxLines={9} />
      <Gap h={30} />
      <Row gap={30}>
        <Label d={at(0.5)}>ファイルなら</Label>
        <Box d={at(0.56)} size={36} style={mono0}>
          front_of_house/hosting/add_to_waitlist
        </Box>
      </Row>
    </Center>
  );
};

const Choose = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={20} center>
          <Label d={at(0.02)}>呼ぶ側と呼ばれる側を</Label>
          <Box d={at(0.05)} size={44}>
            一緒に動かす
          </Box>
          <Ok d={at(0.2)} ok>
            相対パスはそのまま
          </Ok>
        </Col>
        <Col gap={20} center>
          <Label d={at(0.35)}>呼ぶ側と呼ばれる側を</Label>
          <Box d={at(0.38)} size={44}>
            別々に動かす
          </Box>
          <Ok d={at(0.5)} ok>
            絶対パスはそのまま
          </Ok>
        </Col>
      </Row>
      <Gap h={60} />
      <Sticker delay={at(0.75)} size={44}>
        教材は、ふだんは絶対パス
      </Sticker>
    </Center>
  );
};

/* ---------- 2. pub で道を開ける ---------- */

const Ch2 = () => <ChapterCard no="2" title="pub で道を開ける" sub="はじめは非公開" />;

const Err703 = () => {
  const at = useAt();
  return (
    <Center>
      <Terminal lines={B("l703", 1).slice(0, 9)} at={at(0.04)} perLine={at(0.03)} fontSize={30} width={1700} bad={/^error/} hot={/private module/} />
      <Gap h={24} />
      <Row gap={30}>
        <Ok d={at(0.6)} ok size={32}>
          パスは合っている
        </Ok>
        <Ok d={at(0.7)} ok={false} size={32}>
          でも通れない
        </Ok>
      </Row>
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={20}>
        {["関数", "構造体", "列挙型", "モジュール"].map((s, i) => (
          <Box key={s} d={at(0.02 + i * 0.03)} size={34}>
            {s}
          </Box>
        ))}
        <Arrow d={at(0.15)} />
        <Box d={at(0.18)} size={36} style={{ borderColor: C.red }}>
          はじめは<span style={{ color: C.red }}>非公開</span>
        </Box>
      </Row>
      <Gap h={60} />
      <Row gap={40}>
        <Ok d={at(0.45)} ok={false} size={40}>
          親 → 子の非公開
        </Ok>
        <Ok d={at(0.7)} ok size={40}>
          子 → 祖先のもの
        </Ok>
      </Row>
    </Center>
  );
};

const Office = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Col gap={16} center>
          <Label d={at(0.02)}>客</Label>
          <Ok d={at(0.06)} ok={false}>
            事務室は見えない
          </Ok>
        </Col>
        <Col gap={16} center>
          <Label d={at(0.2)}>事務室の人</Label>
          <Ok d={at(0.24)} ok>
            店を全部見られる
          </Ok>
        </Col>
      </Row>
      <Gap h={60} />
      <Row gap={30}>
        <Box d={at(0.6)} size={40}>
          隠すのが既定
        </Box>
        <Arrow d={at(0.65)} />
        <Box d={at(0.7)} hot size={40}>
          外を壊さずに、中を変えられる
        </Box>
      </Row>
    </Center>
  );
};

const L705 = () => {
  const at = useAt();
  const log = B("l705", 0);
  return (
    <Center>
      <CodePanel snippet={K.L705} highlight={[3]} at={at(0.1)} fontSize={32} width={1100} />
      <Gap h={20} />
      <Terminal lines={[log[0], ...only(log, /^error/)]} at={at(0.4)} perLine={at(0.05)} fontSize={26} width={1300} hot={/is private$/} />
    </Center>
  );
};

const ModPub = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.gold} title="pub mod hosting">
        <Box d={at(0.4)} size={40} style={{ ...mono0, borderColor: C.red }}>
          fn add_to_waitlist() <span style={{ color: C.red, fontFamily: sans }}>非公開のまま</span>
        </Box>
      </Frame>
      <Gap h={50} />
      <Row gap={30}>
        <Label d={at(0.1)}>モジュールの pub</Label>
        <Arrow d={at(0.12)} />
        <Box d={at(0.15)} size={38}>
          親が指せるようになるだけ
        </Box>
      </Row>
      <Gap h={30} />
      <Sticker delay={at(0.7)} size={44}>
        中のものにも pub が要る
      </Sticker>
    </Center>
  );
};

const L707 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.L707} highlight={[3, 4]} at={at(0.1)} fontSize={32} width={1100} />
      <Gap h={20} />
      <Terminal lines={B("l707", 0)} at={at(0.45)} perLine={at(0.06)} fontSize={28} width={1300} hot={/Finished/} />
    </Center>
  );
};

const Walk = () => {
  const at = useAt();
  const steps: [string, string, number][] = [
    ["crate", "根っこ", 0.02],
    ["front_of_house", "兄弟なので見える", 0.1],
    ["hosting", "pub", 0.5],
    ["add_to_waitlist", "pub", 0.62],
  ];
  return (
    <Center>
      <Row gap={10}>
        {steps.map(([p, why, d], i) => (
          <Row key={p} gap={10}>
            {i > 0 && (
              <Title d={at(d)} size={46} color={C.fire}>
                <span style={mono0}>::</span>
              </Title>
            )}
            <Col gap={14} center>
              <Box d={at(d)} hot={i > 0} size={36} style={mono0}>
                {p}
              </Box>
              <Label d={at(d + 0.04)}>{why}</Label>
            </Col>
          </Row>
        ))}
      </Row>
      <Gap h={60} />
      <Ok d={at(0.8)} ok size={44}>
        最後まで通れる
      </Ok>
    </Center>
  );
};

/* ---------- 3. super ---------- */

const Ch3 = () => <ChapterCard no="3" title="super で親から" sub="親のモジュールへ" />;

const SuperIntro = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.04)} hot size={64} style={mono0}>
          super::
        </Box>
        <Title d={at(0.4)} size={60} color={C.fire}>
          ≒
        </Title>
        <Box d={at(0.45)} size={64} style={mono0}>
          ../
        </Box>
      </Row>
      <Gap h={50} />
      <Title d={at(0.2)} size={48}>
        親のモジュールから始める
      </Title>
    </Center>
  );
};

const L708 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L708}
        steps={[
          { lines: [4], at: at(0.3) },
          { lines: [6], at: at(0.55) },
          { lines: [1], at: at(0.8) },
        ]}
        fontSize={34}
        width={1200}
      />
    </Center>
  );
};

const SuperWhy = () => {
  const at = useAt();
  return (
    <Center>
      <Frame d={at(0.02)} color={C.gold} title="crate">
        <Col gap={20} center>
          <Box d={at(0.15)} hot size={36} style={mono0}>
            deliver_order()
          </Box>
          <Row gap={16}>
            <Title d={at(0.2)} size={44} color={C.fire}>
              ↑
            </Title>
            <Label d={at(0.2)}>super</Label>
          </Row>
          <Frame d={at(0.05)} color={C.fire} title="back_of_house">
            <Box d={at(0.08)} size={34} style={mono0}>
              fix_incorrect_order()
            </Box>
          </Frame>
        </Col>
      </Frame>
      <Gap h={40} />
      <Row gap={30}>
        <Box d={at(0.5)} size={38}>
          一緒に動かしそう
        </Box>
        <Arrow d={at(0.55)} />
        <Box d={at(0.6)} hot size={38}>
          super なら直す場所が少ない
        </Box>
      </Row>
    </Center>
  );
};

/* ---------- 4. 構造体と列挙型 ---------- */

const Ch4 = () => <ChapterCard no="4" title="構造体と列挙型の pub" sub="フィールドとバリアント" />;

const L709 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel
        snippet={K.L709}
        steps={[
          { lines: [2], at: at(0.1) },
          { lines: [3], at: at(0.3) },
          { lines: [4], at: at(0.45) },
          { lines: [19, 21], at: at(0.7) },
        ]}
        fontSize={30}
        width={1500}
        maxLines={11}
      />
    </Center>
  );
};

const Fruit = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FRUIT} highlight={[26]} at={at(0.06)} fontSize={28} width={1500} maxLines={4} />
      <Gap h={20} />
      <Terminal lines={B("fruit", 0).filter((_, i) => i !== 1).slice(0, 6)} at={at(0.3)} perLine={at(0.03)} fontSize={28} width={1500} hot={/private field/} />
    </Center>
  );
};

const Summer = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel snippet={K.L709} highlight={[8]} at={at(0.4)} fontSize={30} width={1100} maxLines={12} />
      <Col gap={24}>
        <Ok d={at(0.04)} ok={false} size={34}>
          外で値を作れない
        </Ok>
        <Arrow d={at(0.3)} down />
        <Box d={at(0.45)} hot size={34}>
          pub な関連関数 summer
        </Box>
      </Col>
    </Center>
  );
};

const L710 = () => {
  const at = useAt();
  return (
    <Center row>
      <CodePanel
        snippet={K.L710}
        steps={[
          { lines: [2], at: at(0.15) },
          { lines: [3, 4], at: at(0.5) },
          { lines: [9, 10], at: at(0.75) },
        ]}
        fontSize={38}
        width={1100}
      />
      <Col gap={24}>
        <Box d={at(0.15)} hot size={36} style={mono0}>
          pub enum
        </Box>
        <Arrow d={at(0.45)} down />
        <Box d={at(0.5)} size={34}>
          バリアントは全部 pub
        </Box>
      </Col>
    </Center>
  );
};

/* ---------- まとめ ---------- */

const Recap = () => {
  const at = useAt();
  const parts: [string, string, number][] = [
    ["crate::", "絶対パス。クレートルートから", 0.02],
    ["名前::", "相対パス。今の場所から", 0.16],
    ["pub", "通り道のものに付ける", 0.35],
    ["super::", "親のモジュールへ", 0.5],
    ["struct / enum", "フィールドは 1 つずつ、列挙型はまとめて", 0.65],
  ];
  return (
    <Center>
      <Col gap={22}>
        {parts.map(([k, v, d]) => (
          <Row key={k} gap={30}>
            <Box d={at(d)} hot size={36} style={{ ...mono0, minWidth: 340, textAlign: "center", padding: "14px 24px" }}>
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
  return (
    <Center>
      <Box d={at(0.04)} hot size={52}>
        パスで呼ぶ（絶対パス・相対パス）
      </Box>
      <Gap h={40} />
      <Box d={at(0.55)} hot size={52}>
        通り道のものには pub を付ける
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
        次回：use でパスに近道を作る
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  setup: Setup,
  ch1: Ch1,
  forms: Forms,
  colons: Colons,
  l703: L703,
  abs: Abs,
  rel: Rel,
  choose: Choose,
  ch2: Ch2,
  err703: Err703,
  rule: Rule,
  office: Office,
  l705: L705,
  modPub: ModPub,
  l707: L707,
  walk: Walk,
  ch3: Ch3,
  superIntro: SuperIntro,
  l708: L708,
  superWhy: SuperWhy,
  ch4: Ch4,
  l709: L709,
  fruit: Fruit,
  summer: Summer,
  l710: L710,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
