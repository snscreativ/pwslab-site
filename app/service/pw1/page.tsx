import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceLabel from "@/components/ServiceLabel";
import WorkerIntroduction from "@/components/WorkerIntroduction";
import Pw1LiveChat from "./Pw1LiveChat";
import "@/styles/service-common.css";
import "./pw1.css";

// メイン画像は public/images/pw1 の同名ファイルを差し替えると、画像のURLも更新されます。
import pw1Hero from "@/public/images/pw1/pw1-fv.webp";
import pw1Issue from "@/public/images/pw1/pw1-issue.webp";
import pw1Cause from "@/public/images/pw1/pw1-cause.webp";
import teamComic from "@/public/images/pw1/accouting-team-conversation.webp";
import teamComicMobile from "@/public/images/pw1/accounting-team-conversation-sp.webp";
import teamSmile from "@/public/images/pw1/pw1-team-smile.webp";
import clientMeeting from "@/public/images/pw1/pw1-client-meeting.webp";
import clientConsultation from "@/public/images/pw1/pw1-client-consultation.webp";
import clientProposal from "@/public/images/pw1/pw1-client-proposal-nameplate.webp";
import clientPlan from "@/public/images/pw1/pw1-client-plan.webp";

export const metadata: Metadata = {
  title: "Pw1 コンセプト｜Silicon Worker for Accounting Firms",
  description:
    "先生のそばに、頼れる仲間がいる。会計士・税理士の先生とシリコンワーカーが、一緒に考え、一緒に働き、一緒に育つ会計事務所へ。",
  robots: { index: false, follow: false },
};

// 人物写真は public/images/pw1 内の同名ファイルを差し替える。
// 先生の写真は「先生とチーム」STEP 1 と「顧客支援」STEP 2 で共用。
const teacherImage = "/images/pw1/会計士_税理士の先生.webp";

// 先生とチーム STEP 1｜role は役割ラベル、src は画像のパス。前半4人を左、後半4人を右に表示。
// 表示箇所は「teacherSpecialists.slice」で検索。
const teacherSpecialists = [
  { role: "財務会計", src: "/images/pw1/財務会計.webp" },
  { role: "税務", src: "/images/pw1/税務.webp" },
  { role: "IPO", src: "/images/pw1/ipo.webp" },
  { role: "M&A", src: "/images/pw1/m_and_a.webp" },
  { role: "内部統制", src: "/images/pw1/内部統制.webp" },
  { role: "IT・業務", src: "/images/pw1/it業務.webp" },
  { role: "BPR", src: "/images/pw1/bpr.webp" },
  { role: "人事労務", src: "/images/pw1/人事労務.webp" },
];

// 先生とチーム STEP 3｜「知っている → 分かってくる → チームになる」の文章編集場所
// title＝見出し、content＝説明文。文言の変更はこの配列で行う。
// 表示箇所は「experienceStages.map」で検索。アイコンは表示箇所に記述。
const experienceStages = [
  {
    title: "知っている",
    content: (
      <p>
        法令・会計基準・税務・IT
        <br />
        過去資料・一般的な知識
      </p>
    ),
  },
  {
    title: "分かってくる",
    content: (
      <ul>
        <li>この会社はこういう運用をしている</li>
        <li>この社長はここを大切にする</li>
        <li>前回、先生はこの論点をこう判断した</li>
        <li>この提案は現場に合わなかった　など</li>
      </ul>
    ),
  },
  {
    title: "その顧客を知っているチームになる",
    content: (
      <>
        <p>
          一緒に仕事をすればするほど、その顧客を知っている頼れるチームになる。
        </p>
      </>
    ),
  },
];

// チームがもたらす価値｜各項目の編集場所
// title＝見出し、description＝説明文。表示箇所は「values.map」で検索。
const values = [
  {
    title: "ひとりで抱えなくていい",
    description: "専門外の相談も、まずチームで考えられる。",
  },
  {
    title: "専門領域が広がる",
    description: "新しく何人も採用しなくても、多様な専門性をチームに持てる。",
  },
  {
    title: "“うちの事務所らしさ”が育つ",
    description: "先生の考えや想いを共有し、同じ方向を向いて働く仲間になる。",
  },
  {
    title: "顧客を知るほど、支援が深くなる",
    description: "仕事の経験が蓄積され、次の提案につながる。",
  },
];

