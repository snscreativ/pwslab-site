import SupportSteps, { type SupportStepsProps } from "./SupportSteps";
import "./service-support.css";

export default function ServiceSupport(props: SupportStepsProps) {
  return (
    <section className="c-service-support" id="support">
      <div className="c-service-support__inner">
        <p className="c-service-support__label">SUPPORT</p>
        <h2>
          PwSが、配属から
          <br />
          定着まで伴走します。
        </h2>
        <p className="c-service-support__lead">
          PwS共通の4段階フロー。Silicon
          WorkerだけでなくProtein側も、新しい同僚と働くための準備を整えます。
        </p>
        <SupportSteps {...props} />
      </div>
    </section>
  );
}
