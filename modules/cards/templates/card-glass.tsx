"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

/**
 * Frosted Glass — a mesh of peach, lilac and sky orbs drifting behind a
 * frosted panel. Tight modern sans, a highlight sweeping across the glass
 * every few seconds. The one design in the set with no ornament at all,
 * for hosts who want it to look like an app, not a card shop.
 */
export function CardGlass({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const c1 = data.custom ? t.bg1 : "#ff9f86";
  const c2 = data.custom ? t.bg2 : "#b39bff";
  const c3 = data.custom ? t.accent : "#7cc6ff";

  return (
    <div className="gl-stage" style={{ "--c1": c1, "--c2": c2, "--c3": c3 } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="gl-orb gl-orb-1" />
      <div className="gl-orb gl-orb-2" />
      <div className="gl-orb gl-orb-3" />
      <div className="gl-orb gl-orb-4" />
      <div className="gl-orb gl-orb-5" />

      <Confetti colors={[c1, c2, c3]} fireKey={fireKey} effect={data.effect} />

      <div className="gl-panel">
        <div className="gl-shine" aria-hidden="true" />
        {data.photo && <img src={data.photo} alt="" className="gl-photo" />}
        <div className="gl-eyebrow"><span className="gl-pill" style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="gl-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <p className="gl-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="gl-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;800&display=swap');
.gl-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#241f36; background:#ece7f7;
  font-family:'Plus Jakarta Sans',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;}
.gl-orb{position:absolute; aspect-ratio:1; border-radius:50%; filter:blur(28px); opacity:.95; animation:gl-float ease-in-out infinite alternate;}
.gl-orb-1{width:78%; background:var(--c1); left:-26%; top:-14%; animation-duration:18s;}
.gl-orb-2{width:70%; background:var(--c2); right:-26%; top:26%; animation-duration:23s; animation-delay:-8s;}
.gl-orb-3{width:74%; background:var(--c3); left:-20%; bottom:-22%; animation-duration:20s; animation-delay:-13s;}
.gl-orb-4{width:46%; background:#b9f0dc; left:28%; top:40%; opacity:.8; animation-duration:15s; animation-delay:-4s;}
.gl-orb-5{width:34%; background:#fff3b0; right:4%; bottom:4%; opacity:.85; animation-duration:17s; animation-delay:-10s;}
@keyframes gl-float{from{transform:translate(0,0) scale(1)}to{transform:translate(9%,7%) scale(1.14)}}
.gl-panel{position:relative; z-index:10; width:min(84%,340px); padding:clamp(30px,9cqw,46px) clamp(20px,6cqw,32px); border-radius:28px; overflow:hidden; overflow-wrap:break-word;
  background:rgba(255,255,255,.52); border:1px solid rgba(255,255,255,.9);
  box-shadow:0 26px 60px rgba(70,50,120,.16), inset 0 1px 0 rgba(255,255,255,.95);
  -webkit-backdrop-filter:blur(22px) saturate(1.5); backdrop-filter:blur(22px) saturate(1.5);
  animation:gl-in 1.1s .15s cubic-bezier(.2,.8,.2,1) both;}
.gl-shine{position:absolute; inset:0; pointer-events:none; background:linear-gradient(115deg, transparent 38%, rgba(255,255,255,.65) 50%, transparent 62%);
  transform:translateX(-130%); animation:gl-shine 7s 1.8s ease-in-out infinite;}
@keyframes gl-shine{0%{transform:translateX(-130%)}35%{transform:translateX(130%)}100%{transform:translateX(130%)}}
.gl-photo{display:block; margin:0 auto 1em; width:clamp(80px,22cqw,112px); height:clamp(80px,22cqw,112px); border-radius:30%; object-fit:cover; border:3px solid #fff;
  box-shadow:0 12px 28px rgba(70,50,120,.18); animation:gl-up .9s .5s both;}
.gl-eyebrow{animation:gl-up .9s .6s both;}
.gl-pill{display:inline-block; padding:.45em 1.05em; border-radius:999px; background:rgba(255,255,255,.75); border:1px solid rgba(255,255,255,.95);
  font-size:clamp(.6rem,2.2cqw,.76rem); letter-spacing:.22em; text-transform:uppercase; font-weight:700; color:#5b4b8a;}
.gl-name{margin:.55em 0 .25em; font-weight:800; letter-spacing:-.03em; font-size:clamp(2rem,9.2cqw,4rem); line-height:1.05;
  background:linear-gradient(120deg,#241f36,#5b4b8a 55%,#241f36); -webkit-background-clip:text; background-clip:text; color:transparent; animation:gl-up 1s .8s both;}
.gl-msg{font-size:clamp(.9rem,3cqw,1.1rem); font-weight:500; line-height:1.7; color:#4b4664; max-width:30ch; margin:0 auto; animation:gl-up 1s 1s both; text-wrap:balance;}
.gl-from{margin-top:1.3em; font-size:clamp(.78rem,2.6cqw,.95rem); font-weight:600; color:#7a6aad; animation:gl-up 1s 1.2s both;}
@keyframes gl-in{from{opacity:0; transform:translateY(26px) scale(.96)}to{opacity:1; transform:none}}
@keyframes gl-up{from{opacity:0; transform:translateY(10px)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.gl-orb,.gl-panel,.gl-shine,.gl-photo,.gl-eyebrow,.gl-name,.gl-msg,.gl-from{animation:none !important}
  .gl-shine{display:none} .gl-name{color:#241f36; -webkit-text-fill-color:#241f36}}
`;
