import { liveChatParticipants } from "./ChatParticipants";
import styles from "./FinanceComparison.module.css";

const rows = [
  ["AIの位置づけ", "業務を支援するツール", "役割を持つチームメンバー"],
  ["導入の考え方", "業務に合わせてAIを活用", "業務に合わせてSWを設計・配属"],
  ["業務の進め方", "AIの機能を利用して業務を効率化", "PWとSWが役割を分担して業務を進める"],
  ["情報共有", "ツールへの入力・設定・結果確認", "チーム内での依頼・報告・確認"],
  ["導入後", "ツールの活用・運用改善", "フィードバックを通じたチームの成長"],
  ["目指すもの", "業務の効率化", "業務効率化から経営判断への貢献まで"],
];

const exchanges = [
  { path: "M75 2 C75 26 33 49 50 98", reverse: false, begin: "0s" },
  { path: "M75 2 C76 35 111 57 150 98", reverse: true, begin: "2.5s" },
  { path: "M225 2 C224 35 189 57 150 98", reverse: false, begin: "4.8s" },
  { path: "M225 2 C225 26 267 49 250 98", reverse: true, begin: "7.3s" },
];

function Person({ id, label }: { id: keyof typeof liveChatParticipants; label: string }) {
  const person = liveChatParticipants[id];
  return (
    <span className={styles.person} data-kind={person.badge}>
      <img src={`/images/finance/${person.image}.webp`} alt="" width="56" height="56" loading="lazy" />
      <span>{person.badge.toUpperCase()} <span className={styles.flowLabel}>{label}</span></span>
    </span>
  );
}

export default function FinanceComparison() {
  return (
    <section className={`p-fin-section ${styles.section}`} id="comparison" aria-labelledby="finance-comparison-title">
      <div className="p-fin-inner">
        <p className="p-fin-label">COMPARISON</p>
        <h2 id="finance-comparison-title">AIを使う財務経理から、<br />AIと働く財務経理へ。</h2>
        <p className="p-fin-lead">
          AIを業務に取り入れるだけでなく、AIをチームの一員として迎える。<br />
          PwSは、財務経理の仕事の進め方そのものを設計します。
        </p>
        <div className={styles.diagrams}>
          <article className={styles.panel}>
            <h3>一般的なAIツール活用型</h3>
            <div className={styles.toolFlow}>
              <Person id="pw" label="経理担当" />
              <span className={styles.arrow}><span>入力・<wbr />設定</span>→</span>
              <div className={styles.tool}>
                <svg viewBox="0 0 40 34" width="36" height="32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="36" height="24" rx="3" /><path d="M13 32h14m-7-6v6m-9-14 5-5 4 3 8-7" />
                </svg>
                <span>AI<wbr /><span className={styles.flowLabel}>ツール</span></span>
              </div>
              <span className={styles.arrow}><span>結果<wbr />確認</span>→</span>
              <span className={styles.result}>業務の<br />効率化</span>
            </div>
          </article>
          <article className={`${styles.panel} ${styles.teamPanel}`}>
            <h3>PwSのSilicon Workerチーム型</h3>
            <div className={styles.teamFlow}>
              <div className={styles.people}>
                <Person id="pw" label="経理担当" /><Person id="financeDirector" label="財務責任者" />
              </div>
              <div className={styles.exchange}>
                <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="finance-comparison-exchange" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#cb8560" /><stop offset="1" stopColor="#6a9bc4" />
                    </linearGradient>
                  </defs>
                  {exchanges.map(({ path, reverse, begin }, index) => {
                    const id = "finance-exchange-" + index;
                    return (
                      <g key={id}>
                        <path id={id} className={styles.exchangePath} d={path} />
                        <circle className={styles.packet} r="2.45" fill={reverse ? "#437ca9" : "#b97048"} opacity="0">
                          <animateMotion begin={begin} dur="10s" repeatCount="indefinite" calcMode="linear"
                            keyPoints={reverse ? "1;0;0" : "0;1;1"} keyTimes="0;.23;1">
                            <mpath href={"#" + id} />
                          </animateMotion>
                          <animate attributeName="opacity" begin={begin} dur="10s" repeatCount="indefinite"
                            values="0;1;1;0;0" keyTimes="0;.025;.20;.23;1" />
                        </circle>
                      </g>
                    );
                  })}
                </svg>
                <span className={styles.exchangeLabel}>依頼・報告・確認</span>
              </div>
              <div className={styles.people}>
                <Person id="takahashi" label="証憑整理" /><Person id="sato" label="差異分析" /><Person id="suzuki" label="予測更新" />
              </div>
              <p className={styles.goal}>月次の記録から経営判断まで</p>
            </div>
          </article>
        </div>
        <table className={styles.table} aria-label="財務経理におけるAI活用の比較">
          <thead><tr><th scope="col">比較項目</th><th scope="col">一般的なAIツール活用型</th><th scope="col">PwSのSilicon Workerチーム型</th></tr></thead>
          <tbody>{rows.map(([label, tool, team]) => (
            <tr key={label}><th scope="row">{label}</th><td>{tool}</td><td><span className={styles.teamValue}>{team}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
