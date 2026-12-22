"use client";

import LiveChat from "@/components/LiveChat";
import conversations from "./live-chat-samples.json";

// ライブチャット用の顔写真。画面の解像度に合わせて縮小して表示します。
import directorPortrait from "@/public/images/pw1/会計士_税理士の先生.webp";
import financePortrait from "@/public/images/pw1/財務会計.webp";
import taxPortrait from "@/public/images/pw1/税務.webp";
import ipoPortrait from "@/public/images/pw1/ipo.webp";
import maPortrait from "@/public/images/pw1/m_and_a.webp";
import controlPortrait from "@/public/images/pw1/内部統制.webp";
import itPortrait from "@/public/images/pw1/it業務.webp";
import bprPortrait from "@/public/images/pw1/bpr.webp";
import hrPortrait from "@/public/images/pw1/人事労務.webp";

const silicon = { type: "Silicon Worker", badge: "sw", kind: "silicon" };
const participants = {
  director: {
    type: "Protein", badge: "pw", kind: "protein",
    name: "田中誠｜会計士・税理士の先生", image: directorPortrait,
  },
  finance: { ...silicon, name: "佐々木美穂｜財務会計", image: financePortrait },
  tax: { ...silicon, name: "森田美咲｜税務", image: taxPortrait },
  ipo: { ...silicon, name: "松本浩一｜IPO", image: ipoPortrait },
  ma: { ...silicon, name: "中村大輔｜M&A", image: maPortrait },
  control: { ...silicon, name: "高橋直樹｜内部統制", image: controlPortrait },
  it: { ...silicon, name: "山本拓也｜IT・業務", image: itPortrait },
  bpr: { ...silicon, name: "小林由佳｜BPR", image: bprPortrait },
  hr: { ...silicon, name: "清水陽菜｜人事労務", image: hrPortrait },
};

// 共通部品のチャンネル名は固定のため、Pw1の表示に限って変更する。
function setChannel(root: HTMLDivElement | null) {
  const channel = root?.querySelector(".p-fin-chat-window__channels .is-active");
  if (channel) channel.textContent = "# 顧問先支援";
}

export default function Pw1LiveChat() {
  return (
    <div className="p-pw1-support-chat" ref={setChannel}>
      <LiveChat
        conversations={conversations}
        participants={participants}
        teamName="Pw1チーム"
        directory="/images/pw1"
      />
      <p className="p-pw1-support-chat__note">
        ※掲載している会話は、Pw1が目指す協働のイメージをお伝えするための構想例です。実際の会話や導入実績を示すものではありません。
      </p>
    </div>
  );
}
