"use client";

import { useState } from "react";
import MonthlyChat from "./MonthlyChat";
import LiveChat from "./LiveChat";
import samples from "./live-chat-samples.json";

const tabs = ["月次締め", "予算分析"] as const;

export default function FinanceWorking() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <LiveChat conversations={samples} />
      <div className="p-fin-scene-tabs" role="tablist" aria-label="業務別の協働シーン">
        {tabs.map((label, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`finance-scene-tab-${index}`}
            aria-controls={`finance-scene-panel-${index}`}
            aria-selected={activeTab === index}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(event) => {
              let nextTab;
              switch (event.key) {
                case "ArrowLeft":
                case "ArrowRight":
                  nextTab = 1 - index;
                  break;
                case "Home":
                  nextTab = 0;
                  break;
                case "End":
                  nextTab = tabs.length - 1;
                  break;
                default:
                  return;
              }
              event.preventDefault();
              const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
              setActiveTab(nextTab);
              buttons?.[nextTab].focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="p-fin-scene"
        role="tabpanel"
        id="finance-scene-panel-0"
        aria-labelledby="finance-scene-tab-0"
        tabIndex={0}
        hidden={activeTab !== 0}
      >
        <h3>
          <span>SCENE 01</span>月次締め ― 証憑を集め、数字を確定する
        </h3>
        <MonthlyChat />
      </div>
      <div
        className="p-fin-scene"
        role="tabpanel"
        id="finance-scene-panel-1"
        aria-labelledby="finance-scene-tab-1"
        tabIndex={0}
        hidden={activeTab !== 1}
      >
        <h3>
          <span>SCENE 02</span>数字を読み解き、次の打ち手を考える
        </h3>
        <MonthlyChat channel="予実分析" />
      </div>
    </>
  );
}
