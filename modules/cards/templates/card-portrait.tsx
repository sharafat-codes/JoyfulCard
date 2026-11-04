"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, cardPhoto, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

function Seal({ initial }: { initial: string }) {
  return (
    <svg className="pt-seal" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="pt-seal-g" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f6dc9a" />
          <stop offset=".55" stopColor="#c9a24f" />
          <stop offset="1" stopColor="#8a6a2a" />
        </radialGradient>
      </defs>
      <path d="M50 4c6 0 9 5 15 5s10-3 15 1 4 10 8 15 7 7 7 13-4 9-4 15 3 10-1 15-10 4-15 8-7 7-13 7-9-4-15-4-10 3-15-1-4-10-8-15-7-7-7-13 4-9 4-15-3-10 1-15 10-4 15-8 7-7 13-7z" fill="url(#pt-seal-g)" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#7a5a22" strokeWidth="1.2" opacity=".6" />
      <text x="50" y="60" textAnchor="middle" fontFamily="Georgia, serif" fontSize="30" fill="#6a4a16" opacity=".85">{initial}</text>
    </svg>
  );
}

/**
 * Portrait — the couple's photo fills the card, but first the envelope. A
 * dark envelope sealed in gold: the seal lifts, the flaps fold back, and the
 * photo rises out of it with the names in script. Then a slow drift on the
 * photo and a fade so the words stay readable. Without a photo the envelope
 * still opens onto a warm dusk gradient.
 */
