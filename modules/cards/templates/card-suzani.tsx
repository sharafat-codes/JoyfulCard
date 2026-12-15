"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

// A suzani medallion — the embroidered sun-flower that covers Uzbek and Tajik
// wedding textiles. Petal angles are whole numbers so the SVG serialises
// identically on server and client.
const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);

function Medallion({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 200" aria-hidden="true">
      <g fill="none" strokeWidth="2.4" strokeLinecap="round">
        {PETALS.map((a) => (
          <path key={`o${a}`} d="M100 18 C116 40 116 62 100 78 C84 62 84 40 100 18 Z" stroke="var(--rust)" transform={`rotate(${a} 100 100)`} />
        ))}
        {PETALS.map((a) => (
          <path key={`i${a}`} d="M100 34 C108 46 108 60 100 70 C92 60 92 46 100 34 Z" fill="var(--rust)" stroke="none" opacity=".85" transform={`rotate(${a + 15} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="22" stroke="var(--indigo)" />
        <circle cx="100" cy="100" r="14" fill="var(--indigo)" stroke="none" />
        <circle cx="100" cy="100" r="6" fill="var(--cream)" stroke="none" />
        {PETALS.map((a) => (
          <circle key={`d${a}`} cx="100" cy="88" r="2.2" fill="var(--cream)" stroke="none" transform={`rotate(${a + 15} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

function Vine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 40" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 20 C40 0 60 40 100 20 S160 0 200 20 S260 40 300 20 S360 0 400 20" fill="none" stroke="var(--indigo)" strokeWidth="2" />
      {[50, 150, 250, 350].map((x) => (
        <circle key={x} cx={x} cy="20" r="5" fill="var(--rust)" />
      ))}
      {[100, 200, 300].map((x) => (
        <path key={x} d={`M${x} 20 l-6 -9 l12 0 Z`} fill="var(--indigo)" />
      ))}
    </svg>
  );
}

/**
 * To'y — Uzbek wedding card in the suzani style: cream linen, rust-red
 * sun-flowers, indigo vines. Built for the Central Asian hosts who found
 * InvitifyCard first. Medallions turn slowly, like the embroidery catching light.
 */
export function CardSuzani({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const rust = data.custom ? t.accent : "#b3362a";
  const indigo = data.custom ? t.bg1 : "#1f3a93";

  return (
    <div className="sz-stage" style={{ "--rust": rust, "--indigo": indigo, "--cream": "#fbf4e4" } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="sz-linen" />
      <Medallion className="sz-med sz-med-tl" />
      <Medallion className="sz-med sz-med-br" />
      <Medallion className="sz-med sz-med-sm sz-med-tr" />
      <Medallion className="sz-med sz-med-sm sz-med-bl" />
      <Vine className="sz-vine sz-vine-top" />
      <Vine className="sz-vine sz-vine-bottom" />

      <Confetti colors={[rust, indigo, "#e8b84a"]} fireKey={fireKey} effect={data.effect} />

      <div className="sz-content">
        {data.photo && <img src={data.photo} alt="" className="sz-photo" />}
        <div className="sz-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h2 className="sz-name"><span style={elemStyle(data, "name")}>{data.to}</span></h2>
        <div className="sz-rule"><i /><b /><i /></div>
        <p className="sz-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="sz-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
.sz-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#2a1f16; background:var(--cream);}
.sz-linen{position:absolute; inset:0; opacity:.5;
  background-image:repeating-linear-gradient(0deg, rgba(0,0,0,.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.035) 0 1px, transparent 1px 3px);}
.sz-med{position:absolute; width:clamp(150px,46cqw,290px); height:auto; animation:sz-turn 80s linear infinite; z-index:1;}
.sz-med-tl{left:-16%; top:-9%;}
.sz-med-br{right:-16%; bottom:-9%; animation-direction:reverse;}
.sz-med-sm{width:clamp(70px,20cqw,120px); opacity:.85;}
.sz-med-tr{right:-6%; top:12%;}
.sz-med-bl{left:-6%; bottom:14%; animation-direction:reverse;}
@keyframes sz-turn{to{rotate:360deg}}
.sz-vine{position:absolute; left:6%; right:6%; height:clamp(14px,4cqw,24px); width:88%; z-index:2;}
.sz-vine-top{top:18px;}
.sz-vine-bottom{bottom:18px; transform:scaleY(-1);}
.sz-content{position:relative; z-index:10; padding:64px 40px 52px; max-width:80%; overflow-wrap:break-word;}
.sz-photo{display:block; margin:0 auto .9em; width:clamp(84px,21cqw,118px); height:clamp(84px,21cqw,118px); border-radius:50%; object-fit:cover;
  border:3px solid var(--rust); box-shadow:0 0 0 6px var(--cream), 0 0 0 7px var(--indigo), 0 12px 30px rgba(42,31,22,.2); animation:sz-in 1s .1s both;}
.sz-eyebrow{font-size:clamp(.8rem,2.7cqw,1.05rem); letter-spacing:.26em; text-transform:uppercase; color:var(--indigo); font-weight:700; animation:sz-in .9s .2s both;}
.sz-name{margin:.25em 0 .12em; font-family:Georgia,'Times New Roman',serif; font-weight:700; font-size:clamp(2.1rem,8.8cqw,4.2rem); line-height:1.1; color:var(--rust); animation:sz-rise .9s .35s both;}
.sz-rule{display:flex; align-items:center; justify-content:center; gap:8px; margin:.45em auto .9em; animation:sz-in 1s .55s both;}
.sz-rule i{display:block; height:2px; width:44px; background:var(--indigo); border-radius:2px;}
.sz-rule b{display:block; width:9px; height:9px; rotate:45deg; background:var(--rust);}
.sz-msg{font-size:clamp(.95rem,3.1cqw,1.2rem); line-height:1.78; max-width:33ch; margin:0 auto; color:#3b2d22; animation:sz-in 1s .7s both; text-wrap:balance;}
.sz-from{margin-top:1.3em; font-family:Georgia,serif; font-style:italic; font-size:clamp(.95rem,3.2cqw,1.25rem); color:var(--indigo); animation:sz-in 1s .85s both;}
@keyframes sz-in{from{opacity:0; transform:translateY(12px)}to{opacity:1; transform:none}}
@keyframes sz-rise{from{opacity:0; transform:translateY(20px) scale(.97)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.sz-med,.sz-photo,.sz-eyebrow,.sz-name,.sz-rule,.sz-msg,.sz-from{animation:none !important}}
`;
