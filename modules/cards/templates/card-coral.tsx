"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

/**
 * Coral Sunset — warm and friendly. A sun rises into a coral-to-sand sky,
 * soft clouds drift, the horizon is a rounded band. Bold rounded sans,
 * white on warm colour. The cheerful one for birthdays and baby showers.
 */
export function CardCoral({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const coral = data.custom ? t.bg1 : "#ff6f59";
  const peach = data.custom ? t.bg2 : "#ffb088";
  const sun = data.custom ? t.accent : "#ffd166";

  return (
    <div className="cs-stage" style={{ "--coral": coral, "--peach": peach, "--sun": sun } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="cs-sun" />
      <div className="cs-cloud cs-cloud-1" />
      <div className="cs-cloud cs-cloud-2" />
      <div className="cs-cloud cs-cloud-3" />
      <div className="cs-hill cs-hill-back" />
      <div className="cs-hill" />

      <Confetti colors={[sun, "#ffffff", peach]} fireKey={fireKey} effect={data.effect} />

      <div className="cs-content">
        {data.photo && <img src={data.photo} alt="" className="cs-photo" />}
        <div className="cs-eyebrow"><span className="cs-pill" style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="cs-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <p className="cs-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="cs-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;800;900&display=swap');
.cs-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:flex-start; justify-content:center; text-align:center; color:#fff;
  font-family:'Nunito',ui-rounded,'Segoe UI',system-ui,sans-serif;
  background:linear-gradient(180deg, var(--coral) 0%, var(--peach) 48%, #ffe4cf 100%);}
.cs-sun{position:absolute; left:50%; bottom:22%; width:min(58%,230px); aspect-ratio:1; margin-left:calc(min(58%,230px) / -2); border-radius:50%;
  background:radial-gradient(circle at 50% 40%, #fff3b0, var(--sun) 60%, #ffb347 100%); box-shadow:0 0 60px 20px rgba(255,209,102,.45);
  animation:cs-rise 2.2s .2s cubic-bezier(.2,.8,.2,1) both, cs-breathe 7s 2.4s ease-in-out infinite;}
@keyframes cs-rise{from{transform:translateY(60%); opacity:0}to{transform:none; opacity:1}}
@keyframes cs-breathe{0%,100%{box-shadow:0 0 60px 20px rgba(255,209,102,.45)}50%{box-shadow:0 0 80px 30px rgba(255,209,102,.6)}}
.cs-cloud{position:absolute; height:clamp(26px,8cqw,42px); width:clamp(90px,28cqw,150px); border-radius:999px; background:rgba(255,255,255,.55); filter:blur(.5px); animation:cs-drift linear infinite;}
.cs-cloud::before,.cs-cloud::after{content:""; position:absolute; bottom:35%; border-radius:50%; background:inherit;}
.cs-cloud::before{left:18%; width:45%; aspect-ratio:1;}
.cs-cloud::after{left:48%; width:38%; aspect-ratio:1;}
.cs-cloud-1{top:4%; left:-40%; animation-duration:48s;}
.cs-cloud-2{top:9%; left:-40%; animation-duration:64s; animation-delay:-30s; opacity:.8; scale:.6;}
.cs-cloud-3{top:54%; left:-40%; animation-duration:56s; animation-delay:-12s; opacity:.55; scale:.8;}
@keyframes cs-drift{to{transform:translateX(220cqw)}}
.cs-hill{position:absolute; left:-20%; right:-20%; bottom:-30%; height:52%; border-radius:50% 50% 0 0 / 100% 100% 0 0; background:linear-gradient(180deg, color-mix(in srgb, var(--coral) 70%, #7a2d2d), color-mix(in srgb, var(--coral) 45%, #4a1b1b)); animation:cs-up 1.4s .4s both;}
.cs-hill-back{bottom:-24%; left:-30%; right:10%; height:48%; background:linear-gradient(180deg, color-mix(in srgb, var(--peach) 70%, #9a4a3a), color-mix(in srgb, var(--coral) 60%, #6a2b2b)); opacity:.75; animation-delay:.25s;}
@keyframes cs-up{from{opacity:0; transform:translateY(30px)}to{opacity:1; transform:none}}
.cs-content{position:relative; z-index:10; margin-top:clamp(84px,22cqh,150px); padding:0 36px; max-width:86%; overflow-wrap:break-word; text-shadow:0 2px 14px rgba(120,40,20,.25);}
.cs-photo{display:block; margin:0 auto .9em; width:clamp(80px,22cqw,112px); height:clamp(80px,22cqw,112px); border-radius:50%; object-fit:cover; border:4px solid #fff;
  box-shadow:0 12px 28px rgba(120,40,20,.25); animation:cs-up 1s .6s both;}
.cs-eyebrow{animation:cs-up 1s .8s both;}
.cs-pill{display:inline-block; padding:.45em 1.05em; border-radius:999px; background:rgba(255,255,255,.22); border:1px solid rgba(255,255,255,.5); backdrop-filter:blur(6px);
  font-size:clamp(.6rem,2.2cqw,.76rem); letter-spacing:.22em; text-transform:uppercase; font-weight:800; text-shadow:none;}
.cs-name{margin:.5em 0 .2em; font-weight:900; letter-spacing:-.02em; font-size:clamp(2.1rem,9.4cqw,4.2rem); line-height:1.02; animation:cs-up 1.1s 1s both;}
.cs-msg{font-size:clamp(.92rem,3.1cqw,1.14rem); font-weight:600; line-height:1.65; max-width:28ch; margin:0 auto; animation:cs-up 1.1s 1.2s both; text-wrap:balance;}
.cs-from{margin-top:1.1em; font-size:clamp(.82rem,2.8cqw,1rem); font-weight:800; letter-spacing:.08em; animation:cs-up 1.1s 1.4s both;}
@media (prefers-reduced-motion: reduce){.cs-sun,.cs-cloud,.cs-hill,.cs-photo,.cs-eyebrow,.cs-name,.cs-msg,.cs-from{animation:none !important} .cs-cloud{left:20%}}
`;
