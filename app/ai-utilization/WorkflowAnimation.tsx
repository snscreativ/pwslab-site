"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Icon } from "./Diagrams";

type Props = { steps: string[][]; result: string };

export default function WorkflowAnimation({ steps, result }: Props) {
  const flow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = flow.current!;
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return;
      element.classList.add("is-running");
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The outcome follows the last step on the same timeline.
  const timing = (index: number) => ({ "--index": index } as CSSProperties);
  return (
    <div className="workflow-stage" ref={flow}>
      <ol>
        {steps.map(([actor, action], index) => (
          <li key={index} data-actor={actor} style={timing(index)}>
            <b><Icon kind={actor === "AI" ? "AI" : "human"}/>{actor}</b>
            <span>{action}</span>
            {index < steps.length - 1 && (
              <svg className="route" viewBox="0 0 40 20" aria-hidden="true">
                <path d="M0 10H37m-7-6 7 6-7 6" stroke="currentColor" fill="none"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="3" cy="10" r="3.5" fill="currentColor"/>
              </svg>
            )}
          </li>
        ))}
      </ol>
      <p className="result" style={timing(steps.length)}>
        <Icon kind="file"/>{result}
      </p>
    </div>
  );
}
