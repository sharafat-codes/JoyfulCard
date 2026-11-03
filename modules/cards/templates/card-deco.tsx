"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

const RAYS = Array.from({ length: 13 }, (_, i) => -90 + i * 15);

// Gold rays fanning out of a half-circle — the Gatsby motif. Coordinates are
// rounded so server and client print identical markup.
function Sunburst({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 150" aria-hidden="true">
      <g stroke="var(--gold)" strokeWidth="1.2" fill="none" strokeLinecap="round">
        {RAYS.map((a) => {
          const r = (a * Math.PI) / 180;
          const sx = +(150 + Math.sin(r) * 24).toFixed(2);
          const sy = +(150 - Math.cos(r) * 24).toFixed(2);
          const ex = +(150 + Math.sin(r) * 150).toFixed(2);
          const ey = +(150 - Math.cos(r) * 150).toFixed(2);
          return <line key={a} x1={sx} y1={sy} x2={ex} y2={ey} opacity={a === 0 ? 1 : 0.5} />;
        })}
        <path d="M126 150 A24 24 0 0 1 174 150" />
        <path d="M114 150 A36 36 0 0 1 186 150" opacity=".55" />
      </g>
    </svg>
  );
}

function Chevrons({ id }: { id: string }) {
  return (
    <svg className="dc-chevron" aria-hidden="true">
      <defs>
        <pattern id={id} width="40" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 18 L20 6 L40 18" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Art Deco — midnight velvet, gold geometry. A stepped double frame draws
 * itself in, sunbursts fan from the top and bottom edges, and the names are
 * set in roman capitals with a slow gold-foil shimmer. The look of a 1920s
 * ballroom invitation, which is what milestone weddings and birthdays ask for.
 */
export function CardDeco({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const navy = data.custom ? t.bg1 : "#0d1b3a";
  const gold = data.custom ? t.accent : "#d4b56a";
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="dc-stage" style={{ "--navy": navy, "--gold": gold } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="dc-sheen" />
      <Chevrons id={`dc${id}`} />
      <Sunburst className="dc-burst dc-burst-top" />
      <Sunburst className="dc-burst dc-burst-bottom" />

      <svg className="dc-frame" viewBox="0 0 300 460" preserveAspectRatio="none" aria-hidden="true">
        <path className="dc-line" vectorEffect="non-scaling-stroke" d="M28 46 H116 L126 36 H174 L184 46 H272 V414 H184 L174 424 H126 L116 414 H28 Z" />
        <path className="dc-line dc-line2" vectorEffect="non-scaling-stroke" d="M36 54 H264 V406 H36 Z" />
        <g className="dc-corner" fill="var(--gold)">
          <rect x="25" y="43" width="6" height="6" />
          <rect x="269" y="43" width="6" height="6" />
          <rect x="25" y="411" width="6" height="6" />
          <rect x="269" y="411" width="6" height="6" />
        </g>
      </svg>

      <Confetti colors={[gold, "#f3e9d2", "#8a6b2f"]} fireKey={fireKey} effect={data.effect} />

      <div className="dc-content">
        {data.photo && <img src={data.photo} alt="" className="dc-photo" />}
        <div className="dc-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="dc-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <div className="dc-divider"><i /><b /><i /></div>
        <p className="dc-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="dc-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
.dc-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#f3e9d2;
  background:radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--navy) 60%, #3a5390) 0%, var(--navy) 42%, #04070f 100%);}
.dc-sheen{position:absolute; inset:-40%; background:linear-gradient(115deg, transparent 42%, rgba(255,255,255,.055) 50%, transparent 58%); animation:dc-sheen 11s ease-in-out infinite alternate;}
@keyframes dc-sheen{from{transform:translateX(-22%)}to{transform:translateX(22%)}}
.dc-chevron{position:absolute; inset:0; width:100%; height:100%; color:var(--gold); opacity:.07;}
.dc-burst{position:absolute; left:50%; width:clamp(200px,78cqw,380px); height:auto; margin-left:calc(clamp(200px,78cqw,380px) / -2); animation:dc-fade 1.6s .2s both;}
.dc-burst-top{top:-1%; transform:rotate(180deg);}
.dc-burst-bottom{bottom:-1%;}
.dc-frame{position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:3;}
.dc-line{fill:none; stroke:var(--gold); stroke-width:1.4; stroke-dasharray:1700; stroke-dashoffset:1700; animation:dc-draw 2.4s .3s ease-out forwards;}
.dc-line2{stroke-width:.7; animation-delay:.8s; opacity:.7;}
.dc-corner{animation:dc-fade 1s 2.2s both;}
@keyframes dc-draw{to{stroke-dashoffset:0}}
.dc-content{position:relative; z-index:10; padding:64px 40px; max-width:80%; overflow-wrap:break-word;}
.dc-photo{display:block; margin:0 auto 1.1em; width:clamp(84px,21cqw,116px); height:clamp(84px,21cqw,116px); border-radius:50%; object-fit:cover;
  border:1.5px solid var(--gold); box-shadow:0 0 0 7px rgba(212,181,106,.12), 0 14px 34px rgba(0,0,0,.45); animation:dc-up 1s .8s both;}
.dc-eyebrow{font-family:'Cinzel',Georgia,serif; font-size:clamp(.64rem,2.3cqw,.86rem); letter-spacing:.42em; text-transform:uppercase; color:var(--gold); padding-left:.42em; animation:dc-up 1s 1s both;}
.dc-name{margin:.35em 0 .15em; font-family:'Cinzel','Trajan Pro',Georgia,serif; font-weight:600; font-size:clamp(1.85rem,8cqw,3.7rem); line-height:1.15; letter-spacing:.04em;
  background:linear-gradient(100deg,#8f7236,#f4e2a6 46%,var(--gold) 56%,#8f7236); background-size:220% auto;
  -webkit-background-clip:text; background-clip:text; color:transparent; animation:dc-up 1s 1.2s both, dc-foil 7s linear 2.2s infinite;}
@keyframes dc-foil{to{background-position:220% center}}
.dc-divider{display:flex; align-items:center; justify-content:center; gap:10px; margin:.6em auto 1em; animation:dc-up 1s 1.4s both;}
.dc-divider i{display:block; height:1px; width:46px; background:linear-gradient(90deg,transparent,var(--gold));}
.dc-divider i:last-child{background:linear-gradient(90deg,var(--gold),transparent);}
.dc-divider b{display:block; width:7px; height:7px; rotate:45deg; border:1px solid var(--gold);}
.dc-msg{font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(1rem,3.4cqw,1.32rem); line-height:1.65; color:#e8dfc8; max-width:30ch; margin:0 auto; animation:dc-up 1s 1.6s both; text-wrap:balance;}
.dc-from{margin-top:1.3em; font-family:'Cinzel',Georgia,serif; font-size:clamp(.68rem,2.4cqw,.9rem); letter-spacing:.3em; text-transform:uppercase; color:var(--gold); padding-left:.3em; animation:dc-up 1s 1.8s both;}
@keyframes dc-up{from{opacity:0; transform:translateY(14px)}to{opacity:1; transform:none}}
@keyframes dc-fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.dc-sheen,.dc-burst,.dc-line,.dc-corner,.dc-photo,.dc-eyebrow,.dc-name,.dc-divider,.dc-msg,.dc-from{animation:none !important}
  .dc-line{stroke-dashoffset:0} .dc-name{color:var(--gold); -webkit-text-fill-color:var(--gold)}}
`;
