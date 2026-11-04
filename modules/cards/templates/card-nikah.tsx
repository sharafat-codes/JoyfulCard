"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

// An eight-point star lattice — the girih pattern on mosque tiles and on the
// borders of Nikah invitations across Pakistan, the Gulf and Central Asia.
function Girih({ id }: { id: string }) {
  return (
    <svg className="nk-lattice" aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M28 4 L34 22 L52 28 L34 34 L28 52 L22 34 L4 28 L22 22 Z" />
            <path d="M28 12 L32 24 L44 28 L32 32 L28 44 L24 32 L12 28 L24 24 Z" opacity=".6" />
            <circle cx="28" cy="28" r="2" fill="currentColor" stroke="none" />
            <path d="M0 0 L8 0 M0 0 L0 8 M56 56 L48 56 M56 56 L56 48" opacity=".5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Crescent() {
  return (
    <svg viewBox="0 0 64 64" className="nk-crescent" aria-hidden="true">
      <path d="M44 8a26 26 0 1 0 0 48 20 20 0 1 1 0-48Z" fill="currentColor" />
      <path d="M50 20l2.2 5.2L58 27l-5.8 1.8L50 34l-2.2-5.2L42 27l5.8-1.8Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Nikah — ivory and emerald with a gold mihrab arch and a girih star lattice.
 * The look of a printed Nikah card: light, formal, no glitter. The arch draws
 * itself in, then the names rise inside it.
 */
export function CardNikah({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const green = data.custom ? t.bg1 : "#0b5d4b";
  const gold = data.custom ? t.accent : "#b8902e";
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="nk-stage" style={{ "--green": green, "--gold": gold } as React.CSSProperties}>
      <style>{CSS}</style>
      <Girih id={`nk${id}`} />
      <div className="nk-band nk-band-top" />
      <div className="nk-band nk-band-bottom" />

      <svg className="nk-arch" viewBox="0 0 300 460" aria-hidden="true" preserveAspectRatio="none">
        <path className="nk-arch-line" d="M24 440 V190 C24 90 90 40 150 24 C210 40 276 90 276 190 V440" />
        <path className="nk-arch-line nk-arch-inner" d="M40 440 V196 C40 108 98 60 150 44 C202 60 260 108 260 196 V440" />
      </svg>

      <Confetti colors={[gold, "#dfe8e3", "#fff8e7"]} fireKey={fireKey} effect={data.effect} />

      <div className="nk-content">
        <Crescent />
        {data.photo && <img src={data.photo} alt="" className="nk-photo" />}
        <div className="nk-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h2 className="nk-name"><span style={elemStyle(data, "name")}>{data.to}</span></h2>
        <div className="nk-rule"><i /><b /><i /></div>
        <p className="nk-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="nk-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
.nk-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center;
  color:var(--green); background:radial-gradient(circle at 50% 30%, #fffdf7 0%, #f6efe0 70%, #ebe1cc 100%);}
.nk-lattice{position:absolute; inset:0; width:100%; height:100%; color:var(--gold); opacity:.16;}
.nk-band{position:absolute; left:0; right:0; height:14px; background:var(--green);
  background-image:repeating-linear-gradient(90deg, transparent 0 10px, color-mix(in srgb, var(--gold) 70%, transparent) 10px 12px);}
.nk-band-top{top:0; border-bottom:2px solid var(--gold);}
.nk-band-bottom{bottom:0; border-top:2px solid var(--gold);}
.nk-arch{position:absolute; inset:5% 6%; width:88%; height:90%; z-index:2; pointer-events:none;}
.nk-arch-line{fill:none; stroke:var(--gold); stroke-width:2.2; stroke-dasharray:1400; stroke-dashoffset:1400; animation:nk-draw 2.4s ease-out .1s forwards;}
.nk-arch-inner{stroke-width:1; opacity:.7; animation-delay:.5s;}
@keyframes nk-draw{to{stroke-dashoffset:0}}
.nk-content{position:relative; z-index:10; padding:60px 40px 48px; max-width:82%; overflow-wrap:break-word;}
.nk-crescent{width:clamp(30px,8cqw,44px); height:auto; color:var(--gold); margin:0 auto .5em; display:block; animation:nk-in 1s .6s both;}
.nk-photo{display:block; margin:0 auto .8em; width:clamp(84px,21cqw,118px); height:clamp(84px,21cqw,118px); object-fit:cover;
  border-radius:50% 50% 10px 10px / 40% 40% 10px 10px; border:2px solid var(--gold); box-shadow:0 10px 30px rgba(11,93,75,.18); animation:nk-in 1s .7s both;}
.nk-eyebrow{font-size:clamp(.8rem,2.7cqw,1.05rem); letter-spacing:.26em; text-transform:uppercase; color:var(--gold); font-weight:600; animation:nk-in .9s .8s both;}
.nk-name{margin:.25em 0 .15em; font-family:Georgia,'Times New Roman',serif; font-weight:600; font-size:clamp(2.1rem,8.8cqw,4.2rem); line-height:1.12; color:var(--green); animation:nk-rise 1s 1s both;}
.nk-rule{display:flex; align-items:center; justify-content:center; gap:8px; margin:.5em auto .9em; animation:nk-in 1s 1.2s both;}
.nk-rule i{display:block; height:1px; width:46px; background:var(--gold);}
.nk-rule b{display:block; width:7px; height:7px; rotate:45deg; border:1px solid var(--gold);}
.nk-msg{font-size:clamp(.95rem,3.1cqw,1.2rem); line-height:1.8; max-width:34ch; margin:0 auto; color:#2b3a35; animation:nk-in 1s 1.35s both; text-wrap:balance;}
.nk-from{margin-top:1.3em; font-family:Georgia,serif; font-style:italic; font-size:clamp(.95rem,3.2cqw,1.25rem); color:var(--gold); animation:nk-in 1s 1.5s both;}
@keyframes nk-in{from{opacity:0; transform:translateY(12px)}to{opacity:1; transform:none}}
@keyframes nk-rise{from{opacity:0; transform:translateY(20px) scale(.97)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.nk-arch-line,.nk-crescent,.nk-photo,.nk-eyebrow,.nk-name,.nk-rule,.nk-msg,.nk-from{animation:none !important; stroke-dashoffset:0}}
`;
