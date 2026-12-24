// STEP 2のメンバー紹介とSTEP 3のチャットで共通の顔写真です。
import ceoPortrait from "@/public/images/marketing/プロテイン_経営者.webp";
import salesPortrait from "@/public/images/marketing/プロテイン_営業.webp";
import operationsPortrait from "@/public/images/marketing/プロテイン_現場.webp";
import kentaPortrait from "@/public/images/marketing/健太_市場顧客分析.webp";
import misakiPortrait from "@/public/images/marketing/美咲_企画コンテンツ.webp";
import hinaPortrait from "@/public/images/marketing/陽菜_web導線.webp";
import shotaPortrait from "@/public/images/marketing/翔太_広告集客.webp";

const protein = { type: "Protein", badge: "pw", kind: "protein" };
const silicon = { type: "Silicon Worker", badge: "sw", kind: "silicon" };

export const marketingChatParticipants = {
  ceo: { ...protein, name: "松本浩一｜経営者", image: ceoPortrait },
  sales: { ...protein, name: "中村大輔｜営業担当", image: salesPortrait },
  operations: { ...protein, name: "小林由佳｜現場担当", image: operationsPortrait },
  kenta: { ...silicon, name: "井上健太｜市場／分析", image: kentaPortrait },
  misaki: { ...silicon, name: "森田美咲｜企画／コンテンツ", image: misakiPortrait },
  hina: { ...silicon, name: "清水陽菜｜Web／導線", image: hinaPortrait },
  shota: { ...silicon, name: "加藤翔太｜広告／集客", image: shotaPortrait },
};
