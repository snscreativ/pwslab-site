import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { association, company, formation, goals, institute, members, organizations, questions, partner, publications, related, researchGroups, sections, squad, theme, updates } from "./data";
import { getPwsModelArticles, type Article } from "../../lib/pws-model-feed";
import Network from "./Network";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "KMD共同研究｜人とAIが協働する、新たな組織モデルを探究する。",
  description: `${company}（MAC）と慶應義塾大学KMD研究所の共同研究「PwS Model」。PwS Labでは、人とAIが協働する組織モデルの実践・検証に取り組んでいます。`,
  alternates: { canonical: "/kmd/" },
};

function Heading({ label, children }: { label: string; children: React.ReactNode }) {
  return <hgroup><p className={s.label}>{label}</p><h2>{children}</h2></hgroup>;
}

function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div className={s.three}>
      {articles.map(({ category, date, title, summary, source, href }) => (
        <article className={s.article} key={href}>
          <div className={s.byline}>
            <strong>{category}</strong>
            <time dateTime={date}>{date.replaceAll("-", ".")}</time>
          </div>
          <h3>{title}</h3>
          {summary && <p>{summary}</p>}
          <small>発信元　{source}</small>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`記事を読む（${title}、別タブで開きます）`}>
            記事を読む <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  );
}

export const revalidate = 86400;

