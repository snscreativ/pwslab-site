import type { Article } from "../../lib/pws-model-feed";

export const partner = "慶應義塾大学大学院メディアデザイン研究科（KMD）";
export const theme = "PwS方式による、人とAIが協働する組織コミュニケーションモデルの共同研究";

export const sections = [
  ["overview", "研究概要"], ["team", "研究体制"], ["theme", "研究内容"],
  ["updates", "共同研究活動・最新情報"], ["findings", "研究の目指すもの"],
];

type Member = {
  organization: string;
  photo?: string;
  name: string;
  title?: string;
  specialty?: string;
  role?: string;
};

export const squad = [
  {
    name: "プロジェクト管理",
    role: "Project Manager",
    body: "オーナーを含む人とAI全員の進捗を把握し、前の作業が遅れたときは次の担当者と日程を調整します。専門性や関心が重なるメンバーには協働を提案します。",
  },
  {
    name: "研究ナレッジ管理",
    role: "Internal Knowledge Manager",
    body: "対話や実験の記録から、事実・仮説・決定事項を区別します。仮説を見直した理由を元の記録と結び付け、次の検証や発表に活かせるようにします。",
  },
  {
    name: "研究発信の支援",
    role: "Research Communication Manager",
    body: "研究記録と外部の知見をもとに、発表資料の案を作ります。主張ごとに根拠を示し、まだ確かめられていない点を研究者に伝えます。",
  },
  {
    name: "研究知見の分析・統合",
    role: "Research Intelligence Coordinator",
    body: "チームの仮説を外部の研究や事例と照らし合わせます。仮説に反する情報や別の説明が見つかった場合は、追加で確かめる点をチームに提案します。",
  },
];

export const researchGroups = [
  {
    type: "P",
    label: "プロテインワーカー（人間）",
    title: "プロジェクトオーナー　田中茂樹",
    position: "Mamasan&Company（MAC）代表／PwS取締役",
    description: "研究の方針や優先順位を決め、最終承認を担います。",
    items: ["慶應義塾大学側のメンバー", "組織研究チーム", "PwS エンジニア", "PwS コンサルタント"],
  },
  {
    type: "S",
    label: "シリコンワーカー（AI）",
    title: "Project Management Squad（4名）",
    description: "4名のAIが専門性を持ち寄り、研究の進行から発表の準備までを支える体制を検証します。",
    items: squad.map(member => member.name),
  },
];

// 公開できるプロフィールが揃った段階で追加する。
export const members: Member[] = [];

export const institute = "慶應義塾大学大学院メディアデザイン研究科附属メディアデザイン研究所「B Lab」";
export const company = "Mamasan&Company株式会社";
export const association = "一般社団法人超教育協会";

export const organizations = [
  ["共同研究｜研究設計・分析", institute, "調査を設計し、現場で得たデータを分析します。学術的な知見を整理し、論文や白書への寄稿、共同発表を担います。"],
  ["共同研究｜実証・実装", company, "組織型テレワークの現場で、人とAIが仕事を分担する仕組みを実装し、働き手とともに検証します。"],
  ["研究推進・発信支援", association, "関係者の調整を通じて研究の進行を支え、研究の取り組みを社会に伝える活動を支援します。"],
];

export const formation = [
  ["接点を見つける", "研究者が「引き継ぎで判断の理由が伝わるか」を調べたいと話します。AIは、業務記録を分析できるPwSのエンジニアに着目します。"],
  ["協働を提案する", "AIが二人に、引き継ぎの記録を一緒に検討する場を提案します。参加するかどうかは、それぞれが判断します。"],
  ["対話から検証へ", "合意した二人が直接話し合い、何を調べるかを決めます。AIは必要な作業を整理し、担当と期限を関係者に確認します。"],
];

