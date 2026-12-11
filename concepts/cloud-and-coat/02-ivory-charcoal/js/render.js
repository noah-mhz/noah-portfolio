import {IMG,FOCUS,PILLARS,KITTENS,STANDARDS,FAQ} from './content.js';

const $=s=>document.querySelector(s);
export const ARROW=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8H14M14 8L9 3M14 8L9 13"/></svg>`;
const fp=k=>FOCUS[k]?` style="object-position:${FOCUS[k]}"`:"";
const kitValue=k=>`${k.n} — ${k.breed}`;

export function renderAll(){
/* boarding lookbook index */
const p=$("#pillars");
if(p)p.innerHTML=PILLARS.map((x,i)=>`<button type="button" class="pillar" aria-pressed="${i==0}" data-img="${IMG[x.i]}" data-focus="${FOCUS[x.i]||""}" data-cap="${x.cap}"><span class="row"><h3>${x.t}</h3><span class="num">${String(i+1).padStart(2,"0")}</span></span><p>${x.d}</p></button>`).join("");

/* kitten profiles */
const k=$("#kitList");
if(k)k.innerHTML=KITTENS.map(x=>`<article class="kit" data-reveal><figure class="ph" data-n="${x.n}"><img src="${IMG[x.i]}" alt="${x.alt}" loading="lazy"${fp(x.i)}></figure><div class="meta"><span>${x.label}</span><span>${x.age}</span></div><div class="name"><h3>${x.n}</h3><span>${x.breed}</span></div><p>${x.d}</p><button type="button" class="link" data-enq="kitten" data-kitten="${kitValue(x)}"><span>${x.cta||"Arrange an introduction"}</span>${ARROW}</button></article>`).join("");

const sel=$("#kitSel");
if(sel)sel.innerHTML=`<option>General kitten placement enquiry</option>`+KITTENS.map(x=>`<option value="${kitValue(x)}">${kitValue(x)}</option>`).join("");

/* standards ledger */
const s=$("#standards");
if(s)s.innerHTML=STANDARDS.map(x=>`<div class="std${x.wide?" wide":""}"><span class="kicker">${x.k}</span><h3>${x.t}</h3><p>${x.d}</p></div>`).join("");

/* faq */
const f=$("#faq");
if(f)f.innerHTML=FAQ.map((x,i)=>`<div class="qa"${i==0?" data-open":""}><button type="button" aria-expanded="${i==0}" aria-controls="qa${i}"><span>${x.q}</span><i class="plus" aria-hidden="true"></i></button><div class="ans" id="qa${i}" role="region"><div><p>${x.a}</p></div></div></div>`).join("");

/* inline arrows on static links */
document.querySelectorAll(".link:not(:has(svg))").forEach(a=>a.insertAdjacentHTML("beforeend",ARROW));

/* broken image → tinted frame instead of a broken icon */
document.querySelectorAll("img").forEach(i=>i.addEventListener("error",()=>i.classList.add("missing"),{once:true}));
}
