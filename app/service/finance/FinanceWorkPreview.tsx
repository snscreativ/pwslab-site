import type { CSSProperties } from "react";
import styles from "./FinanceWorkPreview.module.css";

const previews = {
  import: { title: "ファイル取込", columns: ["ファイル", "形式", "状態"], rows: [["銀行明細", "CSV", "取込済"], ["売上台帳", "CSV", "取込済"], ["請求一覧", "CSV", "取込済"]], chart: "progress" },
  invoice: { title: "請求書一覧", columns: ["発行日", "明細", "金額"], rows: [["06/04", "保守費", "¥48,000"], ["06/07", "制作費", "¥72,000"], ["06/12", "利用料", "¥36,000"]], chart: "documents" },
  receivable: { title: "入金管理表", columns: ["入金日", "金額", "状態"], rows: [["06/10", "¥48,000", "入金済"], ["06/17", "¥72,000", "照合済"], ["06/30", "¥36,000", "入金待"]], chart: "none" },
  payable: { title: "支払予定表", columns: ["支払日", "金額", "状態"], rows: [["06/20", "¥35,000", "確認済"], ["06/25", "¥58,000", "承認待"], ["06/30", "¥24,000", "支払予定"]], chart: "none" },
  expenses: { title: "経費申請一覧", columns: ["日付", "科目", "金額"], rows: [["06/05", "交通費", "¥1,240"], ["06/12", "通信費", "¥3,800"], ["06/18", "消耗品", "¥5,600"]], chart: "documents" },
  matching: { title: "仕訳・取引照合", columns: ["確認項目", "対象", "結果"], rows: [["金額一致", "入出金", "一致"], ["科目確認", "仕訳", "確認済"], ["原本添付", "証憑", "確認済"]], chart: "checks" },
  close: { title: "月次チェック", columns: ["確認項目", "担当", "進捗"], rows: [["入金消込", "経理", "完了"], ["残高突合", "経理", "完了"], ["締め承認", "責任者", "確認"]], chart: "checks" },
  variance: { title: "予実比較", columns: ["科目", "予算／実績", "差異"], rows: [["売上", "120／114", "−6"], ["原価", "58／56", "−2"], ["販管費", "36／40", "+4"]], chart: "bars" },
  forecast: { title: "資金繰り予測", columns: ["月", "収支", "残高"], rows: [["7月", "+12", "84"], ["8月", "−8", "76"], ["9月", "+15", "91"]], chart: "line" },
  report: { title: "経営会議資料", columns: ["論点", "確認材料", "担当"], rows: [["売上差異", "要因分析", "SW"], ["支出見通し", "資金予測", "SW"], ["次月方針", "最終判断", "PW"]], chart: "none" },
} as const;

export type FinancePreview = keyof typeof previews;

export default function FinanceWorkPreview({ type, compact = false }: { type: FinancePreview; compact?: boolean }) {
  const { title, columns, rows, chart } = previews[type];
  const dashboard = compact && (type === "variance" || type === "forecast") ? type : undefined;
  const columnTypes = columns.map((column) =>
    ["金額", "予算／実績", "差異", "収支", "残高"].includes(column)
      ? "amount"
      : ["状態", "結果", "進捗"].includes(column) ? "status" : undefined,
  );
  return (
    <div className={styles.screen} data-preview-mode={compact ? "compact" : undefined} data-dashboard={dashboard} aria-hidden="true">
      <div className={styles.toolbar}><span>{title}</span><span className={styles.sample}>{type === "forecast" || type === "variance" ? "単位：千円／例" : "例"}</span></div>
      {chart === "documents" && (
        <div className={styles.documents}>
          <svg viewBox="0 0 126 30" aria-hidden="true">
            <path className={styles.transferLine} d="M24 15h78m-5-4 5 4-5 4" />
            <g className={styles.document}><rect x="9" y="4" width="19" height="23" rx="2" /><path d="M13 10h11m-11 5h11m-11 5h8" /></g>
            <g className={styles.document}><rect x="2" y="1" width="19" height="23" rx="2" /><path d="M6 7h11m-11 5h11m-11 5h8" /></g>
            <path className={styles.folder} d="M104 8h9l3 3h8v15h-20Z" />
          </svg>
        </div>
      )}
      {chart === "progress" && <div className={styles.progress}><span /></div>}
      {(chart === "line" || chart === "bars") && (
        <svg viewBox="0 0 120 30" preserveAspectRatio={dashboard ? "none" : undefined} className={styles.chart} aria-hidden="true">
          <path className={styles.gridlines} d="M0 8h120M0 17h120M0 26h120" />
          {chart === "bars" ? [20, 17, 13, 16, 11, 15].map((h, i) => (
            <rect key={i} x={10 + i * 17} y={27 - h} width="10" height={h} rx="1" className={styles.bar} data-actual={i % 2 === 1} />
          )) : <path className={styles.trend} d="M4 20 27 15 54 19 79 11 114 5" pathLength="1" />}
        </svg>
      )}
      <table className={styles.table}>
        <colgroup>{columns.map((column, i) => <col key={column} data-column={columnTypes[i]} />)}</colgroup>
        <thead><tr>{columns.map((column, i) => <th key={column} data-column={columnTypes[i]}>{column}</th>)}</tr></thead>
        <tbody>{rows.map(([label, detail, status], i) => (
          <tr key={label} style={{ "--row": i } as CSSProperties}>
            <td>{label}</td><td data-column={columnTypes[1]}>{detail}</td><td data-column={columnTypes[2]} data-status>{chart === "checks" && i < 2 && <span className={styles.check}>✓ </span>}{status}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
