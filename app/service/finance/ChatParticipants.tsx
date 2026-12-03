const protein = { type: "Protein", badge: "pw", kind: "protein" };
const silicon = { type: "Silicon Worker", badge: "sw", kind: "silicon" };

export const liveChatParticipants = {
  pw: { ...protein, name: "田村美咲｜経理担当", image: "経理担当" },
  accountingLead: { ...protein, name: "山本由紀｜経理リーダー", image: "経理リーダー" },
  financeDirector: { ...protein, name: "伊藤健一｜財務責任者", image: "財務経理部長" },
  takahashi: { ...silicon, name: "高橋美穂｜経理アシスタント", image: "経理アシスタント" },
  sato: { ...silicon, name: "佐藤拓也｜経理・分析担当", image: "経理分析担当" },
  suzuki: { ...silicon, name: "鈴木彩香｜財務・予測担当", image: "財務予測担当" },
  watanabe: { ...silicon, name: "渡部恵子｜経理部長補佐", image: "経理部長補佐" },
};

export function Portrait({ person }: { person: (typeof liveChatParticipants)[keyof typeof liveChatParticipants] }) {
  return (
    <div
      className={`p-fin-chat-window__portrait p-fin-chat-window__portrait--${person.kind}`}
    >
      <img
        src={`/images/finance/${person.image}.webp`}
        alt=""
        width="64"
        height="64"
        loading="lazy"
      />
      <img
        className="p-fin-chat-window__badge"
        src={`/images/finance/${person.badge}-icon.webp`}
        alt={person.type}
        width="24"
        height="24"
        loading="lazy"
      />
    </div>
  );
}
