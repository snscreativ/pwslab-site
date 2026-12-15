"use client";

import { useEffect, useRef, useState } from "react";
import { liveChatParticipants } from "./ChatParticipants";
import FinanceWorkPreview from "./FinanceWorkPreview";
import styles from "./FinanceWorkflowAnimation.module.css";

const stations = [
  { level: "L1", title: "データ取込", detail: "明細・証憑を集約", people: ["pw", "takahashi"], previews: ["import"] },
  { level: "L1", title: "証憑の回収・整理", detail: "未回収を確認", people: ["pw", "takahashi", "sato"], previews: ["invoice", "receivable"] },
  { level: "L2", title: "数字を確定", detail: "確認結果と締めへの影響を共有", people: ["accountingLead", "takahashi", "sato"], previews: ["matching", "close"] },
  { level: "L3", title: "差異分析", detail: "数字の変化と要因を整理", people: ["accountingLead", "sato", "suzuki"], previews: ["variance"] },
  { level: "L4", title: "予測の更新", detail: "先行きへの影響を試算", people: ["financeDirector", "suzuki", "sato"], previews: ["forecast"] },
  { level: "L5", title: "経営会議・論点の整理", detail: "判断材料の共有と最終判断", people: ["financeDirector", "accountingLead", "watanabe"], previews: ["report"] },
] as const;

const identityCamera = { x: 0, y: 0, scale: 1 };
const scenes = [
  { at: 0, zoom: 1, active: [0], title: "財務経理業務全体", detail: "月次の入り口から経営判断まで、PWとSWが役割を分担します。" },
  { at: 5, zoom: 2.55, active: [1], title: "証憑回収・整理", detail: "PWが回収・照合を依頼。高橋が証憑を整理し、佐藤と未回収分を照合してPWに共有します。" },
  { at: 11, zoom: 2.55, active: [2], title: "月次締め・数字の確定", detail: "高橋と佐藤が確認結果と締めへの影響を共有し、経理リーダーが締めの可否を判断します。" },
  { at: 17, zoom: 1.46, active: [3, 4], title: "差異分析・予測", detail: "佐藤が差異を整理し、鈴木が予測を更新。二人で前提を確認し、PWに報告します。" },
  { at: 24, zoom: 2.55, active: [5], title: "経営判断", detail: "渡部が判断材料と論点を整理し、経理リーダーと共有。財務責任者が最終判断を行います。" },
  { at: 30, zoom: 1, active: [], title: "「数字を作る」から、「数字で次を決める」へ。", detail: "ProteinとSilicon Workerが、同じゴールに向かって働く財務経理チーム。" },
];
const duration = 36;

const transfers = [
  { from: 3.2, until: 5.4 },
  { from: 9.2, until: 11.6 },
  { from: 15.2, until: 17.6 },
  { from: 19.8, until: 21.8 },
  { from: 22, until: 24.6 },
];

const handoffs = [
  null,
  ["証憑の確認をお願いします", "整理済み・未回収を共有"],
  ["締めへの影響を確認", "照合結果を報告"],
  ["差異と見通しを確認", "要因・予測を共有"],
  ["論点を確認し、方針を決定", "判断材料を共有"],
  null,
];

type ParticipantId = keyof typeof liveChatParticipants;

const conversationTurns: readonly (readonly [at: number, station: number, person: ParticipantId])[][] = [
  [],
  [[2.25, 1, "pw"], [2.9, 1, "takahashi"], [4.45, 1, "sato"], [5.2, 1, "pw"]],
  [[2.25, 2, "accountingLead"], [2.9, 2, "takahashi"], [4.45, 2, "sato"], [5.2, 2, "accountingLead"]],
  [[2.25, 3, "accountingLead"], [2.9, 3, "sato"], [4.45, 3, "sato"], [5.15, 4, "suzuki"], [5.95, 4, "financeDirector"]],
  [[2.25, 5, "accountingLead"], [2.9, 5, "watanabe"], [4.45, 5, "watanabe"], [5.2, 5, "financeDirector"]],
  [],
];
const turnDuration = .6;

