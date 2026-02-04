
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_CONTENT } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance Animation
      const tl = gsap.timeline();
      tl.from(".hero-line", {
        y: 200,
        opacity: 0,
        duration: 2,
        ease: 'expo.out',
        stagger: 0.1
      })
      .from(subtextRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out'
      }, "-=1.2")
      .from(".corner-glow", {
        opacity: 0,
        scale: 0.8,
        duration: 2.5,
        ease: 'expo.out'
      }, "-=2");

      // 2. Scroll Animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      scrollTl.to(".hero-line", {
        y: (i) => (i + 1) * -120,
        opacity: 0.1,
        scale: 0.9,
        stagger: 0.05,
      });

      // Background parallax
      gsap.to(".hero-bg-accent", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
        y: 300,
        scale: 1.6,
        rotate: 15,
        opacity: 0.15
      });

      // Corner Glow Parallax
      gsap.to(".corner-glow", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
        x: 150,
        y: -150,
        opacity: 0,
        scale: 1.2
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative min-h-[110vh] flex flex-col justify-center overflow-hidden pt-40 pb-20 bg-gradient-to-br from-[#fcfaf7] via-[#f9f7f2] to-[#f2f0eb]"
    >
      {/* Decorative gradient mesh layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* NEW: Top Right Corner Glow */}
        <div className="corner-glow absolute -top-[15%] -right-[10%] w-[60vw] h-[60vw] max-w-[1000px] max-h-[1000px] bg-[#ff4d00]/15 rounded-full blur-[160px] mix-blend-multiply z-0"></div>
        
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-[#ff4d00]/5 rounded-full blur-[120px] mix-blend-multiply animate-pulse"></div>
        <div className="absolute top-[40%] -right-[5%] w-[50%] h-[50%] bg-[#ff4d00]/5 rounded-full blur-[100px] mix-blend-multiply"></div>
      </div>

      <div className="swiss-grid relative z-10">
        <div className="col-span-12">
          <h1 className="text-[14vw] lg:text-[15vw] font-black leading-[0.7] tracking-tighter uppercase text-zinc-900">
            <div className="hero-line block overflow-hidden py-1">Alex. N</div>
            {/* <div className="hero-line block overflow-hidden py-1">Njoroge</div> */}
            <div className="hero-line block text-[#ff4d00] overflow-hidden py-2">Software</div>
            <div className="hero-line block text-[#ff4d00] overflow-hidden py-2"> Engineer</div>
          </h1>
        </div>
        
        <div className="col-span-12 lg:col-span-7 lg:col-start-6 mt-16 md:mt-24">
          <div ref={subtextRef} className="space-y-12">
            <p className="text-xl md:text-3xl font-light leading-relaxed text-zinc-600 max-w-2xl border-l-[12px] border-[#ff4d00] pl-10">
              {HERO_CONTENT}
            </p>
            <div className="flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.5em] text-zinc-400">
              <span className="w-24 h-[2px] bg-[#ff4d00]"></span>
              Crafting Digital Excellence
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bg-accent absolute top-[15%] right-[-10%] -z-10 opacity-20 pointer-events-none">
          <div className="w-[800px] h-[800px] bg-gradient-to-tr from-[#ff4d00] to-orange-300 rounded-full blur-[200px]"></div>
      </div>
    </section>
  );
};

export default Hero;
