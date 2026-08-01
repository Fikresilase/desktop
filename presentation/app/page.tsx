"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TOTAL = 19;
const nodes = [
  [7,42],[15,18],[18,70],[27,38],[31,83],[38,12],[43,56],[51,30],[55,77],[63,10],
  [66,48],[72,86],[78,25],[84,62],[92,39],[24,9],[10,88],[47,91],[88,8],[35,68],[58,62],[76,55],
];
const links = [[0,1],[0,2],[0,3],[1,5],[1,15],[2,4],[3,6],[3,19],[4,17],[5,7],[5,9],[6,7],[6,19],[6,20],[7,8],[7,10],[8,11],[8,20],[9,12],[9,18],[10,12],[10,13],[10,20],[11,13],[12,14],[12,21],[13,14],[13,21],[14,18],[19,20],[20,21]];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return <svg viewBox="0 0 44 44" aria-hidden="true"><path d={direction === "right" ? "M8 22h27M25 12l10 10-10 10" : "M36 22H9m10-10L9 22l10 10"} /></svg>;
}

function LegoBrick({ className = "", studs = 4 }: { className?: string; studs?: number }) {
  return <div className={`lego ${className}`}>{Array.from({length:studs}).map((_,i)=><i key={i}/>)}</div>;
}

function LegoTower() {
  return <div className="lego-scene" aria-hidden="true"><div className="lego-shadow"/><LegoBrick className="lego-1" studs={6}/><LegoBrick className="lego-2"/><LegoBrick className="lego-3" studs={6}/><LegoBrick className="lego-4"/><LegoBrick className="lego-5" studs={6}/><div className="lego-spark">✦</div></div>;
}

function AICraft() {
  return <div className="craft-scene" aria-hidden="true"><div className="craft-core"><span>AI</span><i/><i/></div><div className="craft-ring"/>
    <div className="craft-station cs1"><div className="puzzle"><i/><i/><i/><i/></div><b>✓</b></div>
    <div className="craft-station cs2"><div className="pages"><i/><i/><i/></div><b>✓</b></div>
    <div className="craft-station cs3"><div className="route-dots"><i/><i/><i/><i/></div><b>✓</b></div>
    <div className="craft-station cs4"><div className="perfect-block"><i/><i/><i/><i/></div><b>✓</b></div>
    <span className="craft-beam cb1"/><span className="craft-beam cb2"/><span className="craft-beam cb3"/><span className="craft-beam cb4"/>
  </div>;
}

function ContextConveyor() {
  return <div className="context-scene" aria-hidden="true"><div className="context-track"><i/><i/></div>{Array.from({length:8}).map((_,i)=><div className={`context-card cc${i+1}`} key={i}><b/><span/><span/><span/></div>)}<div className="context-fog"/></div>;
}

function FallingTower() {
  return <div className="fall-scene" aria-hidden="true"><div className="fall-base"/>{Array.from({length:18}).map((_,i)=><LegoBrick className={`fall-brick fb${i+1}`} studs={2} key={i}/>)}<div className="removed-brick"><LegoBrick studs={2}/></div><div className="impact"><i/><i/><i/></div></div>;
}

function DenseSystem({ mode = "wide" }: { mode?: "wide"|"spotlight"|"mapped" }) {
  return <div className={`dense-system ${mode}`} aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">{links.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}/>)}</svg>{nodes.map(([x,y],i)=><div className={`sys-node n${i} ${i===10?"hero-node":""}`} style={{left:`${x}%`,top:`${y}%`}} key={i}><i/><b/></div>)}{mode==="spotlight"&&<div className="spotlight-cone"/>}{mode==="mapped"&&<div className="map-tracer"/>}</div>;
}

function ProcessMachine({ nested = false }: { nested?: boolean }) {
  return <div className={`process-machine ${nested?"nested":""}`} aria-hidden="true"><div className="input-object"><i/></div><div className="input-path"><i/></div><div className="machine-box"><span>Process</span><div className="gear ga">✦</div><div className="gear gb">✦</div><div className="scan"/></div><div className="output-path"><i/></div><div className="output-object">◆</div></div>;
}

function Planner() {
  return <div className="planner-scene" aria-hidden="true"><div className="person"><i/><b/><span className="arm a1"/><span className="arm a2"/></div><div className="thought"><i/><i/><i/><b>?</b></div><div className="blueprint">{Array.from({length:9}).map((_,i)=><i className={`bp${i+1}`} key={i}/>)}<svg viewBox="0 0 100 60"><path d="M10 35L28 17 48 38 68 13 90 32"/></svg><div className="pencil"/></div></div>;
}

function ZoomSystem() {
  return <div className="zoom-system" aria-hidden="true"><div className="zoom-map"><DenseSystem/></div><div className="magnifier"><i/></div><div className="zoomed-process"><div className="nested-nodes"><i/><span/><i/><span/><i/></div><ProcessMachine nested/></div></div>;
}

