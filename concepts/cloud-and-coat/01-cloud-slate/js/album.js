/* The Cloud & Coat Album: a two-page photo album (one page on mobile) whose pages turn.
   Turn with the arrows, by clicking either page, with ← → when the album has focus, or by swiping.
   Without GSAP or with reduced motion, pages change instantly. Content lives in ALBUM (content.js). */
import {RM} from './motion.js';
import {IMG,FOCUS,ALBUM} from './content.js';

const $=s=>document.querySelector(s);
const N=ALBUM.length;

function page(p,k){
if(!p)return "";
if(p.type=="title")return `<div class="pg title"><img class="mono" src="assets/brand/monogram.webp" alt="" width="640" height="344"><p class="eyebrow">The Cloud &amp; Coat Album</p><h3>Every coat tells a story.</h3><p class="small">Every little moment deserves a place in the album.</p></div>`;
if(p.type=="end")return `<div class="pg end"><p class="pg-cap">Every little moment deserves a place in the album.</p><i class="pawdot" aria-hidden="true"></i><p class="eyebrow">Little moments. Lasting memories.</p></div>`;
const fp=FOCUS[p.i]?` style="object-position:${FOCUS[p.i]}"`:"";
return `<div class="pg photo${k%2?" r":""}"><figure class="snap"><img src="${IMG[p.i]}" alt="${p.cap}" loading="lazy"${fp}><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i></figure><p class="pg-cap">${p.cap}</p><p class="pg-note">${p.note}</p></div>`;
}

export function initAlbum(){
const book=$("#book");if(!book)return;
const L=book.querySelector(".left"),R=book.querySelector(".right");
const prev=$("#albPrev"),next=$("#albNext"),count=$("#albCount"),dots=$("#albDots");
const mq=matchMedia("(max-width:767px)");
const per=()=>mq.matches?1:2;
const html=k=>k>=0&&k<N?page(ALBUM[k],k):"";
let i=0,busy=false,swiped=false;

const draw=()=>{
 if(per()==2&&i%2)i--;
 L.innerHTML=html(i);R.innerHTML=per()==2?html(i+1):"";
 book.classList.toggle("single",per()==1);
 prev.disabled=i<=0;next.disabled=i+per()>=N;
 count.textContent=per()==2?`Pages ${i+1} to ${Math.min(i+2,N)} of ${N}`:`Page ${i+1} of ${N}`;
 const steps=Math.ceil(N/per()),at=Math.floor(i/per());
 dots.innerHTML=Array.from({length:steps},(_,k)=>`<i${k==at?' class="on"':''}></i>`).join("");
};

const turn=dir=>{
 const p=per(),ni=i+dir*p;
 if(busy||ni<0||ni>=N)return;
 const g=window.gsap;
 if(RM||!g){i=ni;draw();return}
 busy=true;
 const leaf=document.createElement("div");
 const done=()=>{i=ni;draw();leaf.remove();busy=false};
 if(p==2){
  /* the turning leaf carries the page being lifted on its front and the next page on its back */
  leaf.className="leaf "+(dir>0?"on-right":"on-left");
  leaf.innerHTML=dir>0
   ?`<div class="face front">${html(i+1)}</div><div class="face back">${html(i+2)}</div>`
   :`<div class="face front">${html(i)}</div><div class="face back">${html(i-1)}</div>`;
  if(dir>0)R.innerHTML=html(i+3);else L.innerHTML=html(i-2);
  book.appendChild(leaf);
  g.fromTo(leaf,{rotateY:0},{rotateY:dir>0?-180:180,duration:.95,ease:"power2.inOut",onComplete:done});
 }else{
  leaf.className="leaf on-full";
  leaf.innerHTML=`<div class="face front">${html(dir>0?i:ni)}</div>`;
  if(dir>0){L.innerHTML=html(ni);book.appendChild(leaf);g.fromTo(leaf,{rotateY:0,opacity:1},{rotateY:-105,opacity:0,duration:.7,ease:"power2.in",onComplete:done})}
  else{book.appendChild(leaf);g.fromTo(leaf,{rotateY:-105,opacity:0},{rotateY:0,opacity:1,duration:.7,ease:"power2.out",onComplete:done})}
 }
};

prev.addEventListener("click",()=>turn(-1));
next.addEventListener("click",()=>turn(1));
book.addEventListener("click",e=>{
 if(swiped){swiped=false;return}
 if(e.target.closest("a,button"))return;
 const r=book.getBoundingClientRect();
 turn(per()==1?1:(e.clientX>r.left+r.width/2?1:-1));
});
book.addEventListener("keydown",e=>{
 if(e.key=="ArrowRight"){e.preventDefault();turn(1)}
 if(e.key=="ArrowLeft"){e.preventDefault();turn(-1)}
});
let sx=null;
book.addEventListener("pointerdown",e=>{if(e.pointerType!="mouse")sx=e.clientX});
book.addEventListener("pointerup",e=>{
 if(sx==null)return;const dx=e.clientX-sx;sx=null;
 if(Math.abs(dx)>40){swiped=true;turn(dx<0?1:-1)}
});
mq.addEventListener("change",draw);
draw();
}
