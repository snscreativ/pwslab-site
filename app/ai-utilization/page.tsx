import type { Metadata } from "next";
import Button from "@/components/Button";
import { Diagram, Icon, productIcon } from "./Diagrams";
import { modes } from "./modes";
import products from "./products.json";
import Simulation from "./Simulation";
import OverviewCard from "./OverviewCard";
import "./ai.css";

const title = "AI活用の3つの形態とは？汎用AI・組み込みAI・AI業務協働";
const description = "AIの利用形態を「汎用AIアシスタント型」「AI組み込み型」「AI業務協働型」の3つに分類。人とAIの役割、業務システムとの関係、具体的な活用事例を図解でわかりやすく解説します。";
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/ai-utilization/" },
  openGraph: { title, description, url: "/ai-utilization/", locale: "ja_JP", type: "article" },
  twitter: { card: "summary", title, description },
};

const workspaces = ["ChatGPT", "Claude", "Genspark"];

const outputs = [
  ["文章・企画書", "file"], ["画像・デザイン", "picture"], ["動画・音声", "video"],
  ["分析・計算", "chart"], ["プレゼン資料", "slides"], ["プログラム", "code"],
] as const;
const workflow = [
  ["01","メールシステム","請求書が添付されたメールを収集する"],
  ["02","ストレージ","請求書を保存し、分類・整理する"],
  ["03","会計システム","請求書情報を読み取り、取引を登録する"],
  ["04","取引先管理システム","取引先情報や登録内容を照合する"],
  ["05","レポーティング","処理結果・未処理事項・例外事項を整理する"],
];
const connections = [
  ["API", "システムが公開する機能を直接呼び出す。"],
  ["MCP", "標準化された接続方式で外部ツールやデータを利用する。"],
  ["Computer Use", "画面を認識し、人と同様にクリックや入力を行う。"],
  ["ブラウザ自動操作", "Playwright等を利用してWebシステムを操作する。"],
  ["RPA連携", "既存の自動化プログラムを利用して作業を実行する。"],
  ["ファイル連携", "CSVやExcel等を介してデータを受け渡す。"],
];
const comparison = [
  ["利用目的","成果物の生成","個別作業の支援","業務の委任・遂行"],
  ["AIの役割","相談・分析・生成","作業支援","業務遂行"],
  ["人の役割","指示・対話","システム操作","委任・監督"],
  ["主な作業環境","AIワークスペース","個別業務システム","外部業務システム"],
  ["業務システムの操作主体","主に人、または操作を伴わない","主に人","主にAI"],
  ["活動範囲","汎用的","当該業務システム中心","システム横断も可能"],
  ["成果","生成された成果物","個別作業の処理結果","業務の遂行結果"],
  ["代表的な利用例","ChatGPT等による資料作成","Box AI等による文書分析","AIによる外部システム操作"],
];

function Overview() {
  return <div className="three">
    {modes.map(mode =>
      <OverviewCard key={mode.id} id={mode.id}>
        <strong>{mode.id}｜{mode.name}</strong>
        <h3>{mode.tag}</h3>
        <Diagram mode={mode} flow/>
        <Icon kind="arrow"/>
      </OverviewCard>)}
  </div>
}

function Outputs() {
  return <>
    <h3>具体的なアウトプット</h3>
    <div className="tiles">{outputs.map(([s,kind]) =>
      <div key={s}><Icon kind={kind}/>{s}</div>)}</div>
    <div className="usage">
      <h3>利用シーン</h3>
      <p>例えば、営業担当者がAIに新規顧客向けの提案書作成を依頼します。AIと対話しながら提案内容を検討し、文章やグラフ、プレゼン資料を生成します。</p>
      <p>代表的なサービス：{workspaces.join("、")}など。</p>
    </div>
  </>
}