function MappingScene() {
  return <div className="mapping-scene" aria-hidden="true"><div className="mapper"><i/><b/><span/></div><div className="mapping-board"><svg viewBox="0 0 100 70"><path d="M8 34C18 34 18 14 31 14S43 34 53 34 65 57 78 57M31 14C44 14 45 7 60 7S72 23 89 23"/></svg>{[[8,34],[31,14],[53,34],[78,57],[60,7],[89,23]].map((p,i)=><i key={i} style={{left:`${p[0]}%`,top:`${p[1]}%`}}/>)}<div className="map-pencil"/></div></div>;
}

function SchemaGate() {
  return <div className="schema-scene" aria-hidden="true"><div className="shape-stream"><i className="shape circle"/><i className="shape triangle"/><i className="shape square"/></div><div className="schema-gate"><div className="square-hole"/><span>Types</span><span>JSON schemas</span></div><div className="rejected">×</div><div className="accepted"><i/></div></div>;
}

function SwapModules() {
  return <div className="swap-scene" aria-hidden="true"><div className="module-chain">{Array.from({length:5}).map((_,i)=><div className={`module mm${i+1}`} key={i}><i/><i/><i/><i/></div>)}</div><div className="swap-arrows"><i/><i/></div><div className="replacement"><i/><i/><i/><i/></div></div>;
}

function UnderHood() {
  return <div className="hood-scene" aria-hidden="true"><div className="machine-lid"><i/><i/><i/></div><div className="hood-gears"><i className="hg1">✦</i><i className="hg2">✦</i><i className="hg3">✦</i><span/><span/></div><div className="machine-shell"/></div>;
}

function IdempotentScene() {
  return <div className="idem-scene" aria-hidden="true"><div className="duplicate d1"><i/></div><div className="duplicate d2"><i/></div><div className="idem-track"><i/><i/></div><div className="idem-machine"><span>✓</span></div><div className="receipt r1">◆</div><div className="receipt r2">✓</div><div className="shield">✓</div></div>;
}

function ParallelScene() {
  return <div className="parallel-scene" aria-hidden="true"><div className="queue-stack">{Array.from({length:6}).map((_,i)=><i key={i}/>)}</div><div className="fork"><i/><i/><i/><i/></div>{[1,2,3,4].map(n=><div className={`lane lane${n}`} key={n}><i/><b/></div>)}<div className="merge"><i/><i/><i/><i/></div><div className="parallel-done">✓</div></div>;
}

function FallbackScene() {
  return <div className="fallback-scene" aria-hidden="true"><div className="packet"><i/></div><div className="main-route"><i/></div><div className="broken-node">×</div><div className="short-circuit"><i/></div><div className="fallback-route"><i/></div><div className="backup-node">↻</div><div className="success-node">✓</div></div>;
}

function ObserveScene() {
  return <div className="observe-scene" aria-hidden="true"><DenseSystem mode="mapped"/>{[1,2,3,4].map(n=><div className={`sensor sensor${n}`} key={n}><i/><b>✓</b></div>)}<div className="scope"><svg viewBox="0 0 100 45"><polyline points="0,25 12,25 18,10 27,37 36,18 46,25 58,25 67,7 78,35 87,25 100,25"/></svg></div></div>;
}

function MetricsScene() {
  return <div className="metrics-scene" aria-hidden="true"><div className="target"><i/><i/><i/><b/></div><div className="metric-output">◆</div><div className="measure-line"><i/></div><div className="bars">{[38,55,48,72,68,90].map((h,i)=><i style={{"--h":`${h}%`} as React.CSSProperties} key={i}/>)}</div><div className="loop-back">↻</div></div>;
}

