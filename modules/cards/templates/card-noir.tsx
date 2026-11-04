"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

/**
 * Noir — black, white and nothing else. Sharp corners, a hairline frame,
 * the names set huge in a condensed face and revealed with a wipe, the
 * heading running as a ticker along the top and bottom. The poster look, for
 * people who find everything else too pretty.
 */
export function CardNoir({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const ink = data.custom ? t.bg1 : "#0b0b0b";
  const paper = data.custom ? t.accent : "#f4f1ea";
  const eyebrow = eyebrowFor(data, occ.eyebrow);
  const ticker = Array.from({ length: 8 }, () => eyebrow).join("   ·   ");

  return (
    <div className="nr-stage" style={{ "--ink": ink, "--paper": paper } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="nr-frame" />
      <div className="nr-ticker nr-ticker-top" aria-hidden="true"><span>{ticker}   ·   </span><span>{ticker}   ·   </span></div>
      <div className="nr-ticker nr-ticker-bottom" aria-hidden="true"><span>{ticker}   ·   </span><span>{ticker}   ·   </span></div>

      <Confetti colors={[paper, "#9a9a9a", "#ffffff"]} fireKey={fireKey} effect={data.effect} />

      <div className="nr-content">
        {data.photo && <img src={data.photo} alt="" className="nr-photo" />}
        <div className="nr-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrow}</span></div>
        <h1 className="nr-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <div className="nr-rule" />
        <p className="nr-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="nr-from"><span style={elemStyle(data, "from")}>— {data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500&display=swap');
.nr-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:var(--paper); background:var(--ink);
  font-family:'Inter',ui-sans-serif,system-ui,sans-serif;}
.nr-frame{position:absolute; inset:34px 16px; border:1px solid color-mix(in srgb, var(--paper) 55%, transparent); pointer-events:none; animation:nr-fade 1s .3s both;}
.nr-ticker{position:absolute; left:0; right:0; display:flex; white-space:nowrap; overflow:hidden; font-size:clamp(.56rem,2cqw,.72rem); letter-spacing:.3em; text-transform:uppercase; opacity:.7;}
.nr-ticker span{display:inline-block; padding-right:2em; animation:nr-scroll 40s linear infinite;}
.nr-ticker-top{top:10px;} .nr-ticker-bottom{bottom:10px;} .nr-ticker-bottom span{animation-direction:reverse;}
@keyframes nr-scroll{to{transform:translateX(-100%)}}
.nr-content{position:relative; z-index:10; padding:60px 34px; max-width:88%; overflow-wrap:break-word;}
.nr-photo{display:block; margin:0 auto 1em; width:clamp(84px,22cqw,116px); height:clamp(84px,22cqw,116px); object-fit:cover; filter:grayscale(1) contrast(1.1);
  border:1px solid var(--paper); padding:4px; animation:nr-fade 1s .5s both;}
.nr-eyebrow{font-size:clamp(.62rem,2.2cqw,.8rem); letter-spacing:.4em; text-transform:uppercase; font-weight:500; padding-left:.4em; animation:nr-fade 1s .7s both;}
.nr-name{margin:.2em 0 .1em; font-family:'Bebas Neue','Oswald','Arial Narrow',Impact,sans-serif; font-weight:400; font-size:clamp(3rem,15cqw,6.6rem); line-height:.92; letter-spacing:.02em; text-transform:uppercase;
  clip-path:inset(0 100% 0 0); animation:nr-wipe 1.1s .9s cubic-bezier(.2,.8,.2,1) forwards;}
@keyframes nr-wipe{to{clip-path:inset(0 0 0 0)}}
.nr-rule{width:48px; height:2px; background:var(--paper); margin:.9em auto; animation:nr-grow .8s 1.8s both;}
@keyframes nr-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.nr-msg{font-size:clamp(.9rem,3cqw,1.1rem); line-height:1.7; opacity:.85; max-width:30ch; margin:0 auto; animation:nr-fade 1.1s 2s both; text-wrap:balance;}
.nr-from{margin-top:1.3em; font-size:clamp(.72rem,2.5cqw,.92rem); letter-spacing:.25em; text-transform:uppercase; opacity:.8; animation:nr-fade 1.1s 2.2s both;}
@keyframes nr-fade{from{opacity:0; transform:translateY(8px)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.nr-frame,.nr-ticker span,.nr-photo,.nr-eyebrow,.nr-name,.nr-rule,.nr-msg,.nr-from{animation:none !important} .nr-name{clip-path:none}}
`;
