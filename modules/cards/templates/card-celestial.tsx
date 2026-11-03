"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

// Fixed star field and dust so server and client agree on every value.
const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 53) % 100,
  top: (i * 31) % 100,
  size: 1 + (i % 3),
  delay: +((i * 0.7) % 5).toFixed(1),
  dur: 2.5 + (i % 4),
}));
const DUST = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 61) % 100,
  dur: 9 + (i % 5) * 2,
  delay: +((i * 1.3) % 9).toFixed(1),
  size: 2 + (i % 2),
}));
// A constellation across the upper sky.
const LINE = [[40, 72], [78, 50], [114, 82], [150, 58], [188, 92], [232, 66], [264, 108]];

function Moon() {
  return (
    <svg viewBox="0 0 64 64" className="ce-moon" aria-hidden="true">
      {/* Outer arc bulges 28px, the inner one 11px: the difference is the crescent. */}
      <path d="M40 4 A28 28 0 1 0 40 60 A40 40 0 0 1 40 4 Z" fill="var(--gold)" />
    </svg>
  );
}

/**
 * Celestial — a midnight sky that twinkles, a constellation drawing itself
 * between the stars, gold dust rising, a slow-turning astral ring around the
 * names. The crescent makes it right for Eid as well as a wedding night.
 */
export function CardCelestial({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const sky1 = data.custom ? t.bg1 : "#1b2452";
  const sky2 = data.custom ? t.bg2 : "#070a1c";
  const gold = data.custom ? t.accent : "#e2c177";

  return (
    <div className="ce-stage" style={{ "--sky1": sky1, "--sky2": sky2, "--gold": gold } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="ce-nebula" />
      <div className="ce-stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <span key={i} className="ce-star" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
        ))}
      </div>
      <svg className="ce-lines" viewBox="0 0 300 460" preserveAspectRatio="none" aria-hidden="true">
        <polyline className="ce-line" vectorEffect="non-scaling-stroke" points={LINE.map((p) => p.join(",")).join(" ")} />
        {LINE.map(([x, y], i) => <circle key={i} className="ce-node" cx={x} cy={y} r="2.2" style={{ animationDelay: `${1.2 + i * 0.25}s` }} />)}
      </svg>
      <Moon />
      <div className="ce-dust" aria-hidden="true">
        {DUST.map((d, i) => (
          <span key={i} style={{ left: `${d.left}%`, width: d.size, height: d.size, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }} />
        ))}
      </div>
      <svg className="ce-ring" viewBox="0 0 300 300" aria-hidden="true">
        <circle cx="150" cy="150" r="146" fill="none" stroke="var(--gold)" strokeWidth="1" opacity=".45" />
        <circle cx="150" cy="150" r="140" fill="none" stroke="var(--gold)" strokeWidth="5" strokeDasharray="1 10.98" opacity=".5" />
      </svg>

      <Confetti colors={[gold, "#ffffff", "#9fb3ff"]} fireKey={fireKey} effect={data.effect} />

      <div className="ce-content">
        {data.photo && <img src={data.photo} alt="" className="ce-photo" />}
        <div className="ce-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="ce-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <div className="ce-rule"><i /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z" fill="var(--gold)" /></svg><i /></div>
        <p className="ce-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="ce-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap');
.ce-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#eef0ff;
  background:linear-gradient(180deg, var(--sky1) 0%, var(--sky2) 100%);}
.ce-nebula{position:absolute; inset:-20%; background:radial-gradient(ellipse at 30% 25%, rgba(124,92,214,.35), transparent 45%), radial-gradient(ellipse at 75% 70%, rgba(46,98,170,.3), transparent 42%);
  animation:ce-drift 24s ease-in-out infinite alternate;}
