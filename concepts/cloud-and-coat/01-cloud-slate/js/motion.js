export const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let lenis=null;
export const getLenis=()=>lenis;

export function initScroll(){
/* lenis ↔ scrolltrigger */
if(window.gsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
if(RM||!window.Lenis)return;
lenis=new Lenis({duration:1.2,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t))});
if(window.gsap){lenis.on("scroll",()=>window.ScrollTrigger&&ScrollTrigger.update());gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
document.addEventListener("click",e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const id=a.getAttribute("href"),t=id=="#top"?0:$(id);if(t===null)return;
 e.preventDefault();lenis.scrollTo(t,{offset:t===0?0:-($("#nav")?.offsetHeight||0)});
});
}

export function initNav(){
/* nav: transparent over hero → solid on scroll */
const nav=$("#nav"),bg=$(".burger"),lk=$("#links");
const upd=()=>nav.classList.toggle("solid",scrollY>60||lk.classList.contains("open"));
addEventListener("scroll",upd,{passive:true});upd();
bg.onclick=()=>{const o=lk.classList.toggle("open");bg.setAttribute("aria-expanded",o);upd()};
lk.addEventListener("click",e=>{if(e.target.closest("a,button")){lk.classList.remove("open");bg.setAttribute("aria-expanded",false);upd()}});
}

export function initLookbook(){
/* boarding index swaps the large image + caption */
const img=$("#lbImg"),cap=$("#lbCap"),list=$("#pillars");if(!list)return;
list.addEventListener("click",e=>{
 const b=e.target.closest(".pillar");if(!b||b.getAttribute("aria-pressed")=="true")return;
 $$(".pillar").forEach(x=>x.setAttribute("aria-pressed",x==b));
 cap.textContent=b.dataset.cap;
 img.style.opacity=.35;setTimeout(()=>{img.src=b.dataset.img;img.style.objectPosition=b.dataset.focus;img.style.opacity=1},220);
});
}

export function initFaq(){
/* single-open accordion */
const f=$("#faq");if(!f)return;
f.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 const item=b.parentElement,was=item.hasAttribute("data-open");
 $$("#faq .qa").forEach(q=>{q.removeAttribute("data-open");q.querySelector("button").setAttribute("aria-expanded",false)});
 if(!was){item.setAttribute("data-open","");b.setAttribute("aria-expanded",true)}
});
}

export function initDrawer(){
/* enquiry drawer: any [data-enq] opens it, kitten buttons preselect a profile */
const d=$("#drawer"),scrim=$("#scrim"),form=$("#enqForm"),err=$("#enqErr"),done=$("#enqDone"),sel=$("#kitSel");
let opener=null;
const setMode=m=>{
 m=m=="kitten"?"kitten":"boarding";$("#mode").value=m;
 $$("#drawer .tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.tab==m));
 $("#fBoard").hidden=m!="boarding";$("#fKit").hidden=m!="kitten";
};
const open=(m,kit,src)=>{
 opener=src;$("#links").classList.remove("open");$(".burger").setAttribute("aria-expanded",false);
 form.hidden=false;done.hidden=true;err.hidden=true;setMode(m);
 if(kit)sel.value=kit;
 d.classList.add("open");scrim.classList.add("open");d.setAttribute("aria-hidden",false);
 lenis?.stop();document.documentElement.style.overflow="hidden";
 setTimeout(()=>$("#closeDrawer").focus(),100);
};
const close=()=>{
 d.classList.remove("open");scrim.classList.remove("open");d.setAttribute("aria-hidden",true);
 lenis?.start();document.documentElement.style.overflow="";opener?.focus();
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-enq]");if(b)open(b.dataset.enq,b.dataset.kitten,b)});
$$("#drawer .tab").forEach(t=>t.onclick=()=>setMode(t.dataset.tab));
$("#closeDrawer").onclick=close;scrim.onclick=close;
document.addEventListener("keydown",e=>{
 if(!d.classList.contains("open"))return;
 if(e.key=="Escape")close();
 if(e.key=="Tab"){const f=$$("#drawer button:not([hidden]),#drawer input,#drawer select,#drawer textarea").filter(x=>x.offsetParent);const a=f[0],z=f.at(-1);
  if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}
});
form.addEventListener("submit",e=>{
 e.preventDefault();
 const n=form.name.value.trim(),m=form.email.value.trim();
 if(!n||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){err.hidden=false;return}
 const what=$("#mode").value=="kitten"?`kitten introduction (${sel.value})`:"cat boarding stay";
 $("#enqDoneText").textContent=`Thank you, ${n}. We’ve received your ${what} enquiry and will reply to ${m} within one working day.`;
 form.hidden=true;done.hidden=false;
});
$("#enqReset").onclick=()=>{form.reset();done.hidden=true;form.hidden=false};
}

export function initMotion(){
/* motion: slow, restrained, nothing hidden without JS */
if(!window.gsap||RM)return;
gsap.timeline({defaults:{ease:"power3.out"}})
 .from(".hero-line",{yPercent:105,duration:1.25,stagger:.16,delay:.12})
 .from(".hero-fade",{y:22,opacity:0,duration:1,stagger:.12},"-=.8");
if(!window.ScrollTrigger)return;
$$("[data-parallax]").forEach(el=>gsap.to(el,{yPercent:+el.dataset.parallax||10,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top top",end:"bottom top",scrub:true}}));
$$("[data-reveal]").forEach(el=>gsap.from(el,{y:26,opacity:0,duration:1.1,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 86%",once:true}}));
}