function Slide({ index }: { index: number }) {
  switch(index){
    case 0:return <section className="slide split title-slide"><div className="copy"><h1>Building In the <em>AI era</em></h1><h2>The AI Capabilities vs. Bottlenecks</h2></div><LegoTower/></section>;
    case 1:return <section className="slide split"><div className="copy"><h2>What AI Does Well:</h2><p>Localized execution, well-documented patterns, isolated reasoning, small-scale perfection.</p></div><AICraft/></section>;
    case 2:return <section className="slide split"><div className="copy"><p className="kicker">reason for this is</p><h2>The AI Bottleneck:</h2><p>Context window limits &amp; recall decay over long horizons.</p></div><ContextConveyor/></section>;
    case 3:return <section className="slide split"><div className="copy"><h2>High blast-radius:</h2><p>Needing massive reference context just to safely make a small change. <em>(jagged intelligence)</em></p></div><FallingTower/></section>;
    case 4:return <section className="slide split"><div className="copy"><p className="statement">Inability to &quot;imagine&quot; or hold an end-to-end multi-step system architecture simultaneously.</p></div><DenseSystem mode="spotlight"/></section>;
    case 5:return <section className="slide system-slide"><h1>Systems Thinking is <em>cool</em></h1><DenseSystem/></section>;
    case 6:return <section className="slide split system-definition"><div className="copy"><h2>What really is it:</h2><p>Every system is simply a network of processes.</p></div><DenseSystem mode="mapped"/></section>;
    case 7:return <section className="slide process-slide"><p className="statement">Every process is an <em>Input ---&gt; Process----&gt; Output</em> machine.</p><ProcessMachine/></section>;
    case 8:return <section className="slide split"><div className="copy"><h2>what anyone should do:</h2><p>Designing the complete input/output layout, edge cases, and interaction maps before execution begins.</p></div><Planner/></section>;
    case 9:return <section className="slide split"><div className="copy"><h2>&quot;Zooming&quot; will solve more things:</h2><p><em>Zoom In:</em> Treat any individual step as its own micro-system for troubleshooting and isolated AI generation.</p></div><ZoomSystem/></section>;
    case 10:return <section className="slide split"><div className="copy"><p className="kicker">what really to have</p><h2><span className="number">1.</span> Process Mapping:</h2><p>Deep understanding of existing business/technical Workflows as a system <em>(map it or reimagine it to give the same output)</em></p></div><MappingScene/></section>;
    case 11:return <section className="slide split"><div className="copy"><h2><span className="number">2.</span> Clear Schemas:</h2><p>Explicitly defined Input/Output contracts <em>(Types, JSON schemas).</em></p></div><SchemaGate/></section>;
    case 12:return <section className="slide split"><div className="copy"><h2><span className="number">3.</span> Decoupled Architecture:</h2><p>Modular components that can be swapped or modified without cascading failures.</p></div><SwapModules/></section>;
    case 13:return <section className="slide split"><div className="copy"><h2><span className="number">4.</span>Understanding:</h2><p>how the technology work under the hood</p></div><UnderHood/></section>;
    case 14:return <section className="slide split"><div className="copy"><h2><span className="number">4.</span> Idempotency &amp; Latency:</h2><p>Ensuring steps can be safely re-run without bad side effects.</p></div><IdempotentScene/></section>;
    case 15:return <section className="slide split"><div className="copy"><h2><span className="number">5.</span> Asynchrony &amp; Concurrency:</h2><p>Managing non-blocking queues and parallel execution.</p></div><ParallelScene/></section>;
    case 16:return <section className="slide split"><div className="copy"><h2><span className="number">6.</span> Error Handling, Fallbacks, and short circuiting:</h2><p>Designing for non-deterministic AI outputs.</p></div><FallbackScene/></section>;
    case 17:return <section className="slide split"><div className="copy"><h2><span className="number">7.</span> Testing &amp; Observability:</h2><p>Modular unit tests for each process node.</p></div><ObserveScene/></section>;
    default:return <section className="slide split"><div className="copy"><h2><span className="number">8.</span> Evaluation &amp; Metrics:</h2><p>Continuous measurement against standard standards</p></div><MetricsScene/></section>;
  }
}

export default function Home(){
  const[slide,setSlide]=useState(0);const[direction,setDirection]=useState<"next"|"prev">("next");const wheelLock=useRef(false);const touchStart=useRef<number|null>(null);
  const go=useCallback((delta:number)=>{setDirection(delta>0?"next":"prev");setSlide(current=>Math.max(0,Math.min(TOTAL-1,current+delta)))},[]);
  useEffect(()=>{const onKey=(event:KeyboardEvent)=>{if(["ArrowRight","ArrowDown"," ","PageDown"].includes(event.key)){event.preventDefault();go(1)}if(["ArrowLeft","ArrowUp","PageUp"].includes(event.key)){event.preventDefault();go(-1)}if(event.key==="Home")setSlide(0);if(event.key==="End")setSlide(TOTAL-1)};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[go]);
  return <main className="deck" onWheel={event=>{if(wheelLock.current||Math.abs(event.deltaY)<30)return;wheelLock.current=true;go(event.deltaY>0?1:-1);setTimeout(()=>{wheelLock.current=false},700)}} onTouchStart={e=>{touchStart.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touchStart.current===null)return;const d=touchStart.current-e.changedTouches[0].clientX;if(Math.abs(d)>45)go(d>0?1:-1);touchStart.current=null}}>
    <div className="ambient" aria-hidden="true"><span/><span/><span/></div><div key={slide} className={`slide-frame enter-${direction}`}><Slide index={slide}/></div>
    <button className="nav-arrow nav-left" onClick={()=>go(-1)} disabled={slide===0} aria-label="Previous slide"><Arrow direction="left"/></button><button className="nav-arrow nav-right" onClick={()=>go(1)} disabled={slide===TOTAL-1} aria-label="Next slide"><Arrow/></button><div className="progress" aria-label={`Slide ${slide+1} of ${TOTAL}`}><strong>{String(slide+1).padStart(2,"0")}</strong><span>/</span><small>{String(TOTAL).padStart(2,"0")}</small></div>
  </main>;
}
