/* Section navigation (yarn ball + thread, left edge) and
   scroll progress (paw-print trail, right edge, replaces the scrollbar). */
import {RM,getLenis} from './motion.js';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NS="http://www.w3.org/2000/svg";
const FINE=matchMedia("(hover:hover) and (pointer:fine)");
const maxY=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const goTo=(y,now)=>{const l=getLenis();l?l.scrollTo(y,{immediate:!!now}):scrollTo({top:y,behavior:now||RM?"auto":"smooth"})};

/* dark zones: each fixed element samples which background it sits over */
let darkEls=[];
const darkAt=y=>darkEls.some(el=>{const r=el.getBoundingClientRect();return y>=r.top&&y<=r.bottom});

export function initProgress(){
 darkEls=$$(".hero,.closing,.dark");
 initYarn();initTrail();
}

/* ---------------- yarn & thread section nav ---------------- */
function initYarn(){
 const nav=$("#yarn");if(!nav)return;
 const links=$$("#yarn a"),secs=links.map(a=>$(a.getAttribute("href"))),n=links.length;
 const topOf=el=>el.getBoundingClientRect().top+scrollY;
 const rail=nav.querySelector(".rail"),ball=nav.querySelector(".ball"),done=nav.querySelector(".spun"),left=nav.querySelector(".left"),paw=nav.querySelector(".tap");
 let H=0,gap=0,cur=-1,y=0,target=0,raf=0,idle=0,tapped=new Set();

 const layout=()=>{
  H=rail.clientHeight;gap=H/(n-1);
  links.forEach((a,k)=>a.style.top=k*gap+"px");
  left.setAttribute("d",`M0 0V${H}`);
 };
 /* fractional section index: k + how far through section k we are */
 const where=()=>{
  const probe=scrollY+innerHeight*.35;let k=0;
  const tops=secs.map((el,i)=>i?topOf(el):0);
  for(let i=0;i<n;i++)if(tops[i]<=probe)k=i;
  if(k>=n-1||scrollY>=maxY()-2)return n-1;
  const a=tops[k],b=tops[k+1];
  return k+clamp((probe-a)/Math.max(1,b-a));
 };
 const wavy=(to,ph)=>{let d="M0 0";for(let s=6;s<to;s+=6)d+=`L${(Math.sin(s/22+ph)*1.4).toFixed(2)} ${s}`;return d+`L0 ${to}`};
 const paint=()=>{
  ball.style.transform=`translate(-50%,-50%) translateY(${y}px) rotate(${(y/9)*57.3}deg)`;
  done.setAttribute("d",y>9?wavy(y-9,y/40):"");
  /* light/dark: test the rail's real screen position at the ball */
  const r=rail.getBoundingClientRect();
  nav.classList.toggle("on-dark",darkAt(r.top+y));
 };
 const tick=()=>{
  const d=target-y;y+=RM?d:d*.16;
  if(Math.abs(d)<.2)y=target;
  paint();raf=y!==target?requestAnimationFrame(tick):0;
 };
 const update=()=>{
  const f=where(),k=Math.round(f);
  target=f*gap;if(!raf)raf=requestAnimationFrame(tick);
  if(k!==cur){
   cur=k;links.forEach((a,i)=>{a.classList.toggle("past",i<=k);i===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")});
  }
  nav.classList.toggle("show",scrollY>innerHeight*.45);
  clearTimeout(idle);idle=setTimeout(tap,2600);
 };
 /* once per section, a paw reaches in and bats the ball */
 function tap(){
  if(RM||!nav.classList.contains("show")||tapped.has(cur)||nav.matches(":hover"))return;
  tapped.add(cur);
  paw.style.top=y+"px";
  paw.animate([{transform:"translate(-100%,-50%)"},{transform:"translate(-58%,-50%)",offset:.42},{transform:"translate(-66%,-50%)",offset:.58},{transform:"translate(-100%,-50%)"}],{duration:1400,easing:"cubic-bezier(.22,1,.36,1)"});
  setTimeout(()=>{const o=y;target=o+7;if(!raf)raf=requestAnimationFrame(tick);setTimeout(()=>{target=where()*gap;if(!raf)raf=requestAnimationFrame(tick)},260)},560);
 }
 layout();
 addEventListener("scroll",update,{passive:true});
 addEventListener("resize",()=>{layout();y=target=where()*gap;paint();update()});
 addEventListener("load",()=>{layout();update()});
 update();y=target;paint();
}

/* ---------------- paw-print trail scrollbar ---------------- */
function initTrail(){
 const bar=$("#pawbar");if(!bar)return;
 const on=()=>FINE.matches;
 const root=document.documentElement;
 let prints=[],gap=24,last=scrollY,dir=1,ticking=0,drag=null;

 const build=()=>{
  root.classList.toggle("pawbar",on());
  if(!on())return;
  const H=bar.clientHeight,c=Math.max(8,Math.floor((H-12)/gap));
  bar.querySelector(".steps").innerHTML=Array.from({length:c},(_,k)=>`<i style="top:${6+k*(H-12)/(c-1)}px" class="${k%2?"r":"l"}"><svg viewBox="0 0 24 24"><use href="#i-paw"/></svg></i>`).join("");
  prints=[...bar.querySelectorAll("i")];
  draw();
 };
 const draw=()=>{
  ticking=0;if(!on())return;
  const p=clamp(scrollY/maxY()),dy=scrollY-last;
  if(Math.abs(dy)>.5)dir=dy>0?1:-1;last=scrollY;
  const head=Math.round(p*(prints.length-1)),top=bar.getBoundingClientRect().top;
  bar.classList.toggle("up",dir<0);
  prints.forEach((el,k)=>{
   /* prints up to the head are steps taken; older steps fade */
   el.className=(k%2?"r":"l")+(k===head?" head":k<head?" on":"");
   el.style.opacity=k<head?String(clamp(.9-(head-k)*.05,.3,.9)):"";
   el.classList.toggle("dk",darkAt(top+parseFloat(el.style.top)));
  });
  bar.setAttribute("aria-valuenow",Math.round(p*100));
 };
 const fromPointer=e=>{const r=bar.getBoundingClientRect();return clamp((e.clientY-r.top)/r.height)*maxY()};
 bar.addEventListener("pointerdown",e=>{
  if(e.button)return;e.preventDefault();
  bar.setPointerCapture(e.pointerId);drag={moved:false};bar.classList.add("drag");
  goTo(fromPointer(e));
 });
 bar.addEventListener("pointermove",e=>{if(!drag)return;drag.moved=true;goTo(fromPointer(e),true)});
 const end=()=>{drag=null;bar.classList.remove("drag")};
 bar.addEventListener("pointerup",end);bar.addEventListener("pointercancel",end);
 bar.addEventListener("keydown",e=>{
  const step={ArrowDown:.05,ArrowUp:-.05,PageDown:.15,PageUp:-.15,End:1,Home:-1}[e.key];
  if(step==null)return;e.preventDefault();goTo(clamp(scrollY/maxY()+step)*maxY());
 });
 addEventListener("scroll",()=>{if(!ticking){ticking=1;requestAnimationFrame(draw)}},{passive:true});
 addEventListener("resize",build);FINE.addEventListener?.("change",build);
 build();
}
