"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, cardPhoto, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";
import { cormorant, greatVibes, pinyon } from "@/modules/cards/template-fonts";

/**
 * Arch Portrait — ivory stationery. The arch outline draws itself, the photo
 * rises into the arch, then the names appear in thin spaced capitals with a
 * gold script ampersand and the date. Without a photo the arch holds a soft
 * dusk wash so the layout still reads.
 */
export function CardArchPortrait({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const gold = data.custom ? t.accent : "#b89968";
  const photo = cardPhoto(data);
  // Two names get the gold script ampersand between them.
  const parts = data.to.split(/\s*(&|and|اور|و)\s*/i);
  const twoNames = parts.length === 3 && parts[0].trim() && parts[2].trim();

  return (
    <div className="ap-stage" style={{ "--gold": gold } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="ap-paper" />
      <Confetti colors={[gold, "#e9dcc8", "#ffffff"]} fireKey={fireKey} effect={data.effect} />

      <div className="ap-content">
        <div className="ap-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <div className="ap-arch-wrap">
          <svg className="ap-outline" viewBox="0 0 120 160" preserveAspectRatio="none" aria-hidden="true">
            <path className="ap-outline-path" vectorEffect="non-scaling-stroke" d="M4 156 V60 C4 29 29 4 60 4 C91 4 116 29 116 60 V156 Z" />
          </svg>
          <div className="ap-arch">
            {photo ? <img src={photo} alt="" className="ap-photo" /> : <div className="ap-fallback" />}
          </div>
        </div>
        <h2 className="ap-name">
          <span style={elemStyle(data, "name")}>
            {twoNames ? (
              <>
                <span className="ap-n">{parts[0].trim()}</span>
                <span className="ap-amp">&amp;</span>
                <span className="ap-n">{parts[2].trim()}</span>
              </>
            ) : (
              <span className="ap-n">{data.to}</span>
            )}
          </span>
        </h2>
        <div className="ap-rule"><i />{data.event?.date && <span>{fmt(data.event.date)}</span>}<i /></div>
        <p className="ap-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="ap-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

// 2027-06-18 → 18 · 06 · 2027, the way printed invitations set a date.
function fmt(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d} · ${m} · ${y}` : "";
}

const CSS = `
.ap-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#2f2a25;
  background:radial-gradient(ellipse at 50% 30%, #fffdf9 0%, #f6f1e8 70%, #ece4d6 100%);}
.ap-paper{position:absolute; inset:0; opacity:.5; pointer-events:none; background-image:radial-gradient(rgba(120,100,70,.12) .7px, transparent .7px); background-size:5px 5px;}
.ap-content{position:relative; z-index:10; width:min(84%,320px); padding:36px 0; overflow-wrap:break-word;}
.ap-eyebrow{font-size:clamp(.56rem,2cqw,.7rem); letter-spacing:.4em; text-transform:uppercase; color:#7d7366; padding-left:.4em; animation:ap-up 1s .2s both;}
.ap-arch-wrap{position:relative; width:min(62%,200px); margin:1.2em auto 1.1em;}
.ap-outline{position:absolute; inset:-10px; width:calc(100% + 20px); height:calc(100% + 20px); pointer-events:none; overflow:visible;}
.ap-outline-path{fill:none; stroke:var(--gold); stroke-width:1.2; stroke-dasharray:600; stroke-dashoffset:600; animation:ap-draw 1.6s .4s ease-out forwards;}
@keyframes ap-draw{to{stroke-dashoffset:0}}
.ap-arch{aspect-ratio:3/4; overflow:hidden; border-radius:999px 999px 14px 14px; box-shadow:0 22px 44px rgba(60,40,20,.18);
  clip-path:inset(100% 0 0 0 round 999px 999px 14px 14px); animation:ap-reveal 1.3s 1.7s cubic-bezier(.2,.8,.2,1) forwards;}
@keyframes ap-reveal{to{clip-path:inset(0 0 0 0 round 999px 999px 14px 14px)}}
.ap-photo{width:100%; height:100%; object-fit:cover; object-position:center 25%; transform:scale(1.15); animation:ap-settle 1.6s 1.7s cubic-bezier(.2,.8,.2,1) forwards, ap-kb 26s 3.4s ease-in-out infinite alternate;}
@keyframes ap-settle{to{transform:scale(1)}}
@keyframes ap-kb{from{transform:scale(1)}to{transform:scale(1.08)}}
.ap-fallback{width:100%; height:100%; background:linear-gradient(180deg,#e8cdbb 0%,#c9a08f 55%,#8e6a62 100%);}
.ap-name{margin:0; font-family:${cormorant.style.fontFamily},Georgia,serif; font-weight:400; text-transform:uppercase; letter-spacing:.3em; font-size:clamp(1.25rem,5.6cqw,2.4rem); line-height:1.25; padding-left:.3em; animation:ap-up 1.2s 2.8s both;}
.ap-n{display:block;}
.ap-amp{display:block; font-family:${pinyon.style.fontFamily},${greatVibes.style.fontFamily},cursive; text-transform:none; letter-spacing:0; font-size:1.5em; line-height:1; color:var(--gold); margin:.05em 0;}
.ap-rule{display:flex; align-items:center; justify-content:center; gap:10px; margin:.9em auto .95em; font-size:clamp(.6rem,2.1cqw,.74rem); letter-spacing:.3em; color:#7d7366; animation:ap-up 1.2s 3.1s both;}
.ap-rule i{display:block; height:1px; width:34px; background:#bfb4a2;}
.ap-msg{font-family:${cormorant.style.fontFamily},Georgia,serif; font-size:clamp(.92rem,3.1cqw,1.15rem); line-height:1.6; color:#5b534a; max-width:28ch; margin:0 auto; animation:ap-up 1.2s 3.35s both; text-wrap:balance;}
.ap-from{margin-top:1.1em; font-size:clamp(.58rem,2.1cqw,.74rem); letter-spacing:.32em; text-transform:uppercase; color:#7d7366; padding-left:.32em; animation:ap-up 1.2s 3.6s both;}
@keyframes ap-up{from{opacity:0; transform:translateY(10px)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.ap-outline-path,.ap-arch,.ap-photo,.ap-eyebrow,.ap-name,.ap-rule,.ap-msg,.ap-from{animation:none !important}
  .ap-outline-path{stroke-dashoffset:0} .ap-arch{clip-path:none} .ap-photo{transform:none}}
`;
