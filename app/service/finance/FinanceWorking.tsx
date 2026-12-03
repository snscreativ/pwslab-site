import LiveChat from "./LiveChat";
import samples from "./live-chat-samples.json";

export default function FinanceWorking() {
  return <LiveChat conversations={samples} />;
}
