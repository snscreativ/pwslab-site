import { decodeHTML } from "entities";
import { SaxesParser } from "saxes";

const feedUrl = "https://tarosite.net/tag/pws-model/feed/";
const japanDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" });

export type Article = {
  category: string;
  date: string;
  title: string;
  summary?: string;
  source: string;
  href: string;
};

// WordPressの日本語URLは、記事データとRSSでエンコードや末尾の / が異なる。
function articleKey(href: string) {
  const url = new URL(href);
  return decodeURI(url.pathname).normalize("NFC").replace(/\/+$/, "");
}

type FeedItem = { title: string; link: string; pubDate: string; guid: string };

function readItems(xml: string) {
  const parser = new SaxesParser();
  const stack: string[] = [];
  const items: FeedItem[] = [];
  let item: FeedItem | undefined;
  parser.on("doctype", () => { throw new Error("Unexpected RSS doctype"); });
  parser.on("opentag", ({ name }) => {
    stack.push(name);
    if (stack.join("/") === "rss/channel/item") {
      item = { title: "", link: "", pubDate: "", guid: "" };
    }
  });
  // 紹介文は自サイトの原稿のみ。description、content:encoded、画像は取り込まない。
  function append(value: string) {
    if (!item || stack.length !== 4) return;
    const field = stack[3];
    if (field === "title" || field === "link" || field === "pubDate" || field === "guid") {
      item[field] += value;
    }
  }
  parser.on("text", append);
  parser.on("cdata", append);
  parser.on("closetag", () => {
    if (item && stack.length === 3) {
      items.push(item);
      item = undefined;
    }
    stack.pop();
  });
  parser.write(xml).close();
  return items;
}

export function parsePwsModelFeed(xml: string, editorial: Article[]) {
  const originals = new Map(editorial.map(a => [articleKey(a.href), a]));
  const candidates = readItems(xml).flatMap(item => {
    const timestamp = Date.parse(item.pubDate);
    const title = decodeHTML(item.title).replace(/<\/?[a-z][^>]*>/gi, "").replace(/\s+/g, " ").trim();
    if (!title || !Number.isFinite(timestamp)) return [];
    try {
      const url = new URL(item.link.trim());
      if (url.origin !== "https://tarosite.net" || url.username || url.password || url.pathname === "/") return [];
      const key = articleKey(url.href);
      return [{ timestamp, title, key, href: url.href, guid: item.guid.trim() }];
    } catch {
      return [];
    }
  });

  const seenUrls = new Set<string>();
  const seenIds = new Set<string>();
  const articles: Article[] = [];
  for (const entry of candidates.sort((a, b) => b.timestamp - a.timestamp)) {
    if (seenUrls.has(entry.key) || (entry.guid && seenIds.has(entry.guid))) continue;
    seenUrls.add(entry.key);
    if (entry.guid) seenIds.add(entry.guid);
    const original = originals.get(entry.key);
    articles.push({
      title: entry.title,
      date: japanDate.format(entry.timestamp),
      href: entry.href,
      category: original?.category ?? "共同研究関連記事",
      source: original?.source ?? "TAROSITE.NET／松村太郎氏",
      summary: original?.summary,
    });
    if (articles.length === 3) break;
  }
  if (!articles.length) throw new Error("No usable PwS Model articles");
  return articles;
}

export async function getPwsModelArticles(editorial: Article[]) {
  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`RSS HTTP ${response.status}`);
    return parsePwsModelFeed(await response.text(), editorial);
  } catch (error) {
    console.warn("PwS Model RSS: using local articles", error);
    return [...editorial].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  }
}
