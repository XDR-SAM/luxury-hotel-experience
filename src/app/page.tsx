'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const ROOM_IMAGES = [
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
];

const ROOMS = [
  { name: 'Grand Suite', price: '2,800', desc: 'Panoramic city views with private terrace' },
  { name: 'Presidential Suite', price: '4,500', desc: 'The pinnacle of luxury, 3,000 sq ft' },
  { name: 'Royal Penthouse', price: '6,200', desc: 'Rooftop access with infinity pool' },
];

const AMENITIES = [
  { icon: '◆', title: '24/7 Butler Service', desc: 'Dedicated personal assistant for every guest' },
  { icon: '◆', title: 'Michelin Star Dining', desc: 'Three-star restaurant on premises' },
  { icon: '◆', title: 'Private Spa', desc: 'Exclusive wellness retreat with thermal suites' },
  { icon: '◆', title: 'Helipad Access', desc: 'Arrive in style with rooftop helipad' },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const roomsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.destroy(); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(heroImgRef.current, { scale: 1.1, opacity: 0, duration: 2, ease: 'power4.out' });
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words) gsap.from(words, { y: 100, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'power4.out', delay: 0.5 });
      gsap.from('.hero-sub', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 1.2 });
      gsap.from('.hero-cta', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 1.5 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = experienceRef.current?.querySelectorAll('.reveal');
      if (els) gsap.from(els, { y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: experienceRef.current, start: 'top 70%' } });
    }, experienceRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = roomsRef.current?.querySelectorAll('.room-card');
      if (cards) gsap.from(cards, { y: 80, opacity: 0, stagger: 0.2, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: roomsRef.current, start: 'top 65%' } });
    }, roomsRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = ctaRef.current?.querySelectorAll('*');
      if (els) gsap.from(els, { y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 70%' } });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-white text-[#1d1d1f] overflow-x-hidden">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-10 py-4 md:py-5 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-[rgba(0,0,0,0.04)]">
        <div className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wide">THE AURELIA</div>
        <div className="hidden md:flex gap-8 text-xs tracking-widest font-medium text-[rgba(0,0,0,0.7)]">
          {['EXPERIENCE', 'SUITES', 'DINING', 'SPA'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#c9a96e] transition-colors">{item}</a>
          ))}
        </div>
        <button className="hidden md:block bg-[#1d1d1f] text-white text-xs tracking-widest font-bold px-5 py-3 hover:bg-[#333] transition-colors rounded">
          BOOK NOW
        </button>
        <button className="md:hidden w-10 h-10 flex items-center justify-center" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileMenuOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20 px-6 flex flex-col gap-6 md:hidden">
          {['EXPERIENCE', 'SUITES', 'DINING', 'SPA'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="font-serif text-2xl font-bold" onClick={() => setMobileMenuOpen(false)}>{item}</a>
          ))}
          <button className="bg-[#1d1d1f] text-white text-sm tracking-widest font-bold px-6 py-4 mt-4 rounded">BOOK NOW</button>
        </div>
      )}

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center">
        <div ref={heroImgRef} className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80" alt="The Aurelia Hotel" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-32 md:py-40 w-full">
          <p className="text-white/70 text-xs sm:text-sm tracking-[0.3em] mb-4 sm:mb-6">THE AURELIA — FIVE STAR HOTEL</p>
          <h1 ref={headlineRef} className="font-serif font-bold leading-none tracking-tight mb-6 sm:mb-8">
            <span className="word block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white">WHERE</span>
            <span className="word block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white">LUXURY</span>
            <span className="word block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl gold-text">MEETS TIME</span>
          </h1>
          <p className="hero-sub text-white/80 text-base sm:text-lg md:text-xl max-w-lg mb-8 sm:mb-10 leading-relaxed">
            Immerse yourself in unparalleled luxury. Every detail crafted to perfection.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button className="bg-white text-[#1d1d1f] text-xs sm:text-sm tracking-widest font-bold px-6 sm:px-8 py-3 sm:py-4 hover:bg-[#c9a96e] hover:text-white transition-colors rounded">
              EXPLORE SUITES
            </button>
            <button className="border border-white text-white text-xs sm:text-sm tracking-widest font-bold px-6 sm:px-8 py-3 sm:py-4 hover:bg-white hover:text-[#1d1d1f] transition-all rounded">
              WATCH STORY
            </button>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" ref={experienceRef} className="py-20 md:py-32 px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="reveal text-[#c9a96e] text-xs tracking-[0.3em] mb-4">THE EXPERIENCE</p>
              <h2 className="reveal font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight">
                An Experience<br />Beyond Ordinary
              </h2>
              <p className="reveal text-[rgba(0,0,0,0.7)] leading-relaxed mb-8 text-sm sm:text-base">
                From the moment you arrive, you enter a world of exclusive privileges. Our legendary service anticipates your every desire, creating moments that transcend the ordinary.
              </p>
              <div className="reveal grid grid-cols-2 gap-4 sm:gap-6">
                {AMENITIES.map((a) => (
                  <div key={a.title}>
                    <div className="text-[#c9a96e] text-xs tracking-widest mb-1 sm:mb-2">{a.title}</div>
                    <div className="text-[rgba(0,0,0,0.5)] text-xs sm:text-sm">{a.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal">
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80" alt="Hotel Experience" className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Suites */}
      <section id="suites" ref={roomsRef} className="py-20 md:py-32 px-4 sm:px-6 md:px-10 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <p className="text-[#c9a96e] text-xs tracking-[0.3em] mb-4">ACCOMMODATIONS</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">Signature Suites</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {ROOMS.map((room, i) => (
              <div key={room.name} className="room-card bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-500 group">
                <div className="overflow-hidden">
                  <img src={ROOM_IMAGES[i]} alt={room.name} className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5 sm:p-6 md:p-8">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">{room.name}</h3>
                  <p className="text-[rgba(0,0,0,0.6)] text-sm mb-4">{room.desc}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#c9a96e]">${room.price}</span>
                      <span className="text-[rgba(0,0,0,0.5)] text-xs sm:text-sm"> /night</span>
                    </div>
                    <button className="text-xs tracking-widest font-bold text-[#1d1d1f] hover:text-[#c9a96e] transition-colors">VIEW →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining */}
      <section id="dining" className="py-20 md:py-32 px-4 sm:px-6 md:px-10 bg-[#1d1d1f] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-[#c9a96e] text-xs tracking-[0.3em] mb-4">CULINARY EXCELLENCE</p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight">A Three-Star<br />Experience</h2>
              <p className="text-white/70 leading-relaxed mb-8 text-sm sm:text-base">
                Our award-winning chefs create culinary masterpieces using the finest locally-sourced ingredients, paired with exceptional wines from our cellar. Each dish tells a story of passion and precision.
              </p>
              <button className="bg-[#c9a96e] text-[#1d1d1f] font-bold text-xs tracking-widest px-6 sm:px-8 py-3 sm:py-4 hover:bg-[#e8d5a3] transition-colors rounded">
                RESERVE A TABLE
              </button>
            </div>
            <div className="order-1 lg:order-2">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80" alt="Fine Dining" className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-20 md:py-32 px-4 sm:px-6 md:px-10 bg-[#c9a96e]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-[#1d1d1f] mb-4 sm:mb-6">Begin Your Journey</h2>
          <p className="text-[#1d1d1f]/70 text-base sm:text-lg md:text-xl mb-10 sm:mb-12 max-w-2xl mx-auto">
            Reserve your extraordinary stay at The Aurelia
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12">
            <input type="email" placeholder="Your email address" className="px-4 sm:px-6 py-3 sm:py-4 bg-white border-0 text-[#1d1d1f] text-sm sm:text-base rounded outline-none w-full sm:w-80 placeholder:text-[rgba(0,0,0,0.4)]" />
            <button className="bg-[#1d1d1f] text-white font-bold text-xs sm:text-sm tracking-widest px-6 sm:px-8 py-3 sm:py-4 rounded hover:bg-[#333] transition-colors whitespace-nowrap">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 px-4 sm:px-6 md:px-10 border-t border-[rgba(0,0,0,0.06)]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="font-serif text-2xl sm:text-3xl font-bold tracking-wide mb-4">THE AURELIA</div>
          <p className="text-[rgba(0,0,0,0.4)] text-xs sm:text-sm">© 2026 The Aurelia Hotels. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}