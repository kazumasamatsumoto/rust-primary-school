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
const Seq: React.FC<{ items: string[]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.08, size = 40 }) => (
  <Row gap={20}>
    {items.map((t, i) => (
      <Box key={t + i} d={d + i * step} size={size} style={{ ...mono0, padding: "16px 26px" }}>
        {t}
      </Box>
    ))}
  </Row>
);

/** 矢印で指す絵（参照・Box・MyBox が値を指す） */
const Points: React.FC<{ from: string; to: string; d: number; hot?: boolean }> = ({ from, to, d, hot }) => (
  <Row gap={24}>
    <Box d={d} hot={hot} size={48} style={mono0}>{from}</Box>
    <Arrow d={d + 0.05} />
    <Box d={d + 0.1} size={44}>{to}</Box>
  </Row>
);

/** リストの 1 つの要素（Cons の値） */
const Cell: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={44} style={{ ...mono0, padding: "14px 26px", minWidth: 70, textAlign: "center" }}>
    {v}
  </Box>
);
const Tag: React.FC<{ v: string; d: number; color?: string }> = ({ v, d, color = C.fn }) => (
  <Title d={d} size={44} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);
const Diag: React.FC<{ d: number; ch: string }> = ({ d, ch }) => {
  const f = useCurrentFrame();
  return <div style={{ fontSize: 60, color: C.fire, opacity: pop(f, d) }}>{ch}</div>;
};


/** 小さな札（スレッドの番号など） */
const Chip: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={32} style={{ ...mono0, padding: "10px 18px", minWidth: 40, textAlign: "center" }}>
    {v}
  </Box>
);
const T: React.FC<{ k: keyof typeof LOGS; title: string; size?: number; hot?: RegExp; per?: number }> = ({ k, title, size = 30, hot, per = 0.04 }) => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title={title} lines={L(k)} at={at(0.04)} perLine={at(per)} fontSize={size} width={1500} hot={hot} />
    </Center>
  );
};


/** パターンの形を表す札（斜体の PATTERN など、本文の書式を絵で出す） */
const Slot: React.FC<{ v: string; d: number; hot?: boolean }> = ({ v, d, hot }) => (
  <Box d={d} hot={hot} size={36} style={{ ...mono0, padding: "12px 22px", fontStyle: "italic" }}>
    {v}
  </Box>
);
const Kw: React.FC<{ v: string; d: number; color?: string; size?: number }> = ({ v, d, color = C.text, size = 44 }) => (
  <Title d={d} size={size} color={color}>
    <span style={mono0}>{v}</span>
  </Title>
);

/** 最初の行（$ cargo run）と最後の行（プログラムの出力）だけ */
const ends = (k: keyof typeof LOGS) => [LOGS[k][0][0], LOGS[k][0][LOGS[k][0].length - 1]];
/** コードと出力を横に並べる */
const Pair: React.FC<{ snippet: typeof K.L2101; marks: { lines: number[]; at: number }[]; lines: string[]; tAt: number; per: number; cw: number; tw: number; cs?: number; ts?: number; hot?: RegExp; title?: string; maxLines?: number }> = ({ snippet, marks, lines, tAt, per, cw, tw, cs = 32, ts = 28, hot, title = "手元の出力（一部）", maxLines }) => (
  <Row gap={30}>
    <CodePanel snippet={snippet} steps={marks} fontSize={cs} width={cw} maxLines={maxLines} />
    <Terminal title={title} lines={lines} at={tAt} perLine={per} fontSize={ts} width={tw} hot={hot} />
  </Row>
);

/** 1 行ずつ並べるリスト（5 つの力など） */
const List: React.FC<{ items: [string, boolean?][]; d: number; step?: number; size?: number }> = ({ items, d, step = 0.06, size = 40 }) => (
  <Col gap={18}>
    {items.map(([t, hot], i) => (
      <Box key={t} d={d + i * step} hot={hot} size={size} style={{ padding: "14px 30px" }}>
        <span style={{ color: hot ? "#111" : C.fire, marginRight: 20, ...mono0 }}>{i + 1}</span>
        {t}
      </Box>
    ))}
  </Col>
);

