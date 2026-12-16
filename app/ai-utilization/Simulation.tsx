"use client";

import { useState } from "react";
import WorkflowAnimation from "./WorkflowAnimation";
import { modes } from "./modes";
import scenarios from "./scenarios.json";

export default function Simulation() {
  const [job, setJob] = useState(0);
  const [mode, setMode] = useState(0);
  const {scene, steps, result} = scenarios[job].cases[mode];

  return <div className="sim" data-mode={modes[mode].id}>
    <div className="choices" role="group" aria-label="業務">
      {scenarios.map(({job: label}, i) =>
        <button key={label} aria-pressed={job === i} onClick={() => setJob(i)}>{label.split("｜")[0]}</button>)}
    </div>
    <div className="choices types" role="group" aria-label="利用形態">
      {modes.map(({id,name}, i) =>
        <button data-mode={id} key={id} aria-label={id+"｜"+name} aria-pressed={mode === i} onClick={() => setMode(i)}>
          {id}<span>｜{name}</span>
        </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="case" key={job+"-"+mode}>
        <h4>{scenarios[job].job}</h4>
        <strong>{modes[mode].id}｜{modes[mode].name}</strong>
        <p>{scene}</p>
        <WorkflowAnimation steps={steps} result={result}/>
      </div>
    </div>
  </div>
}