export function CardPortrait({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const accent = data.custom ? t.accent : "#f3dcc2";
  const envelope = data.custom ? t.bg1 : "#3b2a28";
  const photo = cardPhoto(data);
  const initial = (data.to.trim()[0] || "♥").toUpperCase();

  return (
    <div className="pt-stage" style={{ "--accent": accent, "--env": envelope } as React.CSSProperties}>
      <style>{CSS}</style>

      {/* The card inside the envelope: rises once the flaps are open. */}
      <div className="pt-card">
        {photo ? <img src={photo} alt="" className="pt-photo" /> : <div className="pt-fallback" />}
        <div className="pt-fade" />
        <div className="pt-grain" />
        <Confetti colors={[accent, "#ffffff", "#d9b48f"]} fireKey={fireKey} effect={data.effect} />
        <div className="pt-content">
          <div className="pt-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
          <h1 className="pt-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
          <div className="pt-rule"><i /><b /><i /></div>
          <p className="pt-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
          {data.from.trim() && <div className="pt-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
        </div>
      </div>

      {/* Envelope: back, then the four flaps, then the seal on top. */}
      <div className="pt-env" aria-hidden="true">
        <div className="pt-flap pt-flap-l" />
        <div className="pt-flap pt-flap-r" />
        <div className="pt-flap pt-flap-b" />
        <div className="pt-flap pt-flap-t" />
        <Seal initial={initial} />
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@500;600&display=swap');
.pt-stage{position:absolute; inset:0; overflow:hidden; color:#fff; background:color-mix(in srgb, var(--env) 70%, #000); perspective:900px;}

/* --- the card (photo) --- */
.pt-card{position:absolute; inset:0; display:flex; align-items:flex-end; justify-content:center; text-align:center; overflow:hidden; background:#2a1d1a;
  transform:translateY(38%) scale(.78); opacity:0; animation:pt-rise 1.4s 2.3s cubic-bezier(.2,.8,.2,1) forwards;}
@keyframes pt-rise{to{transform:none; opacity:1}}
.pt-photo{position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center 30%; animation:pt-kb 24s 3.6s ease-in-out infinite alternate;}
@keyframes pt-kb{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-1.5%,1%)}}
.pt-fallback{position:absolute; inset:0; background:radial-gradient(ellipse at 50% 28%, #c98f73 0%, #7c4a44 45%, #2a1d1a 100%);}
.pt-fade{position:absolute; inset:0; background:linear-gradient(180deg, rgba(20,12,10,.18) 0%, rgba(20,12,10,0) 30%, rgba(20,12,10,.45) 62%, rgba(20,12,10,.88) 100%);}
.pt-grain{position:absolute; inset:0; opacity:.06; mix-blend-mode:overlay; pointer-events:none; background-image:radial-gradient(rgba(255,255,255,.9) .6px, transparent .6px); background-size:4px 4px;}
.pt-content{position:relative; z-index:10; padding:0 34px clamp(64px,13cqh,96px); max-width:88%; overflow-wrap:break-word; text-shadow:0 2px 18px rgba(0,0,0,.5);}
.pt-eyebrow{font-size:clamp(.6rem,2.2cqw,.78rem); letter-spacing:.42em; text-transform:uppercase; color:var(--accent); padding-left:.42em; animation:pt-up 1.2s 3.4s both;}
.pt-name{margin:.15em 0 0; font-family:'Pinyon Script','Great Vibes','Segoe Script',cursive; font-weight:400; font-size:clamp(2.9rem,13cqw,6rem); line-height:1.05; color:#fff; animation:pt-up 1.4s 3.7s both;}
.pt-rule{display:flex; align-items:center; justify-content:center; gap:10px; margin:.35em auto .9em; animation:pt-up 1.2s 4.1s both;}
.pt-rule i{display:block; height:1px; width:40px; background:linear-gradient(90deg,transparent,var(--accent));}
.pt-rule i:last-child{background:linear-gradient(90deg,var(--accent),transparent);}
.pt-rule b{display:block; width:5px; height:5px; rotate:45deg; background:var(--accent);}
.pt-msg{font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(.98rem,3.3cqw,1.25rem); line-height:1.6; color:#f4ebe3; max-width:28ch; margin:0 auto; animation:pt-up 1.3s 4.4s both; text-wrap:balance;}
.pt-from{margin-top:1.1em; font-size:clamp(.66rem,2.4cqw,.88rem); letter-spacing:.3em; text-transform:uppercase; color:var(--accent); padding-left:.3em; animation:pt-up 1.3s 4.7s both;}
@keyframes pt-up{from{opacity:0; transform:translateY(14px)}to{opacity:1; transform:none}}

/* --- the envelope --- */
.pt-env{position:absolute; inset:0; z-index:20; pointer-events:none; animation:pt-env-out .9s 3.1s ease-in forwards;}
@keyframes pt-env-out{to{opacity:0; visibility:hidden}}
.pt-flap{position:absolute; background:var(--env); box-shadow:inset 0 0 60px rgba(0,0,0,.25);}
.pt-flap-l{left:0; top:0; bottom:0; width:50%; clip-path:polygon(0 0, 100% 50%, 0 100%); transform-origin:left center; animation:pt-fold-l 1s 1.5s ease-in-out forwards;}
.pt-flap-r{right:0; top:0; bottom:0; width:50%; clip-path:polygon(100% 0, 0 50%, 100% 100%); transform-origin:right center; animation:pt-fold-r 1s 1.5s ease-in-out forwards;}
.pt-flap-b{left:0; right:0; bottom:0; height:55%; clip-path:polygon(0 100%, 50% 0, 100% 100%); transform-origin:bottom center; background:color-mix(in srgb, var(--env) 85%, #000); animation:pt-fold-b 1s 1.2s ease-in-out forwards;}
.pt-flap-t{left:0; right:0; top:0; height:55%; clip-path:polygon(0 0, 100% 0, 50% 100%); transform-origin:top center; background:color-mix(in srgb, var(--env) 80%, #fff); animation:pt-fold-t 1.1s .9s ease-in-out forwards;}
@keyframes pt-fold-t{to{transform:rotateX(180deg); opacity:.0}}
@keyframes pt-fold-b{to{transform:translateY(100%)}}
@keyframes pt-fold-l{to{transform:translateX(-100%)}}
@keyframes pt-fold-r{to{transform:translateX(100%)}}
.pt-seal{position:absolute; left:50%; top:55%; width:clamp(64px,19cqw,92px); height:auto; translate:-50% -50%; filter:drop-shadow(0 6px 14px rgba(0,0,0,.45)); animation:pt-seal-pop .5s .2s both, pt-seal-lift .6s .9s ease-in forwards;}
@keyframes pt-seal-pop{from{opacity:0; scale:.6}to{opacity:1; scale:1}}
@keyframes pt-seal-lift{to{opacity:0; translate:-50% -140%; scale:1.15}}
@media (prefers-reduced-motion: reduce){.pt-card,.pt-photo,.pt-eyebrow,.pt-name,.pt-rule,.pt-msg,.pt-from,.pt-env,.pt-flap,.pt-seal{animation:none !important}
  .pt-card{transform:none; opacity:1} .pt-env{display:none}}
`;