/** 最後の行（プログラムの出力）から n 行 */
const tail = (k: keyof typeof LOGS, n: number) => [LOGS[k][0][0], ...LOGS[k][0].slice(-n)];

/** 1 つのブロック（n 番目のコマンド）から、正規表現に合う行だけ */
const blk = (k: keyof typeof LOGS, i: number, re?: RegExp) => (re ? B(k, i).filter((l) => re.test(l)) : B(k, i));
const firstLines = /^\$|^HTTP\/1\.1|^Content-Length|<h1>/;

/* ---------- 導入 ---------- */
const Hook = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2109} highlight={[26, 27, 28, 29, 30]} at={at(0.04)} fontSize={20} width={960} maxLines={13} />
        <Terminal title="手元の出力（一部）" lines={[...blk("l2109c", 0, firstLines), ...blk("l2109c", 1, firstLines)]} at={at(0.3)} perLine={at(0.04)} fontSize={26} width={760} hot={/^HTTP/} />
      </Row>
      <Gap h={30} />
      <Title d={at(0.6)} size={56} color={C.fire}>標準ライブラリだけ、約 40 行</Title>
    </Center>
  );
};
const Question = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.04)} size={110}>
        Web サーバーは、
        <br />
        何をしている？
      </Title>
    </Center>
  );
};
const Answer1st = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.fire}>
        先に答え
      </Title>
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} size={48}>リクエストの文字を読む</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.4)} hot size={48}>決まった形の文字を書き返す</Box>
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Kw v="GET / HTTP/1.1" d={at(0.2)} size={40} color={C.fn} />
        <Arrow d={at(0.45)} />
        <Kw v="HTTP/1.1 200 OK" d={at(0.5)} size={40} color={C.gold} />
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  return (
    <Center>
      <Title d={at(0.02)} size={52} color={C.dim}>
        この動画で分かること
      </Title>
      <Gap h={40} />
      <List items={[["TCP でつながる"], ["リクエストを読む"], ["レスポンスを返す"]]} d={at(0.15)} step={0.12} size={48} />
    </Center>
  );
};
/* ---------- 1 ---------- */
const Ch1 = () => <ChapterCard no="1" title="TCP でつながる" sub="TcpListener" />;
const Protocols = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={40}>
        <Box d={at(0.04)} size={48}>クライアント</Box>
        <Col gap={16} center>
          <Title d={at(0.1)} size={34} color={C.fn}>リクエスト →</Title>
          <Title d={at(0.2)} size={34} color={C.gold}>← レスポンス</Title>
        </Col>
        <Box d={at(0.08)} hot size={48}>サーバー</Box>
      </Row>
      <Gap h={60} />
      <Col gap={20}>
        <Row gap={24}>
          <div style={{ width: 200 }}><Kw v="HTTP" d={at(0.6)} color={C.gold} /></div>
          <Box d={at(0.62)} size={36}>中身の形を決める（上）</Box>
        </Row>
        <Row gap={24}>
          <div style={{ width: 200 }}><Kw v="TCP" d={at(0.45)} color={C.fn} /></div>
          <Box d={at(0.47)} size={36}>データを運ぶ（下）</Box>
        </Row>
      </Col>
    </Center>
  );
};
const L2101 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2101} steps={[{ lines: [4], at: at(0.04) }]} fontSize={32} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.3)} size={38} style={mono0}>127.0.0.1</Box>
        <Title d={at(0.32)} size={32} color={C.dim}>自分の PC</Title>
        <Box d={at(0.5)} hot size={38} style={mono0}>7878</Box>
        <Title d={at(0.52)} size={32} color={C.dim}>ポート（電話のボタンで rust）</Title>
      </Row>
    </Center>
  );
};
const Incoming = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <CodePanel snippet={K.L2101} steps={[{ lines: [6], at: at(0.04) }, { lines: [7], at: at(0.5) }]} fontSize={32} width={1300} />
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.15)} size={38} style={mono0}>incoming()</Box>
        <Arrow d={at(0.2)} />
        <Box d={at(0.25)} size={38}>接続の「試み」が順に来る</Box>
        <Arrow d={at(0.5)} />
        <Box d={at(0.55)} hot size={38} style={mono0}>unwrap</Box>
      </Row>
    </Center>
  );
};
const Run2101 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（サーバー・一部）" lines={ends("l2101")} at={at(0.04)} perLine={at(0.05)} fontSize={30} width={760} hot={/Connection established/} />
        <Terminal title="手元の出力（curl）" lines={B("l2101c", 0)} at={at(0.3)} perLine={at(0.06)} fontSize={28} width={880} bad={/reset/} />
      </Row>
      <Gap h={40} />
      <Row gap={24}>
        <Ok d={at(0.2)} ok size={36}>つながった</Ok>
        <Ok d={at(0.5)} ok={false} size={36}>まだ何も返していない</Ok>
      </Row>
    </Center>
  );
};
const Twice = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.BIND} steps={[{ lines: [8], at: at(0.04) }]} fontSize={26} width={1300} maxLines={4} />
      <Gap h={30} />
      <Terminal title="手元の出力（2 つ目を起動）" lines={wrap(B("twice", 0), 90)} at={at(0.15)} perLine={at(0.04)} fontSize={21} width={1500} bad={/panicked|AddrInUse/} />
    </Center>
  );
};
/* ---------- 2 ---------- */
const Ch2 = () => <ChapterCard no="2" title="リクエストを読む" sub="BufReader" />;
const L2102 = () => {
  const at = useAt();
  return (
    <Center pb={300}>
      <CodePanel snippet={K.L2102} steps={[{ lines: [17], at: at(0.04) }, { lines: [19, 20], at: at(0.2) }, { lines: [21], at: at(0.4) }]} fontSize={30} width={1300} />
      <Gap h={40} />
      <Row gap={20}>
        <Seq items={["GET / HTTP/1.1", "Host: …", "…", '""']} d={at(0.45)} size={32} />
        <Arrow d={at(0.6)} />
        <Box d={at(0.65)} hot size={34}>空の行で止める</Box>
      </Row>
    </Center>
  );
};
const Run2102 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（curl）" lines={[...B("l2102c", 0).slice(0, 1), ...B("l2102c", 1).slice(0, 1)]} at={at(0.04)} perLine={at(0.3)} fontSize={26} width={700} />
        <Terminal title="手元の出力（サーバー・一部）" lines={tail("l2102", 12).slice(1)} at={at(0.1)} perLine={at(0.04)} fontSize={28} width={820} hot={/GET/} />
      </Row>
    </Center>
  );
};
const ReqFmt = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.REQFMT} steps={[{ lines: [226], at: at(0.04) }, { lines: [227], at: at(0.35) }]} fontSize={44} width={1200} />
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.1)} hot size={40} style={mono0}>GET</Box>
        <Box d={at(0.15)} hot size={40} style={mono0}>/</Box>
        <Box d={at(0.2)} hot size={40} style={mono0}>HTTP/1.1</Box>
        <Box d={at(0.6)} size={40} style={mono0}>CRLF ＝ \r\n</Box>
      </Row>
      <Gap h={24} />
      <Title d={at(0.65)} size={32} color={C.dim}>キャリッジリターンとラインフィード（タイプライターの名残り）</Title>
    </Center>
  );
};
/* ---------- 3 ---------- */
const Ch3 = () => <ChapterCard no="3" title="レスポンスを返す" sub="200 OK ・ 404 NOT FOUND" />;
const RespFmt = () => {
  const at = useAt();
  return (
    <Center pb={280}>
      <CodePanel snippet={K.RESPFMT} highlight={[268]} at={at(0.04)} fontSize={44} width={1300} />
      <Gap h={40} />
      <CodePanel snippet={K.RESP200} highlight={[283]} at={at(0.4)} fontSize={44} width={1300} />
      <Gap h={30} />
      <Title d={at(0.6)} size={36} color={C.dim}>ヘッダーも本体もない、いちばん小さい返事</Title>
    </Center>
  );
};
const L2103 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <CodePanel snippet={K.L2103} steps={[{ lines: [25], at: at(0.04) }, { lines: [27], at: at(0.25) }]} fontSize={34} width={1300} />
      <Gap h={30} />
      <Terminal title="手元の出力（curl）" lines={B("l2103c", 0)} at={at(0.5)} perLine={at(0.06)} fontSize={30} width={1300} hot={/^HTTP/} />
    </Center>
  );
};
const Crlf = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Terminal title="手元の出力" lines={B("crlf", 0)} at={at(0.04)} perLine={at(0.06)} fontSize={30} width={1500} hot={/\\r|\\n/} />
      <Gap h={40} />
      <Row gap={16}>
        <Seq items={["O", "K"]} d={at(0.4)} size={40} />
        <Seq items={["\\r", "\\n", "\\r", "\\n"]} d={at(0.5)} size={40} step={0.06} />
      </Row>
      <Gap h={24} />
      <Title d={at(0.65)} size={36}>見えない改行も、ちゃんと送られている</Title>
    </Center>
  );
};
const L2105 = () => {
  const at = useAt();
  return (
    <Center pb={260}>
      <Row gap={30}>
        <CodePanel snippet={K.L2104} highlight={[8, 9]} at={at(0.04)} fontSize={22} width={620} />
        <CodePanel snippet={K.L2105} steps={[{ lines: [30], at: at(0.2) }, { lines: [31, 33, 34], at: at(0.5) }]} fontSize={22} width={1080} />
      </Row>
      <Gap h={40} />
      <Row gap={20}>
        <Box d={at(0.6)} size={32} style={mono0}>ステータス行</Box>
        <Box d={at(0.65)} hot size={32} style={mono0}>Content-Length: 長さ</Box>
        <Box d={at(0.7)} size={32} style={mono0}>本体（HTML）</Box>
      </Row>
    </Center>
  );
};
const Run2105 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Col gap={24}>
          <Terminal title="手元の出力（curl・一部）" lines={blk("l2105c", 0, firstLines)} at={at(0.04)} perLine={at(0.05)} fontSize={26} width={760} hot={/176/} />
          <Terminal title="手元の出力" lines={B("wc", 0).slice(0, 2)} at={at(0.3)} perLine={at(0.06)} fontSize={26} width={760} hot={/176/} />
        </Col>
        <Terminal title="手元の出力（curl・一部）" lines={blk("l2105c", 1, firstLines)} at={at(0.6)} perLine={at(0.05)} fontSize={26} width={840} hot={/something-else|200 OK/} />
      </Row>
      <Gap h={30} />
      <Box d={at(0.75)} hot size={34}>どこを頼まれても、同じ HTML</Box>
    </Center>
  );
};
const L2106 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2106} steps={[{ lines: [21], at: at(0.04) }, { lines: [23], at: at(0.3) }, { lines: [33, 34, 35], at: at(0.6) }]} fontSize={20} width={1040} />
        <Terminal title="手元の出力（curl）" lines={B("l2106c", 1)} at={at(0.65)} perLine={at(0.06)} fontSize={24} width={640} bad={/Empty reply/} />
      </Row>
    </Center>
  );
};
const L2107 = () => {
  const at = useAt();
  return (
    <Center pb={290}>
      <CodePanel snippet={K.L2107} steps={[{ lines: [34], at: at(0.04) }, { lines: [35], at: at(0.3) }]} fontSize={22} width={1300} />
      <Gap h={24} />
      <CodePanel snippet={K.L2108} highlight={[8, 9]} at={at(0.45)} fontSize={24} width={1300} />
    </Center>
  );
};
const L2109 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <CodePanel snippet={K.L2109} steps={[{ lines: [26, 27, 28, 29, 30], at: at(0.04) }, { lines: [32, 33, 34, 35, 36, 37, 38], at: at(0.6) }]} fontSize={22} width={1100} maxLines={13} />
        <Col gap={24}>
          <Box d={at(0.2)} size={34} style={mono0}>200 OK ・ hello.html</Box>
          <Box d={at(0.3)} size={34} style={mono0}>404 NOT FOUND ・ 404.html</Box>
          <Title d={at(0.4)} size={34} color={C.dim}>違うのはこの 2 つだけ</Title>
          <Gap h={20} />
          <Box d={at(0.65)} hot size={34}>残りは 1 か所</Box>
        </Col>
      </Row>
    </Center>
  );
};
const Run2109 = () => {
  const at = useAt();
  return (
    <Center pb={240}>
      <Row gap={30}>
        <Terminal title="手元の出力（curl・一部）" lines={blk("l2109c", 0, firstLines)} at={at(0.04)} perLine={at(0.05)} fontSize={28} width={780} hot={/200 OK/} />
        <Terminal title="手元の出力（curl・一部）" lines={blk("l2109c", 1, firstLines)} at={at(0.35)} perLine={at(0.05)} fontSize={28} width={780} bad={/404 NOT FOUND|Oops/} />
      </Row>
      <Gap h={40} />
      <Box d={at(0.6)} hot size={36}>頼まれた道で、返事を変えられた</Box>
    </Center>
  );
};
const Single = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={24}>
        <Box d={at(0.04)} hot size={44}>スレッド 1 つ</Box>
        <Arrow d={at(0.15)} />
        <Seq items={["リクエスト 1", "リクエスト 2", "リクエスト 3"]} d={at(0.25)} size={36} step={0.08} />
      </Row>
      <Gap h={50} />
      <Title d={at(0.5)} size={44}>1 つずつしか返せない</Title>
    </Center>
  );
};