export default async function KmdPage() {
  const articles = await getPwsModelArticles(updates);
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div>
            <p className={s.label}>KMD JOINT RESEARCH</p>
            <h1>人とAIが協働する、<br/>新たな組織モデルを探究する。</h1>
            <p>Mamasan&amp;Company（MAC）と{partner}の共同研究を通じて、MAC・PwSがすでに実現している<span className={s.phrase}>新たな</span>組織モデルを広く社会に実装するための研究に取り組んでいます。</p>
            <div className={s.topic}><strong>研究テーマ</strong>{theme}</div>
          </div>
          <div className={s.partnership}>
            <svg viewBox="0 0 480 400" aria-hidden="true">
              {["#426796", "#cd741f"].map((color, i) => (
                <g key={color} transform={i ? "rotate(180 240 200)" : undefined} fill="none" stroke={color}>
                  <circle cx="159" cy="200" r="148" strokeDasharray="1 5" opacity=".55"/>
                  {[0, 18, 36].map(angle => (
                    <ellipse key={angle} cx="171" cy="200" rx="151" ry="116"
                      transform={`rotate(${angle} 171 200)`} opacity=".38"/>
                  ))}
                  <path d="M28 164 96 93 178 72 240 108 96 93 63 281 178 328 240 292" opacity=".24"/>
                  {[[28,164],[96,93],[178,72],[240,108],[63,281],[178,328]].map(([x,y],j) => (
                    <g key={j} fill={color}>
                      <circle cx={x} cy={y} r="10" opacity=".12"/>
                      <circle cx={x} cy={y} r="4"/>
                    </g>
                  ))}
                </g>
              ))}
            </svg>
            <div>
              <strong>KMD <span>×</span> PwS Model</strong>
              慶應義塾大学大学院<br/>メディアデザイン研究科
            </div>
          </div>
        </div>
      </section>
      <nav className={s.nav} aria-label="共同研究のページ内メニュー">
        {sections.map(([id,label]) => <a key={id} href={`#${id}`}>{label} ↓</a>)}
      </nav>

      <section id="overview" className={s.wrap}>
        <Heading label="RESEARCH OVERVIEW">MAC・PwS・KMDで取り組む、人とAIの<span style={{ whiteSpace: "nowrap" }}>協働モデル</span>の社会実装。</Heading>
        <p>2026年9月、MACと慶應義塾大学KMD研究所は、PwS方式を基盤とした組織コミュニケーションモデル「PwS Model」の共同研究を開始しました。</p>
        <p>人とAIの役割分担、組織内のコミュニケーション、チーム形成などを研究し、企業の生産性や業務品質の向上と、働く人の成長やウェルビーイングの両立を探究します。</p>
        <table aria-label="共同研究概要"><tbody>
          {[
            ["プロジェクト名","PwS Model"],
            ["研究課題",theme],
            ["研究期間","2026年9月〜"],
            ["共同研究組織",`${institute}、${company}`],
            ["実証フィールド","MAC・COSMOS・SeWork（シリコンワーカープラットフォーム）に関わる業務・チーム（働く時間や場所の異なるメンバーが協働する現場）"],
            ["研究推進・発信支援",association],
          ].map(([label,value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
        </tbody></table>
      </section>

      <section id="team" className={s.band}>
        <div className={s.wrap}>
          <Heading label="RESEARCH TEAM">共同研究体制・参画メンバー</Heading>
          <h3>共同研究の参画組織</h3>
          <div className={s.organizations}>
            {organizations.map(([role, name, body]) => (
              <article key={name}>
                <strong>{role}</strong>
                <h4>{name}</h4>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <h3>人とAIの研究チーム構成</h3>
          <div className={s.groups}>
            {researchGroups.map(group => (
              <article className={s.panel} key={group.type}>
                <h3><b>{group.type}</b>{group.label}</h3>
                <h4>{group.title}</h4>
                {group.position && <small className={s.position}>{group.position}</small>}
                <p>{group.description}</p>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className={s.practice}>
            <p className={s.label}>PROJECT MANAGEMENT SQUAD</p>
            <h3>研究を支える、4つの専門性</h3>
            <div className={s.grid}>
              {squad.map(({ name, role, body }, index) => (
                <article className={s.specialist} key={role}>
                  <span aria-hidden="true">S0{index + 1}</span>
                  <h4>{name}<small lang="en">{role}</small></h4>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className={s.external}>
            <strong>連携チーム</strong>
            <div>
              <h4>Pw1 Market Intelligence Squad</h4>
              <p>PwSのシリコンワーカーで構成されるAIチームです。必要に応じて、市場調査や情報収集を担います。</p>
            </div>
          </div>
          {members.length > 0 && <div className={s.grid}>
            {members.map(m => (
              <article className={s.panel} key={m.organization + m.name}>
                <div className={s.profile}>
                  {m.photo && <Image alt="" src={m.photo} width={92} height={92}/>}
                  <div><p>{m.organization}</p><h3>{m.name}</h3></div>
                </div>
                {(m.title || m.specialty || m.role) && <dl>
                  {m.title && <><dt>正式な肩書</dt><dd>{m.title}</dd></>}
                  {m.specialty && <><dt>専門領域</dt><dd>{m.specialty}</dd></>}
                  {m.role && <><dt>共同研究での役割</dt><dd>{m.role}</dd></>}
                </dl>}
              </article>
            ))}
          </div>}
        </div>
      </section>

      <section className={s.wrap} id="theme">
        <Heading label="RESEARCH THEME">AIを活用する組織から、人とAIが協働する組織へ。</Heading>
        <div className={s.split}>
          <div>
            <p>PwS方式では、人間であるプロテインワーカー（P）とAIであるシリコンワーカー（S）が混成チームを形成します。</p>
            <p>この共同研究では、研究プロジェクトの運営そのものをPwS方式の実践・検証の場とします。AIがプロジェクトマネージャーとして人とAI双方の仕事を調整する一方で、メンバー同士はマネージャーを介さずに直接意見を交わすことができます。</p>
            <div className={s.legend}><b>P</b>プロテインワーカー（人間）<b>S</b>シリコンワーカー（AI）</div>
          </div>
          <figure>
            <Network/>
            <figcaption>メンバー同士が直接対話し、専門性や関心をもとに新たなチームをつくります。</figcaption>
          </figure>
        </div>
        <div className={s.practice}>
          <p className={s.label}>TEAM FORMATION</p>
          <h3>AIの提案から、研究者とエンジニアが協働するまで</h3>
          <p className={s.plan}>研究で検証するチーム形成の一例です。AIの提案が実際の対話や共同作業につながるか、その過程を追います。</p>
          <ol className={s.formation}>
            {formation.map(([title, body], index) => (
              <li key={title}>
                <h4><span aria-hidden="true">0{index + 1}</span>{title}</h4>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <div className={s.responsibility}>
            <h4>AIが調整し、人が判断する</h4>
            <p>人の担当業務や期限は、本人と関係者の合意で決めます。研究上の専門的な判断は研究者が、研究方針に関する重要な決定はオーナーが担います。研究成果を公表する際には、公開責任者の承認を必要とします。</p>
          </div>
        </div>
      </section>

      <section id="approach" className={s.band}>
        <div className={s.wrap}>
          <Heading label="RESEARCH APPROACH">研究アプローチ｜6つの問い</Heading>
          <p className={s.plan}>研究チームでは、業務記録や数値の分析に、現場の観察とインタビューを組み合わせます。働く人と一緒に仕事の進め方を設計し、実際に試しながら、次の6つの問いを検証します。</p>
          <div className={s.grid}>
            {questions.map(([title, body], i) => (
              <article key={title} className={s.panel}>
                <strong>RQ 0{i + 1}</strong>
                <h3>{title}</h3><p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="updates" className={s.wrap}>
        <Heading label="RESEARCH UPDATES">共同研究活動・最新情報</Heading>
        <p className={s.plan}>PwS Labから、共同研究の最新情報をお届けします。松村太郎氏がTAROSITE.NETで発信するインタビューや研究ノートもご覧ください。</p>
        <ArticleList articles={articles}/>
        <a className={s.allUpdates} href="https://tarosite.net/pws-model/#pws-updates" target="_blank" rel="noopener noreferrer">PwS Modelの記事一覧を見る ↗</a>
        <div id="insights" className={s.author}>
          <Image alt="松村 太郎" src="/images/kmd/taro_matsumura.webp" width={64} height={64}/>
          <h3>松村 太郎<span>（Taro Matsumura）</span></h3>
          <p>
            <span>ジャーナリスト・著者</span>
            <span>iU（情報経営イノベーション専門職大学）教授</span>
            <span>{partner}特任教授</span>
          </p>
          <a href="https://tarosite.net/lab/" target="_blank" rel="noopener noreferrer">TAROSITE.NET / Lab ↗</a>
        </div>
      </section>

      <section id="findings" className={s.band}>
        <div className={s.wrap}>
          <Heading label="RESEARCH GOALS">研究の目指すもの</Heading>
          <p className={s.goalsIntro}>MAC・PwSがすでに実現している、人とAIがそれぞれの専門性を活かしながら協働し、<span className={s.phrase}>新たな価値</span>を生み出す組織モデルを研究・検証し、広く社会に実装することを目指します。</p>
          <dl className={s.goals}>
            {goals.map(([title, body], index) => (
              <div key={title}>
                <dt><span aria-hidden="true">0{index + 1}</span>{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
          {publications.length > 0 && (
            <div className={s.archive}>
              <h3>研究成果・研究レポート・発表資料</h3>
              <ArticleList articles={publications}/>
            </div>
          )}
        </div>
      </section>

      <section className={s.band}>
        <div className={s.wrap}>
          <Heading label="RELATED CONTENT">関連コンテンツ</Heading>
          <div className={s.grid}>
            {related.map(([name,href]) => href
              ? <Link key={name} className={s.row} href={href}
                  {...(href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })}
                >{name}<span>→</span></Link>
              : <div className={s.row} key={name}>{name}<span aria-hidden="true">→</span></div>)}
          </div>
        </div>
      </section>
    </main>
  );
}