function Products() {
  return (
    <div className="products">
      <h3>業務システム別の活用例</h3>
      <div className="product-grid">
        {products.map(({title, description, example, human, ai, icon}) => (
          <article key={title}>
            <h4><Icon kind={productIcon(icon)}/>{title}</h4>
            <p>{description}</p>
            <small>{example}</small>
            <div className="instruction"><b><Icon kind="human"/>人の操作・指示</b>{human}</div>
            <svg className="handoff" width="24" height="26" viewBox="0 0 24 26" aria-hidden="true">
              <path d="M12 3V23M6 17l6 6 6-6" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="3" r="3" fill="currentColor"/>
            </svg>
            <div className="assistance"><b><Icon kind="AI"/>AIによる支援</b>{ai}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

function References() {
  return (
    <details className="references">
      <summary>参考資料・出典</summary>
      <ul>
        {products.flatMap(product => product.sources).map(({url, title, publisher}) => (
          <li key={url}>
            <span>{publisher}</span>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={title + "（新しいタブで開く）"}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function Workflow() {
  return <>
    <h3>具体的な業務遂行イメージ</h3>
    <p>例えば、経理担当者がAIに請求書の収集から会計システムへの登録、処理結果の報告までを委任します。</p>
    <div className="flow">
      <div className="note"><h4><Icon kind="human"/>人からの業務委任</h4>「今月の請求書を収集し、会計システムへの登録と照合を行い、結果を報告してください。」</div>
      <Icon kind="arrow"/>
      <div className="execution">
        <h4><Icon kind="AI"/>AIによる業務遂行</h4>
        {workflow.map(([num,system,task]) =>
          <div className="step" key={num}><b>{num}</b><strong><Icon kind="system"/>{system}</strong><span>{task}</span></div>)}
      </div>
      <Icon kind="arrow"/>
      <div className="note"><h4><Icon kind="human"/>業務遂行結果の報告</h4>処理完了件数、未処理件数、確認が必要な事項を人へ報告する。必要に応じて人が確認・承認する。</div>
    </div>
    <h3>AIは、どのように業務システムを操作するのか？</h3>
    <p>AIは、外部システムと接続するためのさまざまな技術を利用します。</p>
    <dl className="tiles">{connections.map(([term,desc]) =>
      <div key={term}><dt>{term}</dt><dd>{desc}</dd></div>)}</dl>
    <p>実際の業務では、対象システムの仕様や利用権限に応じて、これらの技術を単独または組み合わせて利用します。</p>
    <p>なお、上記の経理業務フローは実現イメージであり、特定の製品の実装実績を示すものではない。</p>
  </>
}

function Comparison() {
  return <section id="compare">
    <div className="wrap">
      <h2>3つの利用形態を比較する</h2>
      <p>同じAI活用でも、人とAIの役割は異なる。</p>
      <div className="structures">
        {modes.map(mode =>
          <figure key={mode.id} data-mode={mode.id}>
            <strong>{mode.id}｜{mode.name}</strong>
            <Diagram mode={mode}/>
          </figure>)}
      </div>
      <div className="matrix" tabIndex={0} role="region" aria-label="比較">
        <table>
          <thead><tr><th>比較項目</th>{modes.map(m =>
            <th scope="col" key={m.id} data-mode={m.id}>{m.id}：{m.name}</th>)}</tr></thead>
          <tbody>{comparison.map(([key,...cells]) =>
            <tr key={key}><th scope="row">{key}</th>{cells.map(s=><td key={s}>{s}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3>分類にあたっての重要な考え方</h3>
      <p>この分類は、AI製品そのものを分類するものではありません。</p><p>同一のAI製品であっても、利用方法によって異なるカテゴリーに該当する場合があります。</p>
      <div className="fork">
        <div><b>汎用AIワークスペース</b><br/>{workspaces.join("・")}</div>
        <svg aria-hidden="true" viewBox="0 0 320 48" width="320">
          <path className="link" d="M160 0L10 42l10 4m-10-4 6-9M160 0l150 42-10 4m10-4-6-9"/>
        </svg>
        <div data-mode="A"><strong>A：汎用AIアシスタント型</strong><br/>対話・成果物生成</div>
        <div data-mode="C"><strong>C：AI業務協働型</strong><br/>外部ツール操作・業務遂行</div>
      </div>
      <p>また、AIエージェントという技術的概念は、A・B・Cのいずれにも存在し得ます。そのため、本分類ではAIエージェントという言葉を特定のカテゴリー名称として使用しません。</p>
    </div>
  </section>
}

export default function Page() {
  return <main className="ai-guide" id="ai-top">
    <section className="hero">
      <div className="wrap">
        <div className="eyebrow">THREE WAYS OF USING AI</div>
        <h1>AIを使うとは、<br/>何をすることなのか。</h1>
        <p>同じ「AIを使う」という言葉でも、<br/>その実態は大きく異なります。</p>
        <div className="verbs">{modes.map(m => <div key={m.id}>{m.tag}</div>)}</div>
        <p>人とAIの関係性から、AIの利用形態を3つに整理します。</p>
        <div className="letters">
          {modes.map(m =>
            <a key={m.id} href={"#"+m.id} data-mode={m.id}>
              <b>{m.id}</b>
              <span className="verb">{m.verb}</span>
              <span>{m.name}</span>
              <span>{m.tag}</span>
            </a>)}
        </div>
      </div>
    </section>
    <nav aria-label="ページ内リンク">
      <div className="wrap">
        {modes.map(m => <a key={m.id} data-mode={m.id} href={"#"+m.id}>{m.id}</a>)}
        <a href="#compare">比較</a><a href="#simulation">活用事例</a>
      </div>
    </nav>
    <section id="overview">
      <div className="wrap">
        <h2>AIの3つの利用形態</h2>
        <p>AIの利用形態は、3つの視点で整理できる。</p>
        <Overview/>
        <div className="copy">
          <b>分類軸：人とAIの関係性、業務における役割、業務ツールの操作主体</b>
          <p>AIの利用形態は、AIの性能や製品の種類だけで決まるものではありません。人がAIに何を求めるのか。AIが業務の中でどのような役割を担うのか。そして、誰が業務システムを操作するのか。これらの違いから、AIの利用形態をA・B・Cの3つに整理します。</p>
          <p>この3つは、技術的な優劣や進化の段階を示すものではありません。</p>
        </div>
      </div>
    </section>
    {modes.map(mode =>
      <section key={mode.id} id={mode.id} data-mode={mode.id}>
        <div className="wrap">
          <div className="detail">
            <div>
              <h2>{mode.id}｜{mode.name}</h2>
              <div className="eyebrow">{mode.english}</div>
              <strong>{mode.tag}</strong>
              {mode.intro.map(s=><p key={s}>{s}</p>)}
            </div>
            <figure><Diagram mode={mode} flow/><figcaption>{mode.caption}</figcaption></figure>
          </div>
          {mode.id === "A" && <Outputs/>}
          {mode.id === "C" && <Workflow/>}
        </div>
        {mode.id === "B" && <Products/>}
      </section>)}
    <Comparison/>
    <section id="simulation">
      <div className="wrap">
        <h2>同じ業務で、3つのAI活用を比較する</h2>
        <h3>業務別AI活用シミュレーション</h3>
        <p>同じ業務に対する、3つの利用形態の違いを確認する。</p>
        <Simulation/>
      </div>
    </section>
    <section className="closing">
      <div className="wrap">
        <div className="eyebrow">UNDERSTANDING AI UTILIZATION</div>
        <h2>あなたの会社は、<br/>どのようにAIを使っていますか？</h2>
        <div className="recap">{modes.map(m =>
          <div key={m.id} data-mode={m.id}>
            <strong><a href={"#"+m.id}>{m.id}｜{m.name}</a></strong>
            <p>{m.tag}</p>
          </div>)}</div>
        <p>AIを導入すること自体が目的ではありません。</p>
        <p>大切なのは、人とAIがどのような役割を担い、どのように業務を行うのかを理解すること。</p>
        <p>まずは、自社のAI活用を整理することから始めてみませんか。</p>
        <div className="contact">
          <Button href="/contact">お問い合わせ</Button>
        </div>
        <References/>
      </div>
    </section>
  </main>
}
