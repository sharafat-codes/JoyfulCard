"use client";

import * as React from "react";

import { resolveTheme, OCCASIONS, elemStyle, type CardData } from "@/modules/cards/types";
import { Confetti } from "@/modules/cards/components/confetti";
import { eyebrowFor } from "@/modules/cards/i18n";

// Marigold strings hanging from the top edge, like the doorway at a Barat.
// Lengths are fixed so the server and client render the same garlands.
const STRANDS = Array.from({ length: 9 }, (_, i) => ({
  left: 4 + i * 11.5,
  buds: 5 + ((i * 7) % 4),
  delay: `${(i % 4) * 0.35}s`,
}));
const MARIGOLD = ["#f59e0b", "#ea580c", "#fbbf24", "#f97316"];

function Paisley({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 160" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M60 150 C10 120 10 50 55 15 C95 -10 115 40 95 75 C80 100 60 110 60 150 Z" />
        <path d="M60 135 C25 112 25 58 58 30 C86 10 102 46 88 72 C76 92 62 102 60 135 Z" opacity=".65" />
        <path d="M62 118 C42 102 42 66 62 46" opacity=".5" />
        <circle cx="70" cy="60" r="4" />
        <circle cx="60" cy="84" r="3" />
        <circle cx="66" cy="104" r="2.5" />
      </g>
    </svg>
  );
}

/**
 * Shaadi — crimson and gold with marigold garlands and paisley. The Barat and
 * Walima look: rich, warm and unmistakably South Asian. The names shimmer in
 * gold foil; the garlands sway.
 */
export function CardShaadi({ data, fireKey = 0 }: { data: CardData; fireKey?: number }) {
  const t = resolveTheme(data);
  const occ = OCCASIONS[data.occasion];
  const gold = data.custom ? t.accent : "#f1c75b";
  const red = data.custom ? t.bg1 : "#7a0f1f";

  return (
    <div className="sh-stage" style={{ "--gold": gold, "--red": red } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="sh-damask" />
      <Paisley className="sh-paisley sh-paisley-l" />
      <Paisley className="sh-paisley sh-paisley-r" />

      <div className="sh-garlands" aria-hidden="true">
        {STRANDS.map((s, i) => (
          <div key={i} className="sh-strand" style={{ left: `${s.left}%`, animationDelay: s.delay }}>
            {Array.from({ length: s.buds }, (_, j) => (
              <span key={j} className="sh-bud" style={{ background: MARIGOLD[(i + j) % 4] }} />
            ))}
            <span className="sh-leaf" />
          </div>
        ))}
      </div>

      <div className="sh-frame" />
      <Confetti colors={[gold, "#f59e0b", "#fde68a"]} fireKey={fireKey} effect={data.effect} />

      <div className="sh-content">
        {data.photo && <img src={data.photo} alt="" className="sh-photo" />}
        <div className="sh-eyebrow"><span style={elemStyle(data, "eyebrow")}>{eyebrowFor(data, occ.eyebrow)}</span></div>
        <h1 className="sh-name"><span style={elemStyle(data, "name")}>{data.to}</span></h1>
        <div className="sh-rule">❧</div>
        <p className="sh-msg"><span style={elemStyle(data, "message")}>{data.message}</span></p>
        {data.from.trim() && <div className="sh-from"><span style={elemStyle(data, "from")}>{data.from}</span></div>}
      </div>
    </div>
  );
}

const CSS = `
.sh-stage{position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#fff4d6;
  background:radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--red) 70%, #c2410c) 0%, var(--red) 55%, #3b0710 100%);}
.sh-damask{position:absolute; inset:0; opacity:.12;
  background-image:radial-gradient(circle at 50% 50%, var(--gold) 0 1.5px, transparent 2px), radial-gradient(circle at 0 0, var(--gold) 0 1px, transparent 1.5px);
  background-size:28px 28px, 28px 28px;}
.sh-paisley{position:absolute; width:clamp(110px,34cqw,220px); height:auto; color:var(--gold); opacity:.28; z-index:1;}
.sh-paisley-l{left:-6%; bottom:-4%; transform:rotate(-12deg);}
.sh-paisley-r{right:-6%; top:6%; transform:rotate(168deg);}
.sh-garlands{position:absolute; inset:0 0 auto 0; height:40%; z-index:3; pointer-events:none;}
.sh-strand{position:absolute; top:-4px; display:flex; flex-direction:column; align-items:center; gap:2px; transform-origin:top center; animation:sh-sway 4.2s ease-in-out infinite;}
.sh-bud{display:block; width:clamp(9px,2.6cqw,14px); height:clamp(9px,2.6cqw,14px); border-radius:50%; box-shadow:inset -2px -2px 0 rgba(0,0,0,.18), 0 0 6px rgba(245,158,11,.5);}
.sh-leaf{display:block; width:7px; height:14px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; background:#16a34a; opacity:.9;}
@keyframes sh-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.sh-frame{position:absolute; inset:22px; border:1.5px solid color-mix(in srgb, var(--gold) 70%, transparent); z-index:2; pointer-events:none;
  box-shadow:inset 0 0 0 6px transparent, inset 0 0 0 7px color-mix(in srgb, var(--gold) 28%, transparent);}
.sh-content{position:relative; z-index:10; padding:72px 40px 48px; max-width:84%; overflow-wrap:break-word;}
.sh-photo{display:block; margin:0 auto .9em; width:clamp(84px,21cqw,118px); height:clamp(84px,21cqw,118px); border-radius:50%; object-fit:cover;
  border:2px solid var(--gold); box-shadow:0 0 0 5px color-mix(in srgb, var(--gold) 18%, transparent), 0 12px 36px rgba(0,0,0,.45); animation:sh-in 1s .1s both;}
.sh-eyebrow{font-size:clamp(.8rem,2.7cqw,1.05rem); letter-spacing:.24em; text-transform:uppercase; color:var(--gold); font-weight:600; animation:sh-in .9s .2s both;}
.sh-name{margin:.24em 0 .05em; font-family:Georgia,'Times New Roman',serif; font-weight:700; font-size:clamp(2.2rem,9.2cqw,4.4rem); line-height:1.1;
  background:linear-gradient(100deg,#b4862a,#fff1c6 45%,var(--gold) 55%,#b4862a); background-size:220% auto;
  -webkit-background-clip:text; background-clip:text; color:transparent; animation:sh-rise .9s .35s both, sh-foil 6s linear 1s infinite;}
@keyframes sh-foil{to{background-position:220% center}}
.sh-rule{color:var(--gold); font-size:clamp(1.2rem,4cqw,1.7rem); line-height:1; margin:.3em 0 .7em; animation:sh-in 1s .55s both;}
.sh-msg{font-size:clamp(.95rem,3.1cqw,1.22rem); line-height:1.76; opacity:.95; max-width:33ch; margin:0 auto; animation:sh-in 1s .7s both; text-wrap:balance;}
.sh-from{margin-top:1.3em; font-family:Georgia,serif; font-style:italic; font-size:clamp(.95rem,3.2cqw,1.25rem); color:var(--gold); animation:sh-in 1s .85s both;}
@keyframes sh-in{from{opacity:0; transform:translateY(14px)}to{opacity:1; transform:none}}
@keyframes sh-rise{from{opacity:0; transform:translateY(22px) scale(.97)}to{opacity:1; transform:none}}
@media (prefers-reduced-motion: reduce){.sh-strand,.sh-photo,.sh-eyebrow,.sh-name,.sh-rule,.sh-msg,.sh-from{animation:none !important}
  .sh-name{color:var(--gold); -webkit-text-fill-color:var(--gold)}}
`;
