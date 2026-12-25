import s from "./page.module.css";

const nodes = [
  [100, 92, "P"], [300, 92, "S"], [360, 200, "S"],
  [300, 308, "P"], [100, 308, "S"], [40, 200, "P"],
] as const;
const links = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,3],[1,4],[2,5],[0,2],[1,5],[2,4],[3,5]];

export default function Network() {
  return (
    <svg viewBox="0 0 400 400" className={s.network} role="img"
      aria-label="人（P）とAI（S）の混成チーム。オーナーはP、マネージャーはS。P同士、S同士、人とAIが直接、双方向に対話します。">
        <defs>
          <marker id="kmd-tip" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse">
            <path d="M0 0L7 3.5L0 7Z" fill="#627791"/>
          </marker>
        </defs>
        <g fill="none" stroke="#aabed4" opacity=".48">
          {[137,165,192].map(r => <circle key={r} cx="200" cy="200" r={r} strokeDasharray="2 4"/>)}
          {[28,90,152].map(angle => (
            <g key={angle} transform={`rotate(${angle} 200 200)`}>
              <ellipse cx="200" cy="200" rx="196" ry="82"/>
              <circle cx="4" cy="200" r="4" fill="#e07820"/>
              <circle cx="396" cy="200" r="4" fill="#385680"/>
            </g>
          ))}
        </g>
      {links.map(([a,b],i) => {
        const [x,y] = nodes[a], [u,v] = nodes[b];
        const inset = 29 / Math.hypot(u-x,v-y);
        const dx = (u-x)*inset, dy = (v-y)*inset;
        const marker = "url(#kmd-tip)";
        return <line key={i} x1={x+dx} y1={y+dy} x2={u-dx} y2={v-dy}
          markerStart={marker} markerEnd={marker} stroke={i<6 ? "#627791" : "#94a9bf"}
          strokeDasharray={i<6 ? undefined : "5 4"} strokeWidth="1.4"/>;
      })}
      {nodes.map(([x,y,type],i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="27" fill="white" stroke={type==="P" ? "#e07820" : "#486494"}/>
          <circle r="22" fill={type==="P" ? "#fde0c7" : "#c1cade"}/>
          <text y="7" fontSize="21" fontWeight="700" fill="currentColor" textAnchor="middle">{type}</text>
        </g>
      ))}
        <g textAnchor="middle" fill="currentColor" fontWeight="600" stroke="white" strokeWidth="5" paintOrder="stroke">
          <text x="100" y="46" fontSize="15">プロジェクトオーナー</text>
          <text x="300" y="46" fontSize="15">プロジェクトマネージャー</text>
          <rect x="122" y="180" width="156" height="40" fill="white" rx="20"/>
          <text x="200" y="206" fontSize="17">Team Formation</text>
          <text x="200" y="355" fontSize="15">AIのプロジェクトマネージャーが人とAIの進捗を管理</text>
          <text x="200" y="386" fontSize="18">P ↔ P　　 P ↔ S　　 S ↔ S</text>
        </g>
    </svg>
  );
}