// 顧客支援 STEP 3｜知見の説明文とSVG。表示箇所は「clientKnowledge.map」で検索。
// text は自然に折り返せる位置で区切る。
const clientKnowledge = [
  {
    text: ["これまでの", "数字の推移"],
    icon: (
      <>
        <path d="M5 6v35h38M11 36v-9h6v9m6 0V24h6v12m6 0V19h6v17" />
        <path
          className="p-pw1-knowledge-accent"
          d="m10 21 11-9 8 5L42 5m-9 0h9v9"
        />
      </>
    ),
  },
  {
    text: ["社長が大切に", "していること"],
    icon: (
      <>
        <path d="M4 25h7v16H4zM11 28l6-3h5l5 3h5a3 3 0 0 1 0 6h-9" />
        <path d="m11 38 15 4a6 6 0 0 0 5-1l12-10a3 3 0 0 0-4-4l-4 3" />
        <path
          className="p-pw1-knowledge-accent"
          d="M25 22C21 19 15 15 15 10a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-6 9-10 12Z"
        />
      </>
    ),
  },
  {
    text: ["過去の意思決定と", "その背景"],
    icon: (
      <>
        <path d="M21 42H7V5h20l8 8v6M27 5v8h8M13 13h8M13 20h13M13 27h7" />
        <g className="p-pw1-knowledge-accent">
          <circle cx="33" cy="33" r="10" />
          <path d="M33 27v6l4 3" />
        </g>
      </>
    ),
  },
  {
    text: ["会社の強み・課題・", "現場の状況"],
    icon: (
      <>
        <path d="M4 41h19M7 41V6h19v12m0-5h11v5M13 41V31h6v10" />
        <path d="M13 12h1m5 0h1m-7 6h1m5 0h1m-7 6h1m5 0h1" />
        <g className="p-pw1-knowledge-accent">
          <circle cx="31" cy="29" r="9" />
          <path d="m38 36 7 7" />
        </g>
      </>
    ),
  },
  {
    text: ["今取り組んで", "いること、", "これから", "やりたいこと"],
    icon: (
      <>
        <circle cx="8" cy="39" r="3.5" />
        <path d="M12 39h22a5 5 0 0 0 0-10H15a5 5 0 0 1 0-10h7" />
        <path
          className="p-pw1-knowledge-accent"
          d="M27 22V5c6-4 10 4 17 0v12c-7 4-11-4-17 0"
        />
      </>
    ),
  },
];

