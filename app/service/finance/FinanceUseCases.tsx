import FinanceWorkPreview, { type FinancePreview } from "./FinanceWorkPreview";
import styles from "./FinanceUseCases.module.css";

const cases: { title: string; detail: string; preview: FinancePreview }[] = [
  { title: "請求書・証憑管理", detail: "書類を集めて明細を整理し、未回収の証憑を共有する。", preview: "invoice" },
  { title: "売掛金・入金管理", detail: "入金明細を売掛金と突き合わせ、未回収残高を更新する。", preview: "receivable" },
  { title: "買掛金・支払管理", detail: "請求内容と支払期日を照合し、承認が必要な支払を整理する。", preview: "payable" },
  { title: "経費精算", detail: "申請と領収書の明細を確認し、不足や差し戻し項目を共有する。", preview: "expenses" },
  { title: "仕訳・データ照合", detail: "会計データと原本を突き合わせ、差異や確認事項をまとめる。", preview: "matching" },
  { title: "月次決算支援", detail: "締め作業の進捗と残高の確認結果をまとめ、PWに報告する。", preview: "close" },
  { title: "資金繰り管理", detail: "入出金の予定を反映し、月ごとの資金残高を試算する。", preview: "forecast" },
  { title: "予実管理・差異分析", detail: "予算と実績を比較し、差異が出た項目と要因を整理する。", preview: "variance" },
  { title: "経営資料作成", detail: "変動要因と今後の見通しをまとめ、経営会議の論点を整理する。", preview: "report" },
];

export default function FinanceUseCases() {
  return (
    <section className={`p-fin-section ${styles.section}`} id="use-cases" aria-labelledby="finance-use-cases-title">
      <div className="p-fin-inner">
        <p className="p-fin-label">USE CASES</p>
        <h2 className={styles.heading} id="finance-use-cases-title">
          さまざまな財務経理業務に、<br />
          Silicon <span className={styles.headingEnd}>Workerを。</span>
        </h2>
        <p className="p-fin-lead">企業ごとの業務内容や既存システムに合わせて、Silicon Workerの役割を設計します。</p>
        <ul className={styles.grid}>
          {cases.map(({ title, detail, preview }) => (
            <li className={styles.card} key={preview}>
              <h3>{title}</h3>
              <p>{detail}</p>
              <FinanceWorkPreview type={preview} />
            </li>
          ))}
        </ul>
        <p className={styles.note}>※掲載内容は活用例です。画面のデータ・金額は架空です。</p>
        <a className={styles.link} href="#working">PWとSWが未回収残高を確認する会話例を見る <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