export const questions = [
  ["誰が判断し、責任を負うのか", "発表資料の草案から公開の判断までをたどり、AIが示した根拠や未検証の点を、誰がどう確認し、承認したかを確かめます。"],
  ["チームの経験をどう引き継ぐか", "後から参加したメンバーが、研究記録をもとに仮説を変更した理由を説明し、次の実験の設計に活かせるかを調べます。"],
  ["誰が仕事を割り振り、進行を管理するか", "会議で合意した内容が、人とAIの作業にどう分かれるかを追います。作業が遅れたときに、次の担当者と無理なく調整できたかも確認します。"],
  ["業務品質と生産性はどう変わるか", "依頼から回答までの時間、引き継ぎ時の確認の回数、手戻りを調べます。ある人の時間短縮が、別の人の負担になっていないかも確かめます。"],
  ["働く人の成長や暮らしに何が起きるか", "所得や学習機会、仕事と生活の両立への影響を調べます。AIの提案を断れるか、異なる意見を言えるかも聞き取り、心理的安全性やウェルビーイングの変化を捉えます。"],
  ["他の組織でも実践できるか", "協働が生まれた場面と提案にとどまった場面を比較し、組織の規模や文化が変わっても活かせる条件と、情報共有や権限の調整が必要な点を整理します。"],
];

export const goals = [
  ["AIの役割の進化", "AIが個々の作業を支えながら、チーム全体の仕事のつながりを捉え、進行を調整できるようにする。"],
  ["人とAIの組織コミュニケーション", "働く場所や時間が異なっても、対話を通じて判断の根拠を共有し、次の仕事に活かせるようにする。"],
  ["新たなチーム形成", "専門性や関心の重なりを見つけ、これまで接点のなかったメンバーが協働する機会をつくる。"],
  ["適切な責任・権限設計", "AIに任せる範囲と人が承認する場面を明確にし、判断の透明性を保つ。"],
  ["働く人の価値向上", "企業の成果と、働く人の所得、学び、生活の充実をともに支えられる仕事の設計を目指す。"],
  ["他プロジェクト・組織への展開", "実務の記録と現場の声を照らし合わせ、別のチームや組織でも協働を実践するための条件を整理する。"],
];

// URLでRSSと照合する独自原稿。取得失敗時の表示にも使用する。
const source = "TAROSITE.NET／松村太郎氏";
export const updates: Article[] = [
  {
    category: "研究ノート", date: "2026-12-07", source,
    title: "AIで組織を変えるとき、誰が残れるのか – Blockの組織再編を読む",
    summary: "仲間が離れたあと、チームの経験や判断をどう引き継ぐのか。Blockの事例から、共同研究でも扱う知識の継承と、働く人に残る責任について考えます。",
    href: "https://tarosite.net/lab/2026/12/07/block-case-shows-transformation-of-organization-with-ai/",
  },
  {
    category: "インタビュー", date: "2026-12-01", source,
    title: "人とAIが働く時代に仕事の原点を問い直す Mamasan&Co. 田中社長インタビュー",
    summary: "誰のために、どんな価値を届けるのか。MACの田中社長が在宅で働く仲間と築いた組織を振り返り、AIをチームに迎える理由を語ります。",
    href: "https://tarosite.net/lab/2026/12/01/rebuild-work-style-with-ai-letter-from-mamasan-co-ceo-tanaka/",
  },
  {
    category: "共同研究開始", date: "2026-11-27", source,
    title: "人とAIが協働する組織を研究する Mamasanとの共同研究「PwS-models」がスタート",
    summary: "MACと慶應義塾大学KMD研究所が共同研究を始めた背景と、分散して働くチームで業務の品質や働く人の成長、暮らしへの影響をどう検証するかを紹介します。",
    href: "https://tarosite.net/lab/2026/11/27/人とaiが協働する組織を研究する-mamasanとの共同研究「p/",
  },
];

export const publications: Article[] = [];

export const related = [
  ["KMD共同研究特設ページ", "https://mama-sun.com/jp/kmd/"],
  ["Knowledge", "/knowledge"],
  ["調査レポート", "/research/ai-collaboration-2026"],
  ["PwSのアプローチ", "/#philosophy"],
];