// ファーストビュー・前半の締め・ページ末尾で共通のお問い合わせ先
function ContactButton({ label = "ご相談はこちら" }: { label?: string }) {
  return (
    <Link
      className="c-service-button c-service-button--primary"
      href="/contact?service=pw1"
    >
      {label}
      <span className="c-service-button__icon" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

function FlowStep({
  flow,
  step,
  title,
  lead,
  className = "",
  children,
}: {
  flow: "teacher" | "client";
  step: number;
  title: ReactNode;
  lead: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={`p-pw1-${flow}-step ${className}`.trim()}>
      <div className="p-pw1-flow-number">
        <span>STEP</span>
        <span>{String(step).padStart(2, "0")}</span>
      </div>
      <ScrollReveal revealId={`pw1-${flow}-step-${step}`}>
        <header className="p-pw1-flow-heading">
          <h3>{title}</h3>
          <p>{lead}</p>
        </header>
        {children}
      </ScrollReveal>
    </article>
  );
}

export default function Pw1Page() {
  return (
    <main className="p-pw1">
      <section className="p-pw1-section p-pw1-hero" data-section="01">
        <ServiceLabel
          name="Pw1"
          description="会計事務所向けSilicon Worker派遣サービス"
          className="p-pw1-service-label"
        />
        <ScrollReveal
          revealId="pw1-hero"
          className="p-pw1-wrap p-pw1-hero-layout"
        >
          <div className="p-pw1-hero-copy">
            <h1>
              先生のそばに、
              <br className="u-sp" />
              <span className="p-pw1-hero-highlight">頼れる仲間</span>
              <span>がいる。</span>
            </h1>
            <p className="p-pw1-hand p-pw1-hero-note">
              もっと相談できる。
              <br className="u-xs" />
              もっといい仕事を。一緒に。
            </p>
          </div>
          <figure className="p-pw1-hero-visual">
            <figcaption className="p-pw1-hand p-pw1-hero-aside">
              先生、
              <br />
              ひとりじゃないよ。
            </figcaption>
            <Image
              src={pw1Hero}
              alt="会計士・税理士の先生とシリコンワーカーが、資料やパソコンを囲んで一緒に働くチーム"
              sizes="(max-width: 848px) 100vw, 800px"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
          <div className="p-pw1-hero-text">
            <p className="p-pw1-hero-lead">
              <span>会計士・税理士の先生と</span>
              <span>シリコンワーカーが、</span>
              <span>一緒に考え、</span>
              <span>一緒に働き、</span>
              <span>一緒に育つ会計事務所へ。</span>
            </p>
            <p className="p-pw1-hero-description">
              会計・税務から、IPO・M&amp;A・IT・内部統制・人事労務まで。
              <br />
              専門性を持つシリコンワーカーが、先生のチームメンバーとして、顧客の課題解決を支えます。
            </p>
            <div className="p-pw1-actions">
              <ContactButton label="お問い合わせ" />
              <a
                className="c-service-button c-service-button--outline"
                href="#team-building"
              >
                詳しく見る
                <span className="c-service-button__icon" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <WorkerIntroduction />

      <section className="p-pw1-intro" aria-labelledby="pw1-intro-heading">
        <ScrollReveal revealId="pw1-concept" className="p-pw1-wrap">
          <div className="p-pw1-heading-group">
            <div className="p-pw1-heading-label">CONCEPT</div>
            <h2 className="p-pw1-section-heading" id="pw1-intro-heading">
              <span>顧客の相談は、</span>
              <br className="u-sp" />
              <span>会計・税務だけでは</span>
              <span className="p-pw1-section-heading__em">終わらない。</span>
            </h2>
          </div>
          <p>数字の先には、経営のさまざまな課題がある。</p>
          <p>
            IPO、M&amp;A、IT、内部統制、人事労務。
            <br />
            先生に寄せられる相談は、ますます幅広くなっています。
          </p>
          <p>でも、そのすべてに、ひとりで応える必要はありません。</p>
          <p className="p-pw1-intro-emphasis">
            先生の専門性に、仲間の専門性を重ねていく。
          </p>
          <p>そこから、新しい会計事務所のかたちが始まります。</p>
        </ScrollReveal>
      </section>

      <section className="p-pw1-section" data-section="02">
        <ScrollReveal revealId="pw1-approach" className="p-pw1-wrap">
          <div className="p-pw1-heading-group">
            <div className="p-pw1-heading-label">APPROACH</div>
            <h2 className="p-pw1-section-heading">
              <span>「ひとりで</span>
              <span>応える」から、</span>
              <br className="u-sp" />
              <span className="p-pw1-section-heading__em">「チームで</span>
              <span className="p-pw1-section-heading__em">支える」</span>
              <span>へ。</span>
            </h2>
          </div>
          <p className="p-pw1-story-lead">
            先生のそばに、顧客の課題解決策を相談できるチームを。
          </p>
          <h3 className="p-pw1-story-question">
            <span>なぜ、先生のそばにチームが必要なのでしょうか。</span>
          </h3>
          <div className="p-pw1-story-grid">
            <div className="p-pw1-story-card">
              <h4 className="p-pw1-story-label">課題</h4>
              <p>
                会計・税務に加え、IPO・M&amp;A・IT・内部統制・人事労務など、顧客の相談は複数の専門領域にまたがります。
              </p>
              <Image
                className="p-pw1-story-image"
                src={pw1Issue}
                alt="顎に手を添え、相談への対応を考え込む先生"
                sizes="(max-width: 480px) 100vw, 450px"
              />
              <p className="p-pw1-story-summary">広がる相談領域</p>
            </div>
            <div className="p-pw1-story-card">
              <h4 className="p-pw1-story-label">原因</h4>
              <p>
                つながり合う経営課題を、ひとつの専門領域だけで解くのは難しく、専門人材の採用にもコストがかかります。
              </p>
              <Image
                className="p-pw1-story-image"
                src={pw1Cause}
                alt="会計・税務・IT・人事労務・内部統制がつながり合う専門領域の図"
                sizes="(max-width: 480px) 100vw, 450px"
              />
              <p className="p-pw1-story-summary">ひとりで担うことの限界</p>
            </div>
          </div>
          <div className="p-pw1-story-solution">
            <p className="p-pw1-story-solution-label">解決</p>
            <h3>
              <span>
                <span className="p-pw1-solution-protein">先生</span>と
                <span className="p-pw1-solution-silicon">シリコンワーカー</span>
                で、
              </span>
              <span>
                <strong className="p-pw1-solution-emphasis">
                  ひとつのチームを
                </strong>
                。
              </span>
            </h3>
            <p>
              会計士・税理士の先生と、専門性を持つシリコンワーカーがひとつのチームとなり、幅広い顧客の相談に対応します。
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section
        className="p-pw1-teacher-section"
        id="team-building"
        data-section="03"
      >
        <div className="p-pw1-team-intro">
          <ScrollReveal revealId="pw1-team-building" className="p-pw1-wrap">
            <div className="p-pw1-heading-label">TEAM BUILDING</div>
            <h2 className="p-pw1-section-heading">
              <span>先生と仲間が、</span>
              <br className="u-sp" />
              <span className="p-pw1-section-heading__em">ひとつのチーム</span>
              <span>に</span>
              <span>なるまで。</span>
            </h2>
            <p>
              専門家SWとつながり、日々の相談を重ね、一緒に仕事をする。
              <br />
              その積み重ねが、顧客の「次」を考えるチームを育てます。
            </p>
          </ScrollReveal>
        </div>
        <div className="p-pw1-wrap">
          <FlowStep
            flow="teacher"
            step={1}
            title={
              <>
                <span>先生のそばに、</span>
                <span>専門家の仲間を</span>
                <span>増やす</span>
              </>
            }
            lead={
              <>
                {" "}
                一人の万能AIではありません。
                <br />
                それぞれの専門性を持つシリコンワーカーが、先生のチームメンバーとして働きます。{" "}
              </>
            }
          >
            <div className="p-pw1-step-layout">
              <div className="p-pw1-step-diagram p-pw1-expert-team">
                <div className="p-pw1-expert-center">
                  <div className="p-pw1-expert-portrait">
                    <img
                      className="p-pw1-expert-photo"
                      src={teacherImage}
                      alt="会計士・税理士の先生"
                      loading="lazy"
                    />
                    <img
                      className="p-pw1-expert-badge"
                      src="/images/pw1/pw-icon.webp"
                      alt="プロテインワーカー"
                      width={300}
                      height={300}
                      loading="lazy"
                    />
                  </div>
                  <span className="p-pw1-expert-label">
                    会計士・税理士の先生
                  </span>
                </div>
                {[
                  teacherSpecialists.slice(0, 4),
                  teacherSpecialists.slice(4),
                ].map((members, side) => (
                  <div
                    className={`p-pw1-expert-list p-pw1-expert-list--${side === 0 ? "left" : "right"}`}
                    key={side}
                  >
                    {members.map((specialist) => (
                      <article key={specialist.role}>
                        <div className="p-pw1-expert-portrait">
                          <img
                            className="p-pw1-expert-photo"
                            src={specialist.src}
                            alt={specialist.role}
                            loading="lazy"
                          />
                          <img
                            className="p-pw1-expert-badge"
                            src="/images/pw1/sw-icon.webp"
                            alt="シリコンワーカー"
                            width={300}
                            height={300}
                            loading="lazy"
                          />
                        </div>
                        <span className="p-pw1-expert-label">
                          {specialist.role}
                        </span>
                      </article>
                    ))}
                  </div>
                ))}
                <p className="p-pw1-hand p-pw1-diagram-note">
                  それぞれの得意を、ひとつのチームに。
                </p>
              </div>
            </div>
          </FlowStep>

          <FlowStep
            flow="teacher"
            className="p-pw1-teacher-step--chat"
            step={2}
            title={
              <>
                <span>同じチームだから、</span>
                <span>気軽に話し、</span>
                <span>想いも共有する</span>
              </>
            }
            lead={
              <>
                {" "}
                シリコンワーカーは、仕事の指示だけでなく、日々の雑談や、先生の考え・事務所の方針も共有しながら、同じチームの仲間として働きます。{" "}
              </>
            }
          >
            <div className="p-pw1-step-layout">
              <div className="p-pw1-step-copy">
                <p className="p-pw1-hand">
                  仕事の話も、雑談も、同じチームだから。
                </p>
              </div>
              {/* ライブチャットの差し込み先 */}
              <div className="p-pw1-live-chat">
                <Pw1LiveChat />
              </div>
            </div>
          </FlowStep>

          <FlowStep
            flow="teacher"
            step={3}
            title={
              <>
                <span>顧客と一緒に</span>
                <span>仕事をして、</span>
                <span>経験を積む</span>
              </>
            }
            lead={
              <>
                {" "}
                シリコンワーカー自身が、顧客とのやり取りや実際の案件に参加し、仕事を通じて経験を積みます。
                <br />
                一緒に働けば働くほど、その顧客を知っているチームになります。{" "}
              </>
            }
          >
            <div className="p-pw1-step-layout">
              <div className="p-pw1-step-copy">
                <p className="p-pw1-hand">
                  仕事を重ねるほど、チームは強くなる。
                </p>
              </div>
              <ol className="p-pw1-step-diagram p-pw1-experience-grid">
                {/* STEP 3の見出し・説明文は、このファイル上部の const experienceStages を編集 */}
                {experienceStages.map((stage, index) => (
                  <li key={stage.title}>
                    <svg
                      className="p-pw1-experience-icon"
                      viewBox="0 0 48 48"
                      fill="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      {index === 0 ? (
                        <>
                          <path d="M24 12c-5-4-12-5-19-3v29c7-2 14-1 19 3 5-4 12-5 19-3V9c-7-2-14-1-19 3Zm0 0v29" />
                          <path
                            className="p-pw1-experience-accent"
                            d="M11 17c3 0 5 1 7 2m-7 5c3 0 5 1 7 2m12-7c2-1 4-2 7-2m-7 9c2-1 4-2 7-2"
                          />
                        </>
                      ) : index === 1 ? (
                        <>
                          <path d="M31 13H10a5 5 0 0 0-5 5v15a5 5 0 0 0 5 5h3v7l9-7h12a5 5 0 0 0 5-5V23M12 23h16M12 30h10" />
                          <path
                            className="p-pw1-experience-accent"
                            d="m36 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM23 5l-2-3M43 23l3 2"
                          />
                        </>
                      ) : (
                        <>
                          <circle cx="9" cy="16" r="5" />
                          <circle cx="39" cy="16" r="5" />
                          <path d="M2 36v-6a7 7 0 0 1 11-6m33 12v-6a7 7 0 0 0-11-6" />
                          <circle
                            className="p-pw1-experience-accent"
                            cx="24"
                            cy="13"
                            r="6"
                          />
                          <path
                            className="p-pw1-experience-accent"
                            d="M14 39V29a10 10 0 0 1 20 0v10H14Z"
                          />
                        </>
                      )}
                    </svg>
                    <h3>{stage.title}</h3>
                    {stage.content}
                  </li>
                ))}
              </ol>
            </div>
          </FlowStep>

          <FlowStep
            flow="teacher"
            className="p-pw1-teacher-step--proposal"
            step={4}
            title={
              <>
                <span>先生と一緒に、</span>
                <span>顧客の「次」を</span>
                <span>考える</span>
              </>
            }
            lead={
              <>
                {" "}
                それぞれのシリコンワーカーが調査・分析・意見を出し合い、先生と一緒に、顧客にとっての最適な一手を考えます。{" "}
              </>
            }
          >
            <div className="p-pw1-step-layout">
              <div className="p-pw1-step-copy">
                <p className="p-pw1-hand">
                  答えを出すだけじゃない。
                  <br />
                  先生と一緒に、未来をつくる。
                </p>
              </div>
              {/* STEP 4の会話画像｜スマホは縦読み、PCは横読み */}
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={teamComicMobile.src}
                  width={teamComicMobile.width}
                  height={teamComicMobile.height}
                />
                <Image
                  className="p-pw1-proposal-image"
                  src={teamComic}
                  alt="A社の粗利低下について、先生と財務会計・IT業務・税務のシリコンワーカーが意見を出し合い、次回の面談で提案する方向を決める会話"
                  unoptimized
                />
              </picture>
            </div>
          </FlowStep>
        </div>
      </section>

      <section className="p-pw1-section" data-section="04">
        <ScrollReveal revealId="pw1-value" className="p-pw1-wrap">
          <div className="p-pw1-heading-group">
            <div className="p-pw1-heading-label">VALUE</div>
            <h2 className="p-pw1-section-heading">
              <span>このチームが、</span>
              <span>先生にもたらすもの</span>
            </h2>
          </div>
          <div className="p-pw1-value-grid">
            {/* 見出し・説明文は、このファイル上部の const values を編集 */}
            {values.map((value) => (
              <article key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal
          revealId="pw1-bridge"
          className="p-pw1-wrap p-pw1-story-bridge"
        >
          <Image
            className="p-pw1-story-bridge-image"
            src={teamSmile}
            alt="笑顔で話し合う先生とシリコンワーカーの仲間たち"
            sizes="(max-width: 480px) 100vw, 448px"
          />
          <div className="p-pw1-story-bridge-content">
            <p className="p-pw1-hand p-pw1-story-bridge-copy">
              一緒に考えよう。
              <br />
              きっと、もっといい仕事ができる。
            </p>
            <p className="p-pw1-story-bridge-caption">
              会計士・税理士の、新しいチームのかたち。
            </p>
            <p className="p-pw1-story-bridge-lead">
              先生を支えるチームが、顧客をともに支えるチームへ。
            </p>
            <p className="p-pw1-story-bridge-detail">
              日々の相談と仕事を重ね、会社の「これから」を一緒に考える存在に。
            </p>
            <div className="p-pw1-actions">
              <ContactButton />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 顧客を支えるチーム｜後半のファーストビュー */}
      <section className="p-pw1-section p-pw1-client-section" data-section="05">
        <ScrollReveal revealId="pw1-client" className="p-pw1-wrap">
          <div className="p-pw1-client-hero">
            <p className="p-pw1-hand">
              <span>数字から、</span>
              <span>もっといい未来を、一緒に。</span>
            </p>
            <h2 className="p-pw1-section-heading">
              <span>うちのこと、</span>
              <span className="p-pw1-section-heading__em">
                そこまで知ってる
              </span>
              <span>会計事務所。</span>
            </h2>
            <figure className="p-pw1-client-meeting">
              <div className="p-pw1-client-dialogue">
                <blockquote aria-label="経営者">
                  <span>来期、人を</span>
                  <span>増やしたいんだけど…</span>
                </blockquote>
                <blockquote aria-label="所長">
                  <span>いいですね。</span>
                  <span>チームで考えましょう。</span>
                </blockquote>
              </div>
              <Image
                src={clientMeeting}
                alt="経営者の相談に耳を傾ける会計事務所の所長と4人のシリコンワーカー"
                sizes="(max-width: 1000px) 100vw, 950px"
              />
              <figcaption className="p-pw1-hand">
                <span>いろんな専門性がある。</span>
                <span>だから、もっと話せる。</span>
                <span>一緒に考えられる。</span>
              </figcaption>
            </figure>
          </div>
          <div className="p-pw1-client-copy">
            <h3>
              <span>会計事務所との会話、</span>
              <span>本決算の前だけになっていませんか？</span>
            </h3>
            <p>
              <span>記帳して、税務申告して、</span>
              <span>決算書をつくる。</span>
              <br />
              <span>もちろん、それも大切な仕事です。</span>
              <br />
              <span>でも、会社の数字を</span>
              <span>これだけ見ている専門家が、</span>
              <br />
              <span>過去の数字を処理するだけって、</span>
              <span>もったいなくないですか？</span>
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="p-pw1-client-steps" data-section="06">
        <div className="p-pw1-wrap">
          <FlowStep
            flow="client"
            step={1}
            title={
              <>
                <span>相談するも、</span>
                <span>気づいてくれるも。</span>
              </>
            }
            lead="もちろん、いつでもご相談ください。そして、私たちからも、日々の数字を見て気になることをお伝えします。"
          >
            <div className="p-pw1-consultations">
              <article>
                <h4>社長からの相談</h4>
                <Image
                  className="p-pw1-consultation-visual"
                  src={clientConsultation}
                  alt="売上のグラフを見ながら考え込む社長"
                  sizes="(max-width: 767px) 272px, 336px"
                />
                <p>
                  最近、売上は増えてるのに、
                  <br />
                  なんかお金が残らないんだよね…
                </p>
              </article>
              <article>
                <h4>事務所からのご提案</h4>
                <Image
                  className="p-pw1-consultation-visual"
                  src={clientProposal}
                  alt="資金繰表を指しながら説明する財務会計のシリコンワーカー"
                  sizes="(max-width: 767px) 272px, 336px"
                />
                <p>
                  <span>社長、感覚値と残高の</span>
                  <span>違和感は問題です！</span>
                  <br />
                  <span>BS科目推移表と、</span>
                  <span>資金繰表を作りましょう！</span>
                  <br />
                  <span>今度、社長と弊所所長と</span>
                  <span>私でMTGさせて下さい。</span>
                </p>
              </article>
            </div>
          </FlowStep>

          <FlowStep
            flow="client"
            step={2}
            title={
              <>
                <span>ひとつの相談を、</span>
                <span>いろんな専門性から</span>
                <span>考える。</span>
              </>
            }
            lead="先生のそばに、会計・税務だけでなくIT・業務・人事・経営などの専門性を持ったSilicon Workerがいます。"
          >
            <div className="p-pw1-expert-circle">
              <div className="p-pw1-expert-circle-center">
                <p>
                  <span>ひとつの相談を、</span>
                  <span>チームで。</span>
                </p>
                <img
                  className="p-pw1-expert-photo"
                  src={teacherImage}
                  alt="会計士・税理士の先生"
                  loading="lazy"
                />
                <span className="p-pw1-expert-circle-label">
                  所長
                  <br />
                  (会計士・税理士)
                </span>
              </div>
              <figure className="p-pw1-expert-comment">
                <p>
                  <span>キャッシュ面では</span>
                  <span>こう考えられます。</span>
                </p>
                <figcaption>
                  <img
                    src="/images/pw1/sw-outline-icon.webp"
                    alt="シリコンワーカー"
                    width={300}
                    height={300}
                    loading="lazy"
                  />
                  財務会計
                </figcaption>
              </figure>
              <figure className="p-pw1-expert-comment">
                <p>
                  <span>税務面ではこちらの</span>
                  <span>選択肢があります。</span>
                </p>
                <figcaption>
                  <img
                    src="/images/pw1/sw-outline-icon.webp"
                    alt="シリコンワーカー"
                    width={300}
                    height={300}
                    loading="lazy"
                  />
                  税務
                </figcaption>
              </figure>
              <figure className="p-pw1-expert-comment">
                <p>
                  <span>この業務はこう</span>
                  <span>改善できます。</span>
                </p>
                <figcaption>
                  <img
                    src="/images/pw1/sw-outline-icon.webp"
                    alt="シリコンワーカー"
                    width={300}
                    height={300}
                    loading="lazy"
                  />
                  業務・IT
                </figcaption>
              </figure>
              <figure className="p-pw1-expert-comment">
                <p>
                  <span>採用計画も合わせて</span>
                  <span>考えましょう。</span>
                </p>
                <figcaption>
                  <img
                    src="/images/pw1/sw-outline-icon.webp"
                    alt="シリコンワーカー"
                    width={300}
                    height={300}
                    loading="lazy"
                  />
                  人事労務
                </figcaption>
              </figure>
            </div>
            <p className="p-pw1-hand p-pw1-client-step-note">
              ひとつの相談を、チームで。
              <br />
              だから、より広く、より深く、考えられます。
            </p>
          </FlowStep>

          <FlowStep
            flow="client"
            step={3}
            title={
              <>
                <span>一緒に</span>
                <span>仕事をするほど、</span>
                <span>あなたの会社を</span>
                <span>知っている</span>
                <span>チームになる。</span>
              </>
            }
            lead="日々のやり取りや、これまでの相談・判断を通して、あなたの会社のことをどんどん学び、理解していきます。"
          >
            <div className="p-pw1-knowledge">
              <p className="p-pw1-hand">
                <span>知るほどに、</span>
                <span>一緒に考えられることが</span>
                <span>増えていく。</span>
              </p>
              <ul className="p-pw1-knowledge-list">
                {/* 5項目の文言とアイコンは、このファイル上部の const clientKnowledge を編集 */}
                {clientKnowledge.map(({ icon, text }) => (
                  <li key={text.join("")}>
                    <svg
                      className="p-pw1-knowledge-icon"
                      viewBox="0 0 48 48"
                      fill="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      {icon}
                    </svg>
                    <span>
                      {text.map((phrase) => (
                        <span key={phrase}>{phrase}</span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FlowStep>

          <FlowStep
            flow="client"
            step={4}
            title={
              <>
                <span>だから、</span>
                <span>「次」が</span>
                <span>早く見つかる。</span>
              </>
            }
            lead="数字の変化から、まだ言葉になっていない課題を見つけ出し、早めに一緒に考え、次の打ち手をご提案します。"
          >
            <ol className="p-pw1-next-flow">
              <li>
                数字の変化に気づく
                <span>(月次試算表のチェック)</span>
              </li>
              <li>
                気になることを共有する
                <span>(こちらからもご提案)</span>
              </li>
              <li>
                チームで考える
                <span>(会計・税務・業務・人事など)</span>
              </li>
              <li>
                今のうちにできる対策を
                <br />
                一緒に実行
              </li>
            </ol>
            <figure className="p-pw1-next-result">
              <figcaption>
                <span>本決算の前には、</span>
                <span>もう来年度が見えている。</span>
              </figcaption>
              <Image
                src={clientPlan}
                alt="シリコンワーカーとともに来年度の計画を確認し、笑顔で話す社長と先生"
                sizes="(max-width: 600px) 100vw, 528px"
              />
            </figure>
          </FlowStep>
        </div>
      </section>

      <section className="p-pw1-section p-pw1-closing" data-section="07">
        <ScrollReveal revealId="pw1-closing" className="p-pw1-wrap">
          <div className="p-pw1-closing-copy">
            <p className="p-pw1-hand">
              <span>過去をまとめる</span>
              <span>だけじゃない。</span>
              <br />
              <span>会社の「これから」を、</span>
              <span>一緒に考える。</span>
            </p>
            <p>
              いつもの会計士・税理士の先生と、
              <br />
              <span>その先生と一緒に働く</span>
              <span>Silicon Worker。</span>
              <br />
              <span>会計・税務の枠を超えて、</span>
              <span>会社の未来に寄り添うチームです。</span>
            </p>
            <h2 className="p-pw1-section-heading">
              <span>うちのこと、</span>
              <span>そこまで知ってる</span>
              <span>会計事務所へ。</span>
            </h2>
          </div>
          <div className="p-pw1-closing-visual">
            <svg
              className="p-pw1-cityscape"
              viewBox="0 0 1200 260"
              fill="none"
              aria-hidden="true"
            >
              <g
                stroke="#8CACD9"
                strokeWidth="2"
                strokeLinejoin="round"
                opacity=".7"
              >
                {[
                  { x: 40, y: 119, w: 54 },
                  { x: 116, y: 84, w: 70 },
                  { x: 210, y: 139, w: 62 },
                  { x: 295, y: 101, w: 74 },
                  { x: 392, y: 68, w: 80 },
                  { x: 495, y: 127, w: 65 },
                  { x: 585, y: 95, w: 84 },
                  { x: 695, y: 136, w: 65 },
                  { x: 785, y: 74, w: 80 },
                  { x: 890, y: 118, w: 72 },
                  { x: 985, y: 88, w: 76 },
                  { x: 1085, y: 130, w: 62 },
                ].map((building) => (
                  <g key={building.x}>
                    <path
                      d={`M${building.x} 224V${building.y}h${building.w}V224`}
                    />
                    {Array.from(
                      { length: Math.floor((208 - building.y) / 22) },
                      (_, row) =>
                        [0, 1].map((col) => (
                          <path
                            key={`${row}-${col}`}
                            d={`M${building.x + 12 + col * (building.w - 34)} ${building.y + 20 + row * 22}h10`}
                            strokeWidth="1.5"
                          />
                        )),
                    )}
                  </g>
                ))}
                <path d="M0 224H1200" />
              </g>
              <g opacity=".65">
                {[
                  { x: 35, r: 29 },
                  { x: 160, r: 34 },
                  { x: 275, r: 26 },
                  { x: 425, r: 32 },
                  { x: 565, r: 29 },
                  { x: 720, r: 35 },
                  { x: 855, r: 27 },
                  { x: 995, r: 34 },
                  { x: 1160, r: 30 },
                ].map((tree) => (
                  <g key={tree.x}>
                    <path
                      d={`M${tree.x} 242V192`}
                      stroke="#9bb9a8"
                      strokeWidth="2"
                    />
                    <circle
                      cx={tree.x - 12}
                      cy={202}
                      r={tree.r * 0.75}
                      fill="#dcebe2"
                    />
                    <circle
                      cx={tree.x + 12}
                      cy={200}
                      r={tree.r * 0.8}
                      fill="#c9dfd3"
                    />
                    <circle
                      cx={tree.x}
                      cy={183}
                      r={tree.r * 0.85}
                      fill="#d4e6db"
                    />
                  </g>
                ))}
                <path
                  d="M0 246Q160 222 300 244T600 242T900 244T1200 240V260H0Z"
                  fill="#e3efe7"
                />
              </g>
            </svg>
            <div className="p-pw1-actions">
              <ContactButton />
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
{
  /* メンバーの役割・画像は、このファイル上部の const teacherSpecialists を編集 */
}