/* ---------- まとめ ---------- */
const Recap = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ["待つ", "TcpListener::bind → incoming", C.fn, 0.04],
    ["読む", "BufReader → 1 行目", C.gold, 0.3],
    ["返す", "ステータス行・ヘッダー・本体", C.fire, 0.6],
  ];
  return (
    <Center pb={260}>
      <Col gap={30}>
        {rows.map(([h, code, color, d]) => (
          <Row key={h} gap={20}>
            <div style={{ width: 200 }}>
              <Title d={at(d)} size={48} color={color}>{h}</Title>
            </div>
            <Box d={at(d + 0.04)} size={38} style={mono0}>{code}</Box>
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
      <Gap h={40} />
      <Row gap={24}>
        <Box d={at(0.1)} size={48}>リクエストの文字を読む</Box>
        <Arrow d={at(0.3)} />
        <Box d={at(0.4)} hot size={48}>決まった形の文字を書き返す</Box>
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
        The Rust Programming Language 第 21 章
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
        次回：サーバーをマルチスレッドにする
      </Sticker>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  question: Question,
  answer1st: Answer1st,
  map: MapScene,
  ch1: Ch1,
  protocols: Protocols,
  l2101: L2101,
  incoming: Incoming,
  run2101: Run2101,
  twice: Twice,
  ch2: Ch2,
  l2102: L2102,
  run2102: Run2102,
  reqfmt: ReqFmt,
  ch3: Ch3,
  respfmt: RespFmt,
  l2103: L2103,
  crlf: Crlf,
  l2105: L2105,
  run2105: Run2105,
  l2106: L2106,
  l2107: L2107,
  l2109: L2109,
  run2109: Run2109,
  single: Single,
  recap: Recap,
  answer: Answer,
  outro: Outro,
};
