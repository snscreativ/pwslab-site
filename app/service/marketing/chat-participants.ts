const protein = { type: "Protein", badge: "pw", kind: "protein" };
const silicon = { type: "Silicon Worker", badge: "sw", kind: "silicon" };

export const marketingChatParticipants = {
  ceo: { ...protein, name: "松本浩一｜経営者", image: "プロテイン_経営者" },
  sales: { ...protein, name: "中村大輔｜営業担当", image: "プロテイン_営業" },
  operations: { ...protein, name: "小林由佳｜現場担当", image: "プロテイン_現場" },
  kenta: { ...silicon, name: "井上健太｜市場／分析", image: "健太_市場顧客分析" },
  misaki: { ...silicon, name: "森田美咲｜企画／コンテンツ", image: "美咲_企画コンテンツ" },
  hina: { ...silicon, name: "清水陽菜｜Web／導線", image: "陽菜_web導線" },
  shota: { ...silicon, name: "加藤翔太｜広告／集客", image: "翔太_広告集客" },
};