export default function FinanceWorkflowAnimation() {
  const workflowRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const packetRef = useRef<SVGGElement>(null);
  const routeRefs = useRef<(SVGPathElement | null)[]>([]);
  const cameras = useRef(scenes.map(() => identityCamera));
  const routeSvg = useRef<SVGSVGElement>(null);
  const routeLengths = useRef<number[]>([]);
  const portraits = useRef(new Map<string, HTMLSpanElement>());
  const speakingPortrait = useRef<HTMLSpanElement | null>(null);
  const position = useRef(0);
  const lastScene = useRef(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  function draw(time: number, reduced: boolean) {
    position.current = time;
    const index = scenes.findLastIndex(({ at }) => at <= time);
    const scene = scenes[index];
    const previous = cameras.current[Math.max(0, index - 1)];
    const camera = cameras.current[index];
    const elapsed = time - scene.at;
    const progress = Math.min(1, elapsed / 2.2);
    const ease = progress * progress * (3 - 2 * progress);
    const interpolate = (a: number, b: number) => a + (b - a) * ease;
    const overview = cameras.current[0];
    const scale = reduced ? overview.scale : interpolate(previous.scale, camera.scale);
    const x = reduced ? overview.x : interpolate(previous.x, camera.x);
    const y = reduced ? overview.y : interpolate(previous.y, camera.y);
    if (cameraRef.current) {
      cameraRef.current.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    }
    const turn = reduced || scale <= overview.scale
      ? undefined
      : conversationTurns[index].find(([start]) => elapsed >= start && elapsed < start + turnDuration);
    const portrait = turn ? portraits.current.get(`${turn[1]}:${turn[2]}`) ?? null : null;
    if (portrait !== speakingPortrait.current) {
      speakingPortrait.current?.style.removeProperty("--voice");
      speakingPortrait.current?.style.removeProperty("--lift");
      speakingPortrait.current = portrait;
    }
    if (turn && portrait) {
      const phase = (elapsed - turn[0]) / turnDuration;
      const voice = Math.sin(Math.PI * phase) ** 2;
      portrait.style.setProperty("--voice", String(voice));
      portrait.style.setProperty("--lift", `${-4 * voice / scale}px`);
    }
    const startWork = scene.zoom === 1 ? .55 : 3.15;
    const workDuration = scene.zoom === 1 ? 3.6 : 1.3;
    const work = reduced ? 1 : Math.max(0, Math.min(1, (elapsed - startWork) / workDuration));
    workflowRef.current?.style.setProperty("--work-progress", String(work));
    if (packetRef.current) {
      const transferIndex = reduced ? -1 : transfers.findIndex(({ from, until }) => time >= from && time < until);
      packetRef.current.style.opacity = "0";
      if (transferIndex >= 0) {
        const transfer = transfers[transferIndex];
        const progress = (time - transfer.from) / (transfer.until - transfer.from);
        const point = routeRefs.current[transferIndex]?.getPointAtLength(routeLengths.current[transferIndex] * progress);
        if (point) {
          packetRef.current.setAttribute("transform", "translate(" + point.x + " " + point.y + ")");
          packetRef.current.style.opacity = String(Math.min(1, progress * 8, (1 - progress) * 8));
        }
      }
    }
    if (seekRef.current) {
      seekRef.current.value = String(time);
      seekRef.current.setAttribute("aria-valuetext", `${Math.floor(time)}秒、${scene.title}`);
    }
    if (lastScene.current !== index) {
      lastScene.current = index;
      setSceneIndex(index);
    }
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function applyPreference() {
      setReducedMotion(preference.matches);
      if (preference.matches) setPlaying(false);
    }
    applyPreference();
    preference.addEventListener("change", applyPreference);
    return () => preference.removeEventListener("change", applyPreference);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const world = cameraRef.current;
    const stage = stageRef.current;
    if (!world || !stage) return;
    const header = document.querySelector<HTMLElement>(".l-header");
    const cards = Array.from(world.querySelectorAll<HTMLElement>("[data-station]"));
    function resize() {
      if (!world || !stage) return;
      const headerHeight = header?.offsetHeight ?? 0;
      stage.style.setProperty("--workflow-header-height", `${headerHeight}px`);
      stage.dataset.cameraReady = "";
      const { clientWidth: width, clientHeight: height } = world;
      const { clientWidth: viewportWidth, clientHeight: viewportHeight } = stage;
      if (!width || !height || !viewportWidth || !viewportHeight) return;
      const boxes = cards.map((card) => ({
        left: card.offsetLeft,
        top: card.offsetTop,
        right: card.offsetLeft + card.offsetWidth,
        bottom: card.offsetTop + card.offsetHeight,
      }));
      routeSvg.current?.setAttribute("viewBox", `0 0 ${width} ${height}`);
      routeLengths.current = routeRefs.current.map((route, i) => {
        if (!route) return 0;
        const from = boxes[i];
        const to = boxes[i + 1];
        const sameRow = from.top === to.top;
        const forward = sameRow ? to.left > from.left : to.top > from.top;
        const direction = forward ? 1 : -1;
        if (sameRow) {
          const y = (from.top + from.bottom) / 2;
          const start = forward ? from.right : from.left;
          const end = forward ? to.left : to.right;
          route.setAttribute("d", `M${start} ${y} C${start + direction * 5} ${y - 8} ${end - direction * 5} ${y - 8} ${end} ${y}`);
        } else {
          const x = (from.left + from.right) / 2;
          const start = forward ? from.bottom : from.top;
          const end = forward ? to.top : to.bottom;
          route.setAttribute("d", `M${x} ${start} C${x + 8} ${start + direction * 5} ${x + 8} ${end - direction * 5} ${x} ${end}`);
        }
        return route.getTotalLength();
      });
      const baseScale = Math.min(1, viewportWidth / width, viewportHeight / height);
      const overview = {
        x: (viewportWidth - width * baseScale) / 2,
        y: (viewportHeight - height * baseScale) / 2,
        scale: baseScale,
      };
      const inset = Math.min(24, viewportWidth * .15, viewportHeight * .15);
      cameras.current = scenes.map(({ zoom, active }) => {
        if (zoom === 1) return overview;
        const focus = active.map((index) => boxes[index]);
        const left = Math.min(...focus.map((box) => box.left));
        const right = Math.max(...focus.map((box) => box.right));
        const top = Math.min(...focus.map((box) => box.top));
        const bottom = Math.max(...focus.map((box) => box.bottom));
        const scale = Math.min(zoom, (viewportWidth - inset) / (right - left), (viewportHeight - inset) / (bottom - top));
        return {
          x: (viewportWidth - (left + right) * scale) / 2,
          y: (viewportHeight - (top + bottom) * scale) / 2,
          scale,
        };
      });
      draw(position.current, reducedMotion);
    }
    resize();
    if (!("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    observer.observe(world);
    if (header) observer.observe(header);
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    draw(position.current, reducedMotion);
    if (!playing || !inView) return;
    let frame = 0;
    let previous: number | undefined;
    function tick(now: number) {
      if (previous !== undefined) draw((position.current + (now - previous) / 1000) % duration, reducedMotion);
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, playing, reducedMotion]);

  const scene = scenes[sceneIndex];
  const exchange = handoffs[sceneIndex];

  return (
    <div className={styles.workflow} ref={workflowRef}>
      <div ref={stageRef} className={styles.stage} data-reduced-motion={reducedMotion}>
        <div className={styles.world} ref={cameraRef}>
          <svg ref={routeSvg} className={styles.route} aria-hidden="true">
            <defs>
              <linearGradient id="finance-workflow-route">
                <stop stopColor="#cf8057" /><stop offset="1" stopColor="#4487bd" />
              </linearGradient>
            </defs>
            {transfers.map(({ from }, index) => (
              <path key={from} ref={(element) => { routeRefs.current[index] = element; }} />
            ))}
            <g ref={packetRef} className={styles.packet} opacity="0">
              <ellipse cx="-5" rx="11" ry="5" className={styles.trail} />
              <rect x="-6" y="-5" width="12" height="10" rx="2" className={styles.payload} />
              <path d="M-3 -1h6m-6 3h4" className={styles.payloadLines} />
            </g>
          </svg>
          <p className={styles.l1Label} id="finance-workflow-l1"><strong>L1</strong> 証憑から事実を記録</p>
          <ol className={styles.map} aria-label="月次業務の6工程">
            {stations.map((station, i) => (
              <li key={station.title} className={styles.station} data-active={scene.active.includes(i)} data-station={i + 1} data-level={station.level} aria-describedby={station.level === "L1" ? "finance-workflow-l1" : undefined}>
                <div className={styles.stationHeading}>
                  {station.level !== "L1" && <span className={styles.level}>{station.level}</span>}
                  <strong>{station.title}</strong>
                </div>
                <div className={styles.previews}>
                  {station.previews.map((preview) => <FinanceWorkPreview key={preview} type={preview} compact />)}
                </div>
                <span className={styles.detail}>{station.detail}</span>
                <div className={styles.crew}>
                  {station.people.map((id) => {
                    const person = liveChatParticipants[id];
                    const [name, role] = person.name.split("｜");
                    return (
                      <span key={id} data-kind={person.badge} title={`${name}｜${role}`}>
                        <span
                          className={styles.portrait}
                          ref={(element) => {
                            const key = `${i}:${id}`;
                            if (element) portraits.current.set(key, element);
                            else portraits.current.delete(key);
                          }}
                        >
                          <img src={`/images/finance/${person.image}.webp`} alt="" width="34" height="34" loading="lazy" />
                        </span>
                        <span className={styles.workerName}>{name}</span>
                        <span className={styles.workerRole}>
                          <span className={styles.rolePart}>{person.badge.toUpperCase()}</span>{" "}
                          {role === "経理アシスタント" ? (
                            <span className={styles.roleTitle}><span className={styles.rolePart}>経理</span><wbr /><span className={styles.rolePart}>アシスタント</span></span>
                          ) : <span className={styles.rolePart}>{role}</span>}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className={styles.handoff} aria-label="PWとSWのやり取りの例">
        {exchange ? (
          <>
            <span data-kind="pw"><strong>PW</strong> {exchange[0]}</span>
            <span data-kind="sw"><strong>SW</strong> {exchange[1]}</span>
          </>
        ) : <span>依頼・確認はPW、実務・報告はSW</span>}
      </div>
      <div className={styles.caption}>
        <span className={styles.chapter}>SCENE {String(sceneIndex + 1).padStart(2, "0")} / 06</span>
        <div>
          <strong>{scene.title}</strong>
          <p>{scene.detail}</p>
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => setPlaying((value) => !value)}>{playing ? "一時停止" : "再生"}</button>
        <button type="button" onClick={() => { draw(0, reducedMotion); setPlaying(true); }}>最初から</button>
        <input ref={seekRef} type="range" min="0" max={duration} step=".1" defaultValue="0" aria-label="業務マップの再生位置" onChange={(event) => draw(Number(event.currentTarget.value), reducedMotion)} />
      </div>
      <p className={styles.note}>※業務分担・やり取り・画面は構想例です。</p>
    </div>
  );
}
