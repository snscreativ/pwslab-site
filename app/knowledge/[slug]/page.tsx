import SiteBannerArea from "@/components/SiteBannerArea";
import NotionImage from "@/components/NotionImage";
import type { Metadata } from "next";
import ArticleNavigation from "@/components/ArticleNavigation";
import { notFound } from "next/navigation";
import NotionBlocks from "@/components/NotionBlocks";
import {
  getKnowledgeArticleBySlug,
  getKnowledgeArticles,
  getNotionBlocks,
  isNotionReady,
} from "@/lib/notion";
import "@/styles/knowledge.css";
import ProfileMatsui from "@/components/ProfileMatsui";
import AboutPws from "@/components/AboutPws";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

function formatDate(date: string) {
  if (!date) return "";
  return date.replaceAll("-", ".");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getKnowledgeArticleBySlug(slug);

  if (!article) {
    return {
      title: "知見記事",
    };
  }

  return {
    title: `${article.title} - PwS`,
    description:
      article.metaDescription || article.summary || "PwSの知見記事です。",
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  if (!isNotionReady()) {
    return (
      <main className="p-article">
        <section className="l-section">
          <div className="l-inner l-inner--narrow">
            <div className="c-notice">
              <p>Notion連携の環境変数がまだ設定されていません。</p>
              <p>
                NOTION_TOKEN と NOTION_KNOWLEDGE_DATA_SOURCE_ID を .env.local
                に設定してください。
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const article = await getKnowledgeArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const [blocks, items] = await Promise.all([getNotionBlocks(article.id), getKnowledgeArticles()]);

  return (
    <main className="p-article">
      <article className="l-section">
        <div className="l-inner l-inner--narrow">
          <header className="p-article__header">
            <p className="c-label">KNOWLEDGE</p>
            <h1>{article.title}</h1>

            <div className="p-article__meta">
              {article.publishDate && (
                <time dateTime={article.publishDate}>
                  公開日：{formatDate(article.publishDate)}
                </time>
              )}

              {article.updatedDate && (
                <time dateTime={article.updatedDate}>
                  更新日：{formatDate(article.updatedDate)}
                </time>
              )}
            </div>

            {article.summary && (
              <p className="p-article__summary">{article.summary}</p>
            )}
          </header>

          {article.eyecatchUrl && (
            <figure className="p-article__eyecatch">
              <NotionImage src={article.eyecatchUrl} alt="" expiresAt={article.eyecatchExpiresAt} refreshUrl={`/api/notion-image?kind=knowledge&slug=${encodeURIComponent(article.slug)}`} />
            </figure>
          )}

          {article.referenceTitle && article.referenceUrl && (
            <aside className="p-article__reference">
              <p className="p-article__reference-label">参考記事</p>

              <h2 className="p-article__reference-title">
                {article.referenceTitle}
              </h2>

              <a
                href={article.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-article__reference-link c-button c-button--text"
              >
                外部サイトで読む
                <span aria-hidden="true"> ↗</span>
              </a>

              <div className="p-article__reference-author">
                <p className="p-article__reference-author-label">
                  この記事を書いた方
                </p>

                <ProfileMatsui embedded />
              </div>
            </aside>
          )}

          <NotionBlocks blocks={blocks} imageContext={{ kind: "knowledge", slug }} />
        </div>

        <AboutPws />
      </article>

      <div className="l-inner l-inner--narrow">
        <SiteBannerArea />
        <ArticleNavigation items={items} currentSlug={slug} basePath="/knowledge" />
      </div>
    </main>
  );
}
