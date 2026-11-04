"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

const PLUMES = Array.from({ length: 16 }, (_, i) => ({
  y: +(96 - i * 5.5).toFixed(1),
  spread: +(6 + i * 1.6).toFixed(1),
  dir: i % 2 ? 1 : -1,
  o: +(0.9 - i * 0.03).toFixed(2),
}));

// A pampas plume: a stem and a fan of short strokes.
function Pampas({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 260" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M60 258 C62 200 56 150 60 96" strokeWidth="2.4" />
      {PLUMES.map((p, i) => (
        <path key={i} d={`M60 ${p.y + 4} q ${p.dir * p.spread} -8 ${p.dir * p.spread * 1.6} -22`} strokeWidth="2.2" opacity={p.o} />
      ))}
      <path d="M60 96 C58 70 62 50 60 20" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Terracotta Arch — the boho-modern suite: a tall terracotta arch on cream,
 * a sage outline arch behind it, pampas plumes swaying at the edges, thin
 * italic serif. The arch rises into place and the words settle inside it.
 */
export function CardArch({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const terra = data.custom ? t.accent : "#c1683f";
  const sage = data.custom ? t.bg2 : "#9aa88a";
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="ar-stage" style={{ "--terra": terra, "--sage": sage } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="ar-arch-back" />
      <div className="ar-arch" />

      <Pampas className="ar-plume ar-plume-l" />
      <Pampas className="ar-plume ar-plume-r" />

      <Confetti colors={[terra, sage, "#f5e6cf"]} fireKey={fireKey} effect={data.effect} />

      <svg className="ar-grain" aria-hidden="true">
        <filter id={`g${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${id})`} />
      </svg>

      <div className="ar-content">
        {data.photo && <img src={data.photo} alt="" className="ar-photo" />}
        <div className="ar-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h2 className="ar-name"><span style={elemStyle(data, "name")}>{data.to}</span></h2>
        <div className="ar-rule" />
        <p className="ar-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="ar-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap');
.ar-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#3b2f27;
  background:radial-gradient(ellipse at 50% 20%, #faf4ea, #f1e6d6 75%);}
.ar-arch-back{position:absolute; left:50%; top:7%; width:min(70%,280px); height:82%; margin-left:calc(min(70%,280px) / -2); border-radius:999px 999px 20px 20px;
  border:1.5px solid var(--sage); transform:translate(-5%,3%); animation:ar-slide 1.5s .55s cubic-bezier(.2,.8,.2,1) both;}
@keyframes ar-slide{from{opacity:0; transform:translate(0,0)}to{opacity:1; transform:translate(-5%,3%)}}
.ar-arch{position:absolute; left:50%; top:8%; width:min(70%,280px); height:80%; margin-left:calc(min(70%,280px) / -2); border-radius:999px 999px 20px 20px;
  background:linear-gradient(180deg, color-mix(in srgb, var(--terra) 88%, #fff) 0%, var(--terra) 55%, color-mix(in srgb, var(--terra) 84%, #000) 100%);
  box-shadow:0 30px 60px rgba(120,70,40,.2); animation:ar-rise 1.3s .15s cubic-bezier(.2,.8,.2,1) both;}
.ar-arch::after{content:""; position:absolute; inset:10px; border:1px solid rgba(255,243,228,.38); border-radius:inherit;}
@keyframes ar-rise{from{opacity:0; transform:translateY(40px) scaleY(.96)}to{opacity:1; transform:none}}
.ar-plume{position:absolute; width:clamp(96px,28cqw,160px); height:auto; color:var(--sage); z-index:4; stroke-width:1.3; transform-origin:bottom center; animation:ar-sway 7s ease-in-out infinite;}
.ar-plume-l{left:-6%; bottom:-8%;}
.ar-plume-r{right:-7%; bottom:-6%; color:#c9a877; transform:scaleX(-1); animation-delay:-3.5s; animation-name:ar-sway-r;}
@keyframes ar-sway{0%,100%{rotate:-2deg}50%{rotate:2deg}}
@keyframes ar-sway-r{0%,100%{transform:scaleX(-1) rotate(2deg)}50%{transform:scaleX(-1) rotate(-2deg)}}
.ar-grain{position:absolute; inset:0; width:100%; height:100%; opacity:.06; mix-blend-mode:multiply; pointer-events:none; z-index:5;}
.ar-content{position:relative; z-index:10; width:min(70%,280px); padding:clamp(72px,22cqw,100px) 22px 40px; color:#fbf3e6; overflow-wrap:break-word;}
.ar-photo{display:block; margin:0 auto 1em; width:clamp(78px,20cqw,108px); height:clamp(78px,20cqw,108px); border-radius:50%; object-fit:cover; border:3px solid #fbf3e6;
  box-shadow:0 10px 26px rgba(60,30,10,.25); animation:ar-up 1s .8s both;}
.ar-eyebrow{font-size:clamp(.6rem,2.2cqw,.78rem); letter-spacing:.34em; text-transform:uppercase; color:#f6dcc6; padding-left:.34em; animation:ar-up 1s .95s both;}
.ar-name{margin:.25em 0 .1em; font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-weight:500; font-size:clamp(2.1rem,10cqw,4.3rem); line-height:1.05; color:#fff8ee; animation:ar-up 1.1s 1.15s both;}
.ar-rule{width:38px; height:1px; background:#f6dcc6; margin:.7em auto .95em; animation:ar-up 1s 1.35s both;}
.ar-msg{font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(1rem,3.5cqw,1.32rem); line-height:1.6; color:#fbeedd; max-width:26ch; margin:0 auto; animation:ar-up 1.1s 1.5s both; text-wrap:balance;}
.ar-from{margin-top:1.2em; font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-size:clamp(1rem,3.6cqw,1.4rem); color:#f6dcc6; animation:ar-up 1.1s 1.7s both;}
@keyframes ar-up{from{opacity:0; transform:translateY(12px)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.ar-arch-back,.ar-arch,.ar-plume,.ar-photo,.ar-eyebrow,.ar-name,.ar-rule,.ar-msg,.ar-from{animation:none !important}}
`;
