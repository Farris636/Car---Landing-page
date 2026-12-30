import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const nav = document.querySelector("nav")!;
    let previous = window.scrollY;
    function onScroll(){
      const y = window.scrollY;
      nav.classList.toggle("pinned",y>80);
      if(Math.abs(y-previous)>6||y<80){
        nav.classList.toggle("hidden-nav",y>160&&y>previous);
        previous=y;
      }
    }
    window.addEventListener("scroll",onScroll,{passive:true});
    onScroll();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({anchors:true, smoothWheel:true, autoRaf:true});
      scroll.on("scroll", ScrollTrigger.update);
      gsap.from(".intro > *", { y:24, opacity:0, duration:.8, stagger:.12, ease:"power3.out" });
      // The car and floor reflection share the camera's vanishing point.
      const arrival = gsap.timeline({paused:true});
      arrival.from(".vehicle", {scale:.61, duration:2.8, ease:"power2.inOut"})
        .fromTo(".headlights",{opacity:0},{opacity:.95,duration:.45},.35)
        .to(".headlights",{opacity:.32,duration:1.35},1.25);
      const photo = document.querySelector<HTMLImageElement>(".vehicle img")!;
      let active = true;
      photo.decode().catch(()=>{}).then(()=>{
        if(active && photo.getBoundingClientRect().bottom > 0) arrival.play();
      });
      ScrollTrigger.create({
        trigger:".hero",start:"top top",end:"bottom top",
        onLeave:()=>arrival.pause(),onEnterBack:()=>arrival.restart()
      });
      gsap.to(".approach",{scale:1.18,transformOrigin:"50% 56%",ease:"none",
        scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.4}});
      gsap.utils.toArray<HTMLElement>(".closing").forEach(el => {
        gsap.to(el.querySelector(".photo"), { yPercent:4, ease:"none",
          scrollTrigger:{trigger:el,start:"top top",end:"bottom top",scrub:true}});
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach(el => {
        gsap.from(el.children,{opacity:0,y:26,duration:.75,stagger:.1,ease:"power2.out",
          scrollTrigger:{trigger:el,start:"top 94%",once:true},clearProps:"transform,opacity"});
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach(el => {
        const target = el.innerText;
        const value = {n:0};
        gsap.to(value,{n:Number(target),duration:1.35,ease:"power3.out",
          scrollTrigger:{trigger:el,once:true,start:"top 92%"},
          onUpdate:()=>{el.innerText=value.n.toFixed(target.includes(".")?1:0)}});
      });
      gsap.to(".quote",{y:-10,repeat:-1,yoyo:true,stagger:.5,duration:3,ease:"sine.inOut"});
      return ()=>{active=false;scroll.destroy()};
    });
    return ()=>{window.removeEventListener("scroll",onScroll);media.revert()};
  },[]);
}
