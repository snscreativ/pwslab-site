import type { Mode } from "./modes";

const paths = {
  human: "M12 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9M4 22v-2a8 7 0 0 1 16 0v2Z",
  AI: "M2 5Q2 2 5 2H19Q22 2 22 5V19Q22 22 19 22H5Q2 22 2 19ZM6 16l3-8 3 8m-5-3h4m5-5v8",
  file: "M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8m-8 4h6",
  system: "M2 4h20v16H2ZM2 9h20M6 6.5h1m3 0h1M6 13h12m-12 3h8",
  folder: "M2 5h8l2 3h10v12H2ZM2 11h20",
  calc: "M4 2h16v20H4ZM7 6h10M8 11h1m3 0h1m3 0h1m-9 4h1m3 0h1m3 0v4m-8 0h1m3 0h1",
  team: "M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 7 0 0 1 14 0M16 5a4 4 0 0 1 0 7m1 3q5 1 5 6",
  chat: "M2 4h20v13H10l-6 5v-5H2ZM7 9h10M7 13h6",
  pay: "M2 5h20v14H2ZM9 8l3 4 3-4m-3 4v5m-3-5h6m-6 2.5h6",
  picture: "M2 3h20v18H2ZM2 18l7-8 6 7 3-4 4 5M17 8h.5",
  video: "M2 5h14v14H2ZM16 10l6-4v12l-6-4Z",
  chart: "M3 3v18h18M7 16v-5m5 5V5m5 11V8",
  slides: "M2 3h20v14H2ZM12 17v5m-5 0 5-5 5 5M6 13l4-5 3 3 5-5",
  code: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
  arrow: "M2 12h19m-7-7 7 7-7 7",
};

export function productIcon(name: string): keyof typeof paths {
  return Object.hasOwn(paths, name) ? name as keyof typeof paths : "system";
}

export function Icon({ kind }: { kind: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill={kind === "human" ? "#475569" : kind === "system" ? "#E2E8F0" : "none"}
    stroke={kind === "human" || kind === "system" ? "#475569" : "currentColor"} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[kind]} />
  </svg>;
}

function SymbolAt({x,y,kind}: {x:number;y:number;kind:keyof typeof paths}) {
  return <g transform={`translate(${x-13} ${y-13})`}><Icon kind={kind}/></g>
}

const routes = {
  A: ["M48 78H105", "M105 96H48", "M268 87H303"],
  B: ["M48 87H104", "M232 115V90"],
  C: ["M45 73H88", "M199 88L232 34", "M199 88H232", "M199 88L232 142", "M88 103H45"],
};

export function Diagram({mode, flow = false}: {mode:Mode; flow?:boolean}) {
  const {id, caption} = mode;
  return <svg className="diagram" viewBox="0 0 360 180" role="img" aria-label={caption} textAnchor="middle" fontSize="14" fontWeight="600" fill="#334155">
    <SymbolAt x={25} y={80} kind="human"/><text x="25" y="113">人</text>
    {id === "A" && <>
      <text x="78" y="62">対話</text>
      <path className="link" d="M48 78h57l-6-5m6 5-6 5M105 96H48l6-5m-6 5 6 5M268 87h35l-6-5m6 5-6 5"/>
      <text x="186" y="36">AIワークスペース</text>
      <rect className="node" x="109" y="47" width="154" height="82" rx="7"/>
      <SymbolAt kind="AI" x={186} y={74}/>
      <text x="186" y="109">AI：思考・分析・生成</text>
      <SymbolAt kind="file" x={334} y={80}/><text x="334" y="113">成果物</text>
    </>}
    {id === "B" && <>
      <text x="76" y="66">操作</text>
      <path className="link" d="M48 87h56l-6-5m6 5-6 5"/>
      <rect x="111" y="10" width="242" height="159" rx="7" fill="#f8fafc" stroke="#94a3b8"/>
      <SymbolAt kind="system" x={183} y={32}/><text x="243" y="37">業務システム</text>
      <rect x="127" y="53" width="210" height="32" rx="7" fill="#e2e8f0"/>
      <text x="232" y="74">人が行う業務・作業</text>
      <path className="link" d="M232 115V90l-5 5m5-5 5 5M227 110l5 5 5-5"/>
      <rect className="node" x="146" y="118" width="172" height="38" rx="7"/>
      <SymbolAt kind="AI" x={171} y={137}/><text x="249" y="142">組み込まれたAI</text>
    </>}
    {id === "C" && <>
      <text x="68" y="58">委任</text><text x="68" y="127">報告</text>
      <path className="link" d="M45 73h43l-6-5m6 5-6 5M88 103H45l6-5m-6 5 6 5"/>
      <rect className="node" x="93" y="47" width="106" height="82" rx="7"/>
      <SymbolAt kind="AI" x={146} y={74}/><text x="146" y="109">AI：判断・実行</text>
      {["メール・ストレージ","会計・労務","CRM・その他"].map((s,i)=>
        <g key={s}>
          <path className="link" strokeDasharray="4 3" d={`M199 88L232 ${34+54*i}`}/>
          <rect x="233" y={10+54*i} width="126" height="48" rx="7" fill="#e2e8f0"/>
          <g transform={`translate(287 ${12+54*i}) scale(.7)`}><Icon kind="system"/></g>
          <text x="296" y={48+54*i} fontSize="13">{s}</text>
        </g>)}
      <text x="155" y="159">API・MCP・GUI等</text>
    </>}
    {flow && <g className="signals">{routes[id].map(d =>
      <path key={d} className="signal" d={d} pathLength="100"/>
    )}</g>}
  </svg>
}
