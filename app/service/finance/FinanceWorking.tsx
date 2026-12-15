import LiveChat from "@/components/LiveChat";
import { liveChatParticipants } from "./ChatParticipants";
import samples from "./live-chat-samples.json";

export default function FinanceWorking() {
  return (
    <LiveChat
      conversations={samples}
      participants={liveChatParticipants}
      teamName="財務経理チーム"
      directory="/images/finance"
    />
  );
}
