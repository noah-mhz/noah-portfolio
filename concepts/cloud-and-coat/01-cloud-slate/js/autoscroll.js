/* Middle-click autoscroll with a paw anchor and paw cursors.
   Replaces the browser's native autoscroll icon (which CSS can't restyle).
   Click and release: scrolls until the next click. Press, hold and move: scrolls until release.
   Middle-clicking links still opens them in a new tab. */
import {getLenis} from './motion.js';

const FINE=matchMedia("(hover:hover) and (pointer:fine)");
const SKIP='a[href],button,input,textarea,select,label,[contenteditable],#drawer,#pawbar,#yarn,.book';
/* Chromium's middle-click autoscroll, reproduced:
   no movement within 15 CSS px of the anchor; beyond that, speed = 0.000008 × 5000 × distance^2.2 px/s
   (autoscroll_controller.cc kMultiplier/kExponent, applied by FixedVelocityCurve's ×5000). */
const DEAD=15,K=0.000008*5000,EXP=2.2;

export function initAutoscroll(){
 if(!FINE.matches)return;
 const root=document.documentElement;
 const anchor=document.createElement("div");
 anchor.id="pawscroll";anchor.setAttribute("aria-hidden","true");
 anchor.innerHTML='<svg viewBox="0 0 40 40"><path class="u" d="M15.5 11 20 6.5 24.5 11"/><path class="d" d="M15.5 29 20 33.5 24.5 29"/><use href="#i-paw" x="14" y="14" width="12" height="12"/></svg>';
 document.body.append(anchor);

 let on=false,x0=0,y0=0,dx=0,dy=0,held=false,raf=0,pos=0,last=0;

 const stop=()=>{
  if(!on)return;on=false;cancelAnimationFrame(raf);getLenis()?.start();
  anchor.classList.remove("show","up","down");root.classList.remove("as-up","as-down","as-on");
  removeEventListener("mousemove",move);
 };
 const move=e=>{
  dx=e.clientX-x0;dy=e.clientY-y0;
  if(Math.abs(dx)>DEAD||Math.abs(dy)>DEAD)held=true;
 };
 const tick=now=>{
  const dt=last?Math.min(.1,(now-last)/1000):0;last=now;
  const d=Math.abs(dy)>DEAD?Math.abs(dy):0,dir=Math.sign(dy);
  root.classList.toggle("as-up",d>0&&dir<0);root.classList.toggle("as-down",d>0&&dir>0);
  anchor.classList.toggle("up",d>0&&dir<0);anchor.classList.toggle("down",d>0&&dir>0);
  if(d>0){
   /* track position ourselves (sub-pixel steps would round away); Lenis is paused meanwhile */
   pos=Math.min(Math.max(0,pos+K*Math.pow(d,EXP)*dt*dir),root.scrollHeight-innerHeight);
   scrollTo({top:pos,behavior:"instant"});
  }
  raf=requestAnimationFrame(tick);
 };

 addEventListener("mousedown",e=>{
  if(on){e.preventDefault();e.stopPropagation();stop();if(e.button===0)swallow();return}
  if(e.button!==1||e.target.closest(SKIP)||document.querySelector("#drawer.open"))return;
  e.preventDefault(); /* blocks the native autoscroll */
  getLenis()?.stop();on=true;held=false;dx=dy=0;pos=scrollY;last=0;x0=e.clientX;y0=e.clientY;
  anchor.style.left=x0+"px";anchor.style.top=y0+"px";anchor.classList.add("show");
  root.classList.add("as-on");
  addEventListener("mousemove",move);raf=requestAnimationFrame(tick);
 },true);
 addEventListener("mouseup",e=>{if(on&&e.button===1&&held)stop()},true);
 /* the click that ends autoscroll shouldn't also press whatever is under it */
 const swallow=()=>addEventListener("click",e=>{e.preventDefault();e.stopPropagation()},{capture:true,once:true});
 addEventListener("keydown",e=>{if(on&&e.key==="Escape")stop()});
 addEventListener("wheel",stop,{passive:true});
 addEventListener("blur",stop);
}