@keyframes ce-drift{from{transform:translate(0,0)}to{transform:translate(-5%,4%)}}
.ce-stars{position:absolute; inset:0; pointer-events:none;}
.ce-star{position:absolute; border-radius:50%; background:#fff; box-shadow:0 0 6px rgba(255,255,255,.8); animation:ce-twinkle ease-in-out infinite;}
@keyframes ce-twinkle{0%,100%{opacity:.25; transform:scale(.8)}50%{opacity:1; transform:scale(1.2)}}
.ce-lines{position:absolute; inset:0; width:100%; height:100%; pointer-events:none;}
.ce-line{fill:none; stroke:var(--gold); stroke-width:.8; opacity:.75; stroke-dasharray:600; stroke-dashoffset:600; animation:ce-draw 2.6s 1s ease-out forwards;}
@keyframes ce-draw{to{stroke-dashoffset:0}}
.ce-node{fill:#fff; opacity:0; animation:ce-pop .6s both;}
@keyframes ce-pop{from{opacity:0; r:0}to{opacity:1; r:2.2}}
.ce-moon{position:absolute; top:5%; left:7%; width:clamp(34px,11cqw,58px); height:auto; filter:drop-shadow(0 0 14px color-mix(in srgb, var(--gold) 60%, transparent)); animation:ce-fade 1.6s .4s both;}
.ce-dust{position:absolute; inset:0; pointer-events:none;}
.ce-dust span{position:absolute; bottom:-3%; border-radius:50%; background:var(--gold); opacity:0; animation:ce-rise linear infinite;}
@keyframes ce-rise{0%{transform:translate(0,0); opacity:0}10%{opacity:.9}90%{opacity:.3}100%{transform:translate(14px,-110vh); opacity:0}}
.ce-ring{position:absolute; left:50%; top:50%; width:min(90%,340px); height:auto; translate:-50% -50%; animation:ce-spin 110s linear infinite, ce-fade 1.6s .8s both; pointer-events:none;}
@keyframes ce-spin{to{rotate:360deg}}
.ce-content{position:relative; z-index:10; padding:60px 40px; max-width:76%; overflow-wrap:break-word;}
.ce-photo{display:block; margin:0 auto 1em; width:clamp(80px,21cqw,112px); height:clamp(80px,21cqw,112px); border-radius:50%; object-fit:cover; border:1.5px solid var(--gold);
  box-shadow:0 0 0 8px rgba(226,193,119,.1), 0 0 40px rgba(226,193,119,.25); animation:ce-up 1s .7s both;}
.ce-eyebrow{font-size:clamp(.64rem,2.3cqw,.86rem); letter-spacing:.4em; text-transform:uppercase; color:var(--gold); padding-left:.4em; animation:ce-up 1s .9s both;}
.ce-name{margin:.3em 0 .1em; font-family:'Cormorant Garamond',Georgia,serif; font-weight:600; font-size:clamp(2.2rem,9.6cqw,4.4rem); line-height:1.08;
  background:linear-gradient(100deg,#b8954a,#fff1c2 46%,var(--gold) 56%,#b8954a); background-size:220% auto; -webkit-background-clip:text; background-clip:text; color:transparent;
  text-shadow:none; animation:ce-up 1.1s 1.1s both, ce-foil 8s linear 2.4s infinite;}
@keyframes ce-foil{to{background-position:220% center}}
.ce-rule{display:flex; align-items:center; justify-content:center; gap:10px; margin:.5em auto .95em; animation:ce-up 1s 1.3s both;}
.ce-rule i{display:block; height:1px; width:44px; background:linear-gradient(90deg,transparent,var(--gold));}
.ce-rule i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.ce-rule svg{width:12px; height:12px;}
.ce-msg{font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(1rem,3.5cqw,1.34rem); line-height:1.65; color:#dfe3ff; max-width:28ch; margin:0 auto; animation:ce-up 1.1s 1.5s both; text-wrap:balance;}
.ce-from{margin-top:1.3em; font-size:clamp(.7rem,2.5cqw,.95rem); letter-spacing:.3em; text-transform:uppercase; color:var(--gold); padding-left:.3em; animation:ce-up 1.1s 1.7s both;}
@keyframes ce-up{from{opacity:0; transform:translateY(12px)}to{opacity:1; transform:none}}
@keyframes ce-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.ce-nebula,.ce-star,.ce-line,.ce-node,.ce-moon,.ce-dust span,.ce-ring,.ce-photo,.ce-eyebrow,.ce-name,.ce-rule,.ce-msg,.ce-from{animation:none !important}
  .ce-line{stroke-dashoffset:0} .ce-node{opacity:1} .ce-star{opacity:.8} .ce-dust{display:none} .ce-name{color:var(--gold); -webkit-text-fill-color:var(--gold)}}
`;
