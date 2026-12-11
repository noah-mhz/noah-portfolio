/* Cloud & Slate extras: draggable hero prints, split headlines, scroll-read essay,
   availability stickers on kitten prints and a print trail in the closing section.
   Everything here is optional polish: without GSAP or with reduced motion the page stays complete. */
import {RM} from './motion.js';
import {IMG} from './content.js';

const FINE=matchMedia("(pointer:fine)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

export function initCat(){
stickers();
const g=window.gsap;if(!g)return;
const plugins=[window.ScrollTrigger,window.SplitText,window.Draggable,window.InertiaPlugin].filter(Boolean);
g.registerPlugin(...plugins);
prints(g);
if(RM)return;
headlines(g);
essay(g);
if(FINE)trail(g);
}

/* kitten prints carry an "Available" sticker that peels back on hover (CSS) */
function stickers(){
$$(".kit .ph").forEach(ph=>ph.insertAdjacentHTML("beforeend",
 `<span class="sticker" aria-hidden="true"><span class="face"><i></i>Available</span><span class="back"></span></span>`));
}

/* hero collage: prints settle in, drift on scroll, and can be picked up and tossed */
function prints(g){
const slots=$$(".collage .slot");if(!slots.length)return;
if(!RM){
 g.from(slots,{opacity:0,scale:.94,duration:1.3,stagger:.16,ease:"power3.out",delay:.3});
 if(window.ScrollTrigger)slots.forEach((s,i)=>g.to(s,{y:[-24,-70,-44][i],ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}}));
}
if(!FINE||!window.Draggable)return;
let z=10;
const cssVar=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
Draggable.create(".collage .print",{
 type:"x,y",bounds:".hero",
 cursor:cssVar("--cur-grab")||"grab",activeCursor:cssVar("--cur-grabbing")||"grabbing",inertia:!!window.InertiaPlugin&&!RM,edgeResistance:.85,
 onPress(){this.target.parentElement.style.zIndex=++z;this.target.classList.add("dragging")},
 onRelease(){this.target.classList.remove("dragging")}
});
}

/* section headlines rise line by line out of their own mask */
function headlines(g){
if(!window.SplitText)return;
$$("main section h2").forEach(h=>SplitText.create(h,{
 type:"lines",mask:"lines",linesClass:"split-line",autoSplit:true,
 onSplit:self=>g.from(self.lines,{yPercent:105,duration:1.1,stagger:.1,ease:"power3.out",scrollTrigger:{trigger:h,start:"top 88%",once:true}})
}));
}

/* philosophy essay brightens word by word at reading pace */
function essay(g){
const el=$(".essay");if(!el||!window.SplitText)return;
SplitText.create(".essay .body",{
 type:"words",autoSplit:true,
 onSplit:self=>g.fromTo(self.words,{opacity:.16},{opacity:1,stagger:.04,ease:"none",scrollTrigger:{trigger:el,start:"top 78%",end:"bottom 60%",scrub:true}})
});
}

/* closing: a responsive trail of small prints.
   A fixed pool is recycled (no waiting for old prints to finish), prints spawn on distance or time while moving,
   inherit the cursor's direction and speed, and stay faint over the copy so the headline remains readable.
   Clicking the section (not the buttons) fans out a small burst. */
function trail(g){
const box=$(".closing");if(!box)return;
const copy=box.querySelector(".wrap");
const srcs=[...new Set(Object.values(IMG))].map(u=>u.replace(/w=\d+/,"w=360"));
const pool=[...srcs,...srcs].map(u=>{
 const el=document.createElement("figure");
 el.className="trail";el.setAttribute("aria-hidden","true");
 el.innerHTML=`<img src="${u}" alt="" decoding="async">`;
 box.insertBefore(el,copy);return el;
});
let i=0,lx=0,ly=0,lt=0,fresh=true;
const clamp=g.utils.clamp(-16,16);
const inCopy=(cx,cy)=>[...copy.children].some(c=>{const r=c.getBoundingClientRect();return cx>r.left-24&&cx<r.right+24&&cy>r.top-24&&cy<r.bottom+24});
const spawn=(x,y,vx,vy,cx,cy)=>{
 const el=pool[i++%pool.length];
 g.killTweensOf(el);box.insertBefore(el,copy);
 const faint=inCopy(cx,cy),sp=Math.min(Math.hypot(vx,vy)/40,1.6);
 g.set(el,{x,y,xPercent:-50,yPercent:-50,rotate:clamp(vx*.25),scale:.55,opacity:0});
 g.timeline()
  .to(el,{x:x+vx*.9,y:y+vy*.9,rotate:clamp(vx*.12),scale:faint?.72:.9+sp*.12,opacity:faint?.28:1,duration:.5,ease:"power3.out"})
  .to(el,{y:"+=36",scale:.82,opacity:0,duration:.55,ease:"power2.in"},"+=.18");
};
box.addEventListener("pointerenter",()=>{fresh=true});
box.addEventListener("pointermove",e=>{
 const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,now=performance.now();
 if(fresh){lx=x;ly=y;lt=now;fresh=false}
 const dx=x-lx,dy=y-ly,d=Math.hypot(dx,dy);
 if(d<8||(d<48&&now-lt<60))return;
 spawn(x,y,dx,dy,e.clientX,e.clientY);
 lx=x;ly=y;lt=now;
});
box.addEventListener("pointerdown",e=>{
 if(e.button!==0||e.target.closest("a,button"))return;
 const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*.55;spawn(x,y,Math.cos(a)*90,Math.sin(a)*90,e.clientX,e.clientY)}
});
}
