"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

// A toile repeat: a sprig with three blooms, the pattern on blue-and-white china.
function Toile({ id }: { id: string }) {
  return (
    <svg className="pc-toile" aria-hidden="true">
      <defs>
        <pattern id={id} width="150" height="150" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round">
            <path d="M20 100 C30 70 50 60 60 30" />
            <path d="M40 72 C30 64 24 56 26 46" />
            <path d="M52 48 C62 44 70 46 76 54" />
            <path d="M90 100 C96 84 92 70 100 60" />
          </g>
          <g fill="currentColor">
            <circle cx="60" cy="28" r="3" />
            <circle cx="25" cy="44" r="2.2" />
            <circle cx="78" cy="56" r="2.2" />
            <circle cx="102" cy="58" r="2" />
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="60" cy="21" rx="2" ry="4" transform={`rotate(${a} 60 28)`} opacity=".5" />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// The rim of the plate: a dashed ring and a ring of small petals.
function Rim() {
  return (
    <svg className="pc-rim" viewBox="0 0 300 300" aria-hidden="true">
      <circle cx="150" cy="150" r="144" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="150" cy="150" r="136" fill="none" stroke="currentColor" strokeWidth=".8" strokeDasharray="3 5" />
      <g fill="currentColor" opacity=".55">
        {Array.from({ length: 36 }, (_, i) => (
          <ellipse key={i} cx="150" cy="13" rx="1.8" ry="3.6" transform={`rotate(${i * 10} 150 150)`} />
        ))}
      </g>
      <circle cx="150" cy="150" r="124" fill="none" stroke="currentColor" strokeWidth="1" opacity=".6" />
    </svg>
  );
}

/**
 * Porcelain — blue-and-white china. Cobalt toile on white, the names inside a
 * plate whose rim turns slowly. The classic look for a formal daytime wedding,
 * and the only light-blue design in the set.
 */
export function CardPorcelain({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const blue = data.custom ? t.accent : "#1f3f8f";
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="pc-stage" style={{ "--blue": blue } as React.CSSProperties}>
      <style>{CSS}</style>
      <Toile id={`pc${id}`} />
      <div className="pc-glow" />
      <div className="pc-plate">
        <Rim />
      </div>

      <Confetti colors={[blue, "#9db8e8", "#ffffff"]} fireKey={fireKey} effect={data.effect} />

      <div className="pc-content">
        {data.photo && <img src={data.photo} alt="" className="pc-photo" />}
        <div className="pc-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="pc-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <div className="pc-rule"><i /><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="var(--blue)" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="12" cy="5" rx="2" ry="4" fill="var(--blue)" transform={`rotate(${a} 12 12)`} />)}</svg><i /></div>
        <p className="pc-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="pc-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
.pc-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:var(--blue);
  background:radial-gradient(ellipse at 50% 40%, #ffffff 0%, #f3f6fb 70%, #e6ecf6 100%);}
.pc-toile{position:absolute; inset:0; width:100%; height:100%; color:var(--blue); opacity:.09; animation:pc-fade 1.6s both;}
.pc-glow{position:absolute; left:50%; top:50%; width:min(92%,360px); aspect-ratio:1; translate:-50% -50%; border-radius:50%;
  background:radial-gradient(circle, #ffffff 55%, rgba(255,255,255,.6) 72%, transparent 76%); animation:pc-fade 1.2s .1s both;}
.pc-plate{position:absolute; left:50%; top:50%; width:min(94%,370px); aspect-ratio:1; translate:-50% -50%; color:var(--blue); animation:pc-pop 1.3s .2s cubic-bezier(.2,.8,.2,1) both;}
.pc-rim{width:100%; height:100%; animation:pc-turn 120s linear infinite;}
@keyframes pc-turn{to{rotate:360deg}}
@keyframes pc-pop{from{opacity:0; transform:scale(.9)}to{opacity:1; transform:none}}
.pc-content{position:relative; z-index:10; padding:40px 44px; max-width:min(78%,300px); overflow-wrap:break-word;}
.pc-photo{display:block; margin:0 auto .9em; width:clamp(72px,19cqw,100px); height:clamp(72px,19cqw,100px); border-radius:50%; object-fit:cover; border:2px solid var(--blue);
  box-shadow:0 0 0 6px #fff, 0 10px 26px rgba(31,63,143,.18); animation:pc-up 1s .7s both;}
.pc-eyebrow{font-size:clamp(.6rem,2.1cqw,.78rem); letter-spacing:.38em; text-transform:uppercase; font-weight:600; padding-left:.38em; animation:pc-up 1s .9s both;}
.pc-name{margin:.3em 0 .1em; font-family:'Cormorant Garamond',Georgia,serif; font-weight:600; font-size:clamp(2rem,8.8cqw,3.9rem); line-height:1.05; color:var(--blue); animation:pc-up 1.1s 1.1s both;}
.pc-rule{display:flex; align-items:center; justify-content:center; gap:8px; margin:.5em auto .9em; animation:pc-up 1s 1.3s both;}
.pc-rule i{display:block; height:1px; width:36px; background:linear-gradient(90deg,transparent,var(--blue));}
.pc-rule i:last-child{background:linear-gradient(90deg,var(--blue),transparent);}
.pc-rule svg{width:16px; height:16px;}
.pc-msg{font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(.98rem,3.3cqw,1.25rem); line-height:1.6; color:#2d3f6b; max-width:24ch; margin:0 auto; animation:pc-up 1.1s 1.5s both; text-wrap:balance;}
.pc-from{margin-top:1.1em; font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-size:clamp(1rem,3.4cqw,1.3rem); color:var(--blue); animation:pc-up 1.1s 1.7s both;}
@keyframes pc-up{from{opacity:0; transform:translateY(10px)}to{opacity:1; transform:none}}
@keyframes pc-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.pc-toile,.pc-glow,.pc-plate,.pc-rim,.pc-photo,.pc-eyebrow,.pc-name,.pc-rule,.pc-msg,.pc-from{animation:none !important} .pc-toile{opacity:.09}}
`;
