import type { Metadata } from "next";
import Link from "next/link";
import ProfileMatsui from "@/components/ProfileMatsui";
import "./research.css";

const title = "AI協働組織調査2026｜働き方とやりがいに見られた変化";
const description =
  "iU組織研究機構のAI協働組織調査から、AIを道具として使う人と同僚として迎える人の、仕事の進め方ややりがいに見られた特徴を紹介します。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research/ai-collaboration-2026" },
  openGraph: {
    title,
    description,
    url: "/research/ai-collaboration-2026",
    type: "article",
  },
  twitter: { card: "summary", title, description },
};

type ComparisonChartProps = {
  id: string;
  caption: string;
  values: number[];
  maximum: number;
  unit: string;
  decimals?: number;
  respondentCounts?: [number, number, number];
};

function ComparisonChart({
  id,
  caption,
  values,
  maximum,
  unit,
  decimals = 0,
  respondentCounts,
}: ComparisonChartProps) {
  const labels = ["AIなし", "AIを道具に", "AIを同僚に"];
  return (
    <figure className="p-research__chart" aria-labelledby={id}>
      <figcaption id={id}>{caption}</figcaption>
      <ul className="p-research__bars">
        {labels.map((label, index) => (
          <li
            className={`p-research__bar-row${index === 2 ? " p-research__bar-row--colleague" : ""}`}
            key={label}
          >
            <span className="p-research__bar-label">
              {label}
              {respondentCounts && (
                <span className="p-research__bar-count">
                  回答者{respondentCounts[index]}名
                </span>
              )}
            </span>
            <span className="p-research__bar-track" aria-hidden="true">
              <span
                className="p-research__bar"
                style={{ width: `${(values[index] / maximum) * 100}%` }}
              />
            </span>
            <span className="p-research__bar-value">
              {values[index].toFixed(decimals)}
              <span>{unit}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function ResearchPage() {
  return (
    <main className="p-research">
      {/* ページタイトル・導入 */}
      <section className="l-section p-research__hero">
        <div className="l-inner l-inner--narrow">
          <p className="c-label">RESEARCH / AI協働組織調査2026</p>
          <h1 className="c-heading-primary p-research__title">
            <span>比較調査で見えた、</span>
            <br />
            <span>AIを同僚に迎える</span>
            <span>働き方の特徴</span>
          </h1>
          <div className="p-research__hero-info">
            <dl className="p-research__hero-facts">
              <div className="p-research__hero-info-row">
                <dt>調査機関</dt>
                <dd>
                  <a
                    className="p-research__hero-logo"
                    href="https://i-usoshiki.jpnx.org/"
                    target="_blank"
                    rel="noopener"
                  >
                    <img
                      src="/images/research/iu-logo.webp"
                      alt="iU組織研究機構 公式サイト"
                      width={800}
                      height={168}
                    />
                    <span className="p-research__sr-only">
                      （新しいタブで開きます）
                    </span>
                  </a>
                </dd>
              </div>
              <div className="p-research__hero-info-row">
                <dt>調査対象</dt>
                <dd>
                  <span className="p-research__info-phrase">
                    Mamasan&amp;Company
                  </span>
                  <span className="p-research__info-phrase">株式会社</span>
                </dd>
              </div>
            </dl>
            <div className="p-research__researcher">
              <img
                className="p-research__researcher-photo"
                src="/images/profile/matsui.png"
                alt="松井勇策氏"
                width={70}
                height={70}
              />
              <div>
                <p className="p-research__researcher-label">調査・分析</p>
                <p className="p-research__researcher-name">松井 勇策</p>
                <p className="p-research__researcher-role">
                  <span className="p-research__info-phrase">
                    iU組織研究機構代表理事・
                  </span>
                  <span className="p-research__info-phrase">
                    社会保険労務士
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 調査資料 */}
      <section className="l-section p-research__section p-research__section--color">
        <div className="l-inner l-inner--narrow">
          <h2 className="c-heading-secondary p-research__heading">
            <span className="p-research__heading-phrase">調査報告書・</span>
            <span className="p-research__heading-phrase">ホワイトペーパー</span>
          </h2>
          <div className="p-research__report">
            <div className="p-research__report-cover">
              <img
                src="/images/research/ai-collaboration-2026-whitepaper-static.png"
                alt="AI協働組織調査2026 ホワイトペーパーの表紙"
                width={1152}
                height={648}
                loading="lazy"
              />
            </div>
            <div className="p-research__pdf-links">
              <a
                href="/research/pdf/2026/whitepaper.pdf"
                target="_blank"
                rel="noopener"
                className="c-button c-button--text"
              >
                <span>ホワイトペーパーを見る（PDF）</span>
                <span className="c-icon-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="p-research__sr-only">
                  （新しいタブで開きます）
                </span>
              </a>
              <a
                href="/research/pdf/2026/research-release.pdf"
                target="_blank"
                rel="noopener"
                className="c-button c-button--text"
              >
                <span>調査報告書を見る（PDF）</span>
                <span className="c-icon-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="p-research__sr-only">
                  （新しいタブで開きます）
                </span>
              </a>
            </div>
            <div className="p-research__report-details">
              <p className="c-text">
                調査の詳細な結果や回答者の声は、iU組織研究機構の掲載ページからご覧いただけます。
              </p>
              <div className="p-research__links">
                <a
                  href="https://i-usoshiki.jpnx.org/archives/3963"
                  target="_blank"
                  rel="noopener"
                  className="c-button c-button--text"
                >
                  <span>iU組織研究機構の掲載ページへ</span>
                  <span className="c-icon-arrow" aria-hidden="true">
                    ↗
                  </span>
                  <span className="p-research__sr-only">
                    （新しいタブで開きます）
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 調査で見られた3つの変化 */}
      <section
        className="l-section p-research__changes"
        aria-labelledby="research-changes"
      >
        <div className="l-inner">
          <div className="l-inner l-inner--narrow">
            <h2
              id="research-changes"
              className="c-heading-secondary p-research__heading"
            >
              <span className="p-research__heading-phrase">
                AIを同僚に迎えた人に
              </span>
              <span className="p-research__heading-phrase">見られた、</span>
              <span className="p-research__heading-phrase p-research__heading-accent">
                3つの変化
              </span>
            </h2>
            <p className="c-text">
              AIとの関わり方が異なる3つのグループを比較した結果、仕事への関わり方や進め方、やりがいに違いが見られました。
            </p>
          </div>
          <div className="p-research__change__item">
            <article className="c-card">
              <div className="c-card__border">
                <p className="c-label">CHANGE 01</p>
                <h3 className="p-research__change-title">
                  稼働時間が短くても、案件を任される
                </h3>
                <div className="p-research__comparison">
                  <div className="c-text p-research__prose">
                    <p>
                      週10時間未満で働く人がリードしている案件数を比較すると、AIを同僚として活用しているグループで、平均案件数が最も多い結果となりました。
                    </p>
                    <p>
                      限られた時間で働きながらも、案件の中心を担う姿が見られています。
                    </p>
                  </div>
                  <div>
                    <ComparisonChart
                      id="research-projects"
                      caption="週10時間未満で働く人がリードする案件数（平均）"
                      values={[0.5, 2.3, 4.0]}
                      maximum={4}
                      unit="件"
                      decimals={1}
                      respondentCounts={[6, 13, 3]}
                    />
                    <p className="p-research__note">
                      ※週10時間未満で働く回答者を比較した平均値です。少人数の参考値であり、特に「AIを同僚に」は3名の事例としてご覧ください。
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="c-card">
              <div className="c-card__border">
                <p className="c-label">CHANGE 02</p>
                <h3 className="p-research__change-title">
                  仕事の中身だけでなく、進め方を考える
                </h3>
                <p className="c-text">
                  AIを同僚として迎えた人の自由回答からは、目の前の作業をこなすだけでなく、仕事全体の進め方を考える様子が見られました。
                </p>
                <dl className="p-research__roles">
                  <div>
                    <dt>
                      <svg
                        className="p-research__role-icon"
                        viewBox="0 0 44 44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="14" cy="11" r="5" />
                        <path d="M4 31v-4a10 10 0 0 1 17-7M25 26l4 4 7-9" />
                      </svg>
                      人がやること
                    </dt>
                    <dd>判断し、評価する</dd>
                  </div>
                  <div>
                    <dt>
                      <svg
                        className="p-research__role-icon"
                        viewBox="0 0 44 44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M23 8H8a4 4 0 0 0-4 4v15a4 4 0 0 0 4 4h3v5l7-5h10a4 4 0 0 0 4-4v-8M11 17h9M11 23h13M31 3l2.5 6.5L40 12l-6.5 2.5L31 21l-2.5-6.5L22 12l6.5-2.5Z" />
                      </svg>
                      AIに任せること
                    </dt>
                    <dd>
                      <span className="p-research__role-phrase">
                        役割を分け、
                      </span>
                      <span className="p-research__role-phrase">
                        目的や背景を伝えて
                      </span>
                      <span className="p-research__role-phrase">依頼する</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <svg
                        className="p-research__role-icon"
                        viewBox="0 0 44 44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M14.00 5.76 L15.30 5.85 L16.53 3.27 L19.86 4.53 L19.07 7.28 L20.53 8.47 L21.39 9.45 L24.08 8.49 L25.55 11.74 L23.05 13.13 L23.24 15.00 L23.15 16.30 L25.73 17.53 L24.47 20.86 L21.72 20.07 L20.53 21.53 L19.55 22.39 L20.51 25.08 L17.26 26.55 L15.87 24.05 L14.00 24.24 L12.70 24.15 L11.47 26.73 L8.14 25.47 L8.93 22.72 L7.47 21.53 L6.61 20.55 L3.92 21.51 L2.45 18.26 L4.95 16.87 L4.76 15.00 L4.85 13.70 L2.27 12.47 L3.53 9.14 L6.28 9.93 L7.47 8.47 L8.45 7.61 L7.49 4.92 L10.74 3.45 L12.13 5.95 Z" />
                        <circle cx="14" cy="15" r="4" />
                        <path d="M32.00 24.07 L33.30 24.19 L34.51 22.36 L37.66 24.01 L36.85 26.05 L38.00 27.54 L38.54 28.72 L40.74 28.85 L40.89 32.41 L38.71 32.72 L38.00 34.46 L37.25 35.53 L38.23 37.50 L35.23 39.40 L33.86 37.67 L32.00 37.93 L30.70 37.81 L29.49 39.64 L26.34 37.99 L27.15 35.95 L26.00 34.47 L25.46 33.28 L23.26 33.15 L23.11 29.59 L25.29 29.28 L26.00 27.54 L26.75 26.47 L25.77 24.50 L28.77 22.60 L30.14 24.33 Z" />
                        <circle cx="32" cy="31" r="3" />
                      </svg>
                      仕組みにすること
                    </dt>
                    <dd>繰り返す業務を手順として整理する</dd>
                  </div>
                </dl>
                <p className="c-text">
                  誰が何を担い、どのように仕事を進めるのか。AIとの協働を通じて、業務の組み立て方に目を向ける姿が報告されています。
                </p>
                <p className="p-research__note">
                  ※この3要素は役割の分類であり、必ずこの順に処理するという意味ではありません。
                </p>
              </div>{" "}
            </article>
            <article className="c-card">
              <div className="c-card__border">
                <p className="c-label">CHANGE 03</p>
                <h3 className="p-research__change-title">
                  やりがいが「相手に喜ばれること」へ
                </h3>
                <div className="p-research__comparison">
                  <div className="c-text p-research__prose">
                    <p>
                      仕事で手ごたえを感じた場面について自由回答を分類したところ、AIを同僚として働くグループでは、仕事の組み立てや相手からの評価を挙げる人が多く見られました。
                    </p>
                    <p>
                      作業を終えることだけでなく、自分の工夫が成果につながることや、相手から評価されることにも手ごたえを感じている様子がうかがえます。
                    </p>
                  </div>
                  <div>
                    <ComparisonChart
                      id="research-reward"
                      caption="「仕事の組み立て・相手からの評価」に分類された回答の割合"
                      values={[33, 45, 82]}
                      maximum={100}
                      unit="%"
                    />
                    <p className="p-research__note">
                      ※「仕事で手ごたえを感じた場面」の自由回答を、主な内容に基づいて分類した結果です。分類基準・回答件数は調査報告書をご覧ください。
                    </p>
                  </div>
                </div>
              </div>{" "}
            </article>
          </div>
        </div>
      </section>

      {/* 調査から見えてきたこと */}
      <section className="l-section p-research__section p-research__section--color">
        <div className="l-inner l-inner--narrow">
          <h2 className="c-heading-secondary p-research__heading">
            <span className="p-research__heading-phrase">
              AIを「使う」ことと、
            </span>
            <span className="p-research__heading-phrase">「一緒に働く」</span>
            <span className="p-research__heading-phrase">ことの違い</span>
          </h2>
          <div className="c-text p-research__prose">
            <p>
              調査では、AIを道具として使う人に、必要な情報を得やすいという特徴が見られました。
            </p>
            <p>
              一方、AIを同僚として迎えた人には、困ったときの相談のしやすさや、仕事全体のつながりを理解することなど、人や組織との関わり方にも特徴が見られています。
            </p>
            <p>
              AIを活かすためには、ツールを導入するだけでなく、業務を整理し、人とAIの役割を考えることが重要だと示唆されています。
            </p>
          </div>
        </div>
      </section>

      {/* PwSの取り組み */}
      <section className="l-section p-research__section p-research__pws">
        <div className="l-inner l-inner--narrow">
          <h2 className="c-heading-secondary p-research__heading">
            <span className="p-research__heading-phrase">PwSが考える、</span>
            <span className="p-research__heading-phrase">人とAIの協働</span>
          </h2>
          <div className="c-text p-research__prose">
            <p>
              PwSは、人とAIがそれぞれの強みを発揮できる組織づくりを支援しています。
            </p>
            <p>
              業務の流れを可視化し、人が担う仕事、AIに任せる仕事、仕組み化する仕事を整理する。
            </p>
            <p>
              こうした組織の設計を通じて、人とAIがともに働ける環境づくりを目指しています。
            </p>
          </div>
          <div className="p-research__links">
            <Link
              href="/#our-service"
              className="c-button c-button--text p-research__service-link"
            >
              サービス一覧を見る
              <span className="c-icon-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="c-button c-button--text p-research__service-link"
            >
              お問い合わせはこちら
              <span className="c-icon-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 調査概要 */}
      <section className="l-section p-research__section">
        <div className="l-inner l-inner--narrow">
          <h2 className="c-heading-secondary p-research__heading">
            <span className="p-research__heading-phrase">調査について</span>
          </h2>
          <div className="c-text p-research__prose">
            <p>
              今回の調査は、
              <a
                href="https://i-usoshiki.jpnx.org/"
                target="_blank"
                rel="noopener"
                className="p-research__text-link"
              >
                iU組織研究機構
              </a>
              が、
              <a
                href="https://mama-sun.com/jp/"
                target="_blank"
                rel="noopener"
                className="p-research__text-link"
              >
                Mamasan&amp;Company株式会社
              </a>
              で働くワーカーを対象に実施したものです。
            </p>
            <p>
              回答者をAIとの関わり方によって3つのグループに分け、働き方や仕事のやりがいなどを比較しました。
            </p>
          </div>
          <dl className="p-research__overview">
            <div>
              <dt>調査名</dt>
              <dd>AI協働組織調査2026 第1回</dd>
            </div>
            <div>
              <dt>調査時期</dt>
              <dd>2026年9月</dd>
            </div>
            <div>
              <dt>実施・分析</dt>
              <dd>iU組織研究機構</dd>
            </div>
            <div>
              <dt>調査方法</dt>
              <dd>オンラインアンケート</dd>
            </div>
            <div>
              <dt>回答者数</dt>
              <dd>51名</dd>
            </div>
            <div>
              <dt>AIなし</dt>
              <dd>8名</dd>
            </div>
            <div>
              <dt>AIを道具に</dt>
              <dd>32名</dd>
            </div>
            <div>
              <dt>AIを同僚に</dt>
              <dd>11名</dd>
            </div>
          </dl>
          <p className="p-research__note">
            本調査は一時点での比較であり、AIとの協働が直接変化を生んだと断定するものではありません。また、AIの活用とともに時間外対応が増える傾向も報告されており、働く時間や健康への配慮も重要な課題です。
          </p>
        </div>
      </section>
      {/* 研究機関・プロフィール */}
      <section className="l-section p-research__section p-research__section--color">
        <div className="l-inner l-inner--narrow">
          <div className="p-research__institute">
            <h2 className="c-heading-secondary p-research__heading">
              iU組織研究機構について
            </h2>
            <div className="p-research__institute-intro">
              <a
                href="https://i-usoshiki.jpnx.org/"
                target="_blank"
                rel="noopener"
                className="p-research__institute-logo"
              >
                <img
                  src="/images/research/iu-logo.webp"
                  alt="iU組織研究機構 公式サイト"
                  width={800}
                  height={168}
                  loading="lazy"
                />
                <span className="p-research__sr-only">
                  （新しいタブで開きます）
                </span>
              </a>
              <p className="c-text">
                働き方や雇用に関する研究を行う産学連携のシンクタンクです。
              </p>
            </div>
            <div className="c-text p-research__prose">
              <ProfileMatsui />
              <p>
                代表理事の松井勇策氏は、社会保険労務士としても活動し、
                <a
                  href="https://mama-sun.com/jp/"
                  target="_blank"
                  rel="noopener"
                  className="p-research__text-link"
                >
                  Mamasan&amp;Company株式会社
                </a>
                および株式会社PwSの顧問として、働き方・雇用関連の支援を行っています。
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
