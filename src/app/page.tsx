'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// ── Word-by-word text reveal ──────────────────────────────────────────────
function useWordReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll('[data-word]');
    if (!words.length) return;

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(words, {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          duration: 0.6,
          ease: 'power3.out',
        });
      },
      once: true,
    });
  }, [ref]);
}

// ── Section fade-up reveal ─────────────────────────────────────────────────
function useFadeUp(sectionRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll('[data-fade-up]');
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 75%',
      onEnter: () => {
        gsap.to(els, {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
        });
      },
      once: true,
    });
  }, [sectionRef]);
}

// ── Word split helper ─────────────────────────────────────────────────────
function splitWords(text: string) {
  return text.split(' ').map((w, i) => (
    <span
      key={i}
      data-word
      style={{ opacity: 0, transform: 'translateY(30px)', display: 'inline-block', marginRight: '0.25em' }}
    >
      {w}
    </span>
  ));
}

// ── Navigation ─────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" id="navbar">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-gold-500 flex items-center justify-center">
            <span className="text-gold-500 text-sm font-serif">GA</span>
          </div>
          <span className="text-sm tracking-[0.3em] uppercase text-charcoal-800 font-medium">
            The Grand Azure
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Rooms', 'Dining', 'Spa', 'Experiences', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.2em] uppercase text-charcoal-600 hover:text-gold-500 transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#booking"
          className="text-xs tracking-[0.2em] uppercase bg-gold-500 text-white px-5 py-2.5 hover:bg-gold-600 transition-colors duration-300"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
}

// ── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  const wordRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useWordReveal(wordRef);

  useEffect(() => {
    const img = parallaxRef.current;
    if (!img) return;
    gsap.to(img, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  return (
    <section className="hero-section relative h-screen overflow-hidden" id="home">
      {/* Background image with parallax */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
          alt="Grand Azure Hotel"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/50 via-charcoal-900/20 to-charcoal-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="gold-line mb-8 mx-auto" style={{ width: 80 }} />
        <p className="text-gold-300 tracking-[0.4em] uppercase text-xs mb-6">
          A Five-Star Sanctuary
        </p>
        <h1
          ref={wordRef}
          className="hero-text text-white text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-8"
        >
          <span className="block">{splitWords('Where Luxury')}</span>
          <span className="block italic text-gold-300">{splitWords('Meets Paradise')}</span>
        </h1>
        <p className="text-white/70 text-sm md:text-base max-w-xl leading-relaxed mb-10">
          Perched on the crystalline shores of the Azure Coast, The Grand Azure invites you
          into a world of bespoke luxury, curated experiences, and timeless elegance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#rooms"
            className="border border-gold-400 text-gold-300 px-8 py-3 text-xs tracking-[0.25em] uppercase hover:bg-gold-400 hover:text-white transition-all duration-300"
          >
            Explore Rooms
          </a>
          <a
            href="#booking"
            className="bg-gold-500 text-white px-8 py-3 text-xs tracking-[0.25em] uppercase hover:bg-gold-600 transition-colors duration-300"
          >
            Reserve Your Stay
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────
function About() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream-200/50" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative">
        {/* Image */}
        <div className="relative" data-fade-up style={{ opacity: 0, transform: 'translateY(50px)' }}>
          <div className="relative h-[500px] w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=85"
              alt="Hotel Lobby"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-gold-400 -z-10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-400/10 -z-10" />
        </div>

        {/* Text */}
        <div>
          <p
            data-fade-up
            className="text-gold-500 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Since 1987
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-charcoal-800 leading-tight mb-6"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            A Legacy of{' '}
            <span className="italic text-gold-500">Uncompromising</span> Excellence
          </h2>
          <div
            className="gold-line mb-8"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
          <p
            data-fade-up
            className="text-charcoal-500 leading-relaxed mb-6"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            The Grand Azure has been the crown jewel of the Azure Coast for over three decades.
            Every detail — from our hand-selected marble floors to our award-winning concierge
            team — speaks to a commitment to perfection that defines the very essence of five-star
            hospitality.
          </p>
          <p
            data-fade-up
            className="text-charcoal-500 leading-relaxed mb-10"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Whether you seek serene oceanfront relaxation, world-class gastronomy, or curated
            adventures along the coast, our dedicated team orchestrates moments that linger in
            memory long after checkout.
          </p>
          <div
            className="grid grid-cols-3 gap-8"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            {[
              { num: '37', label: 'Years of Excellence' },
              { num: '312', label: 'Luxury Suites' },
              { num: '18', label: 'Restaurants & Bars' },
            ].map(({ num, label }) => (
              <div key={label}>
                <span className="font-serif text-4xl text-gold-500 block">{num}</span>
                <span className="text-xs text-charcoal-400 tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Rooms Section ─────────────────────────────────────────────────────────────
const rooms = [
  {
    name: 'Ocean View Suite',
    size: '85 m²',
    price: '$1,200',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=85',
    desc: 'Wake to uninterrupted ocean vistas from your private terrace. Italian marble bath, king bed, and personalized butler service.',
  },
  {
    name: 'Grand Royal Suite',
    size: '140 m²',
    price: '$2,400',
    img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=85',
    desc: 'Our most distinguished suite. Two bedrooms, a private plunge pool, dining room, and a dedicated 24/7 personal concierge.',
  },
  {
    name: 'Azure Penthouse',
    size: '220 m²',
    price: '$5,800',
    img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=85',
    desc: 'The pinnacle of luxury living. Panoramic 360° views, rooftop terrace, private elevator, and Michelin-star chef on call.',
  },
];

function Rooms() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="py-32 px-6 bg-cream-100" id="rooms">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p
            data-fade-up
            className="text-gold-500 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Accommodations
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-charcoal-800 mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Rooms & Suites
          </h2>
          <div
            className="gold-line mx-auto mb-6"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
          <p
            data-fade-up
            className="text-charcoal-500 max-w-lg mx-auto text-sm leading-relaxed"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Each room is a masterwork of design, appointed with the finest fabrics,
            intelligent climate control, and curated artworks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <div
              key={room.name}
              className="room-card group bg-white relative overflow-hidden"
              data-fade-up
              style={{ opacity: 0, transform: 'translateY(50px)', transitionDelay: `${i * 0.15}s` }}
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={room.img}
                  alt={room.name}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.8s ease' }}
                  className="group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-gold-500 text-white text-xs px-3 py-1 tracking-wider">
                  {room.price}/night
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-gold-500 tracking-wider uppercase">{room.size}</span>
                  <span className="text-charcoal-300">•</span>
                  <span className="text-xs text-charcoal-400">King Bed</span>
                </div>
                <h3 className="font-serif text-xl text-charcoal-800 mb-3">{room.name}</h3>
                <p className="text-charcoal-500 text-sm leading-relaxed mb-6">{room.desc}</p>
                <a
                  href="#booking"
                  className="text-xs tracking-[0.2em] uppercase text-gold-500 border-b border-gold-400 pb-1 hover:text-gold-600 transition-colors"
                >
                  Reserve This Suite
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Parallax Amenities Section ────────────────────────────────────────────────
function Amenities() {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useFadeUp(ref);

  useEffect(() => {
    if (!bgRef.current) return;
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: bgRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  const amenities = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          <circle cx="12" cy="9" r="2.5"/>
        </svg>
      ),
      title: 'Azure Spa',
      desc: '8,000 sq ft of serenity. Signature rituals, hydrotherapy pools, and thermal suites.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"/>
        </svg>
      ),
      title: 'Michelin Dining',
      desc: 'Three Michelin-starred restaurants curated by world-renowned chefs.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M3 15c0 1.1.9 2 2 2h14a2 2 0 002-2M5 15V5a2 2 0 012-2h10a2 2 0 012 2v10M12 3v4"/>
        </svg>
      ),
      title: 'Private Beach',
      desc: '300 meters of pristine coastline exclusively for our guests.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <rect x="2" y="7" width="20" height="14" rx="2"/>
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
          <path d="M12 12v4M8 12v4M16 12v4"/>
        </svg>
      ),
      title: 'Infinity Pools',
      desc: 'Three climate-controlled infinity pools overlooking the ocean.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <circle cx="12" cy="8" r="5"/>
          <path d="M3 21v-2a7 7 0 0114 0v2"/>
        </svg>
      ),
      title: 'Concierge',
      desc: 'Bespoke experiences: yacht charters, private tours, and more.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Golf Course',
      desc: '18-hole championship course designed by Jack Nicklaus.',
    },
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="experiences">
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{ y: 0 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=85"
          alt="Spa"
          fill
          style={{ objectFit: 'cover' }}
        />
        <div className="absolute inset-0 bg-charcoal-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p
            data-fade-up
            className="text-gold-400 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            World-Class Facilities
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-white mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Amenities & Experiences
          </h2>
          <div
            className="gold-line mx-auto"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((a, i) => (
            <div
              key={a.title}
              className="amenity-icon text-center p-8 border border-white/10 hover:border-gold-400/50 transition-colors duration-300"
              data-fade-up
              style={{ opacity: 0, transform: 'translateY(50px)', transitionDelay: `${i * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 text-gold-400 mb-5">
                {a.icon}
              </div>
              <h3 className="font-serif text-lg text-white mb-3">{a.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Dining Section ───────────────────────────────────────────────────────────
function Dining() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="py-32 px-6 bg-white" id="dining">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p
            data-fade-up
            className="text-gold-500 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Culinary Excellence
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-charcoal-800 mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Dining Experiences
          </h2>
          <div
            className="gold-line mx-auto mb-6"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
          <p
            data-fade-up
            className="text-charcoal-500 max-w-lg mx-auto text-sm leading-relaxed"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Three distinct venues, one shared obsession: creating unforgettable moments
            through extraordinary cuisine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "L'Eau Bleue",
              stars: '★★★',
              cuisine: 'Contemporary French',
              desc: 'Three Michelin stars. Executive Chef Pierre Moreau crafts seasonal tasting menus that redefine coastal French gastronomy.',
              img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85',
              price: '$380 per person',
            },
            {
              name: 'Umami Tokyo',
              stars: '★★',
              cuisine: 'Modern Japanese',
              desc: 'Two Michelin stars. An omakase journey through Japan\'s finest ingredients, led by Chef Kenji Tanaka.',
              img: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600&q=85',
              price: '$220 per person',
            },
            {
              name: 'La Terrasse',
              stars: '★',
              cuisine: 'Mediterranean',
              desc: 'One Michelin star. Alfresco dining with panoramic sea views, celebrating local producers and seasonal ingredients.',
              img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=85',
              price: '$140 per person',
            },
          ].map((r, i) => (
            <div
              key={r.name}
              className="relative h-96 overflow-hidden group"
              data-fade-up
              style={{ opacity: 0, transform: 'translateY(50px)', transitionDelay: `${i * 0.15}s` }}
            >
              <Image src={r.img} alt={r.name} fill style={{ objectFit: 'cover', transition: 'transform 0.8s ease' }} className="group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold-400 text-xs tracking-widest mb-1">{r.stars}</p>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-2">{r.cuisine}</p>
                <h3 className="font-serif text-xl text-white mb-2">{r.name}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-3">{r.desc}</p>
                <p className="text-gold-300 text-xs tracking-wider">{r.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Booking Widget ───────────────────────────────────────────────────────────
function Booking() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="py-32 px-6 bg-cream-200" id="booking">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p
            data-fade-up
            className="text-gold-500 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Begin Your Journey
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-charcoal-800 mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Reserve Your Stay
          </h2>
          <div
            className="gold-line mx-auto"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
        </div>

        <div
          className="bg-white p-8 md:p-12 shadow-xl border border-cream-300"
          data-fade-up
          style={{ opacity: 0, transform: 'translateY(50px)' }}
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: 'Full Name', type: 'text', placeholder: 'Your full name' },
              { label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
              { label: 'Check-In Date', type: 'date', placeholder: '' },
              { label: 'Check-Out Date', type: 'date', placeholder: '' },
              { label: 'Guests', type: 'select', placeholder: '2 Guests', options: ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests'] },
              { label: 'Suite Preference', type: 'select', placeholder: 'Any Suite', options: ['Ocean View Suite', 'Grand Royal Suite', 'Azure Penthouse', 'Any Suite'] },
            ].map((field) => (
              <div key={field.label} className="flex flex-col">
                <label className="text-xs tracking-[0.15em] uppercase text-charcoal-400 mb-2">
                  {field.label}
                </label>
                {field.type === 'select' ? (
                  <select className="booking-input px-4 py-3 text-sm text-charcoal-700 rounded-sm appearance-none cursor-pointer">
                    <option value="">{field.placeholder}</option>
                    {field.options?.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="booking-input px-4 py-3 text-sm text-charcoal-700 rounded-sm"
                  />
                )}
              </div>
            ))}

            <div className="md:col-span-2">
              <label className="text-xs tracking-[0.15em] uppercase text-charcoal-400 mb-2 block">
                Special Requests
              </label>
              <textarea
                placeholder="Late check-in, dietary requirements, anniversary celebration..."
                rows={3}
                className="booking-input w-full px-4 py-3 text-sm text-charcoal-700 rounded-sm resize-none"
              />
            </div>

            <div className="md:col-span-2 flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto bg-gold-500 text-white px-10 py-4 text-xs tracking-[0.25em] uppercase hover:bg-gold-600 transition-colors duration-300"
              >
                Check Availability
              </button>
              <p className="text-charcoal-400 text-xs text-center sm:text-left">
                Our concierge team responds within 2 hours.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  useFadeUp(ref);

  const reviews = [
    {
      quote: 'An absolute masterpiece of hospitality. Every moment felt like a dream. The Grand Azure sets a new standard for luxury.',
      author: 'Alexandra M.',
      title: 'Travel Correspondent, Condé Nast',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    },
    {
      quote: "We've stayed at hundreds of luxury hotels worldwide. Nothing compares. The attention to detail here is simply extraordinary.",
      author: 'James & Catherine W.',
      title: 'Honeymoon — June 2025',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    },
    {
      quote: 'The Azure Penthouse experience is beyond words. Our private chef prepared a bespoke dinner on the rooftop with sunset views.',
      author: 'Robert L.',
      title: 'Forbes 30 Under 30',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    },
  ];

  return (
    <section ref={ref} className="py-32 px-6 bg-charcoal-800" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p
            data-fade-up
            className="text-gold-400 tracking-[0.3em] uppercase text-xs mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Guest Stories
          </p>
          <h2
            data-fade-up
            className="font-serif text-4xl md:text-5xl text-white mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          >
            Words From Our Guests
          </h2>
          <div
            className="gold-line mx-auto"
            data-fade-up
            style={{ opacity: 0, transform: 'translateY(50px)' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={r.author}
              className="p-8 border border-white/10 hover:border-gold-400/40 transition-colors duration-300"
              data-fade-up
              style={{ opacity: 0, transform: 'translateY(50px)', transitionDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} viewBox="0 0 20 20" fill="#D4A84B" className="w-4 h-4">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-8 font-light italic">"{r.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 overflow-hidden">
                  <Image src={r.img} alt={r.author} fill style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{r.author}</p>
                  <p className="text-gold-400 text-xs">{r.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 border border-gold-400 flex items-center justify-center">
                <span className="text-gold-400 text-sm font-serif">GA</span>
              </div>
              <span className="text-sm tracking-[0.3em] uppercase">The Grand Azure</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Azure Coast, Paradise Bay, PB 2847<br />
              Tel: +1 (555) 924-7000<br />
              reservations@grandazure.com
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'Twitter'].map((s) => (
                <a key={s} href="#" className="text-white/40 hover:text-gold-400 text-xs tracking-wider uppercase transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>
          {[
            {
              title: 'Experience',
              links: ['Rooms & Suites', 'Spa & Wellness', 'Dining', 'Events', 'Concierge'],
            },
            {
              title: 'Discover',
              links: ['About Us', 'Press', 'Careers', 'Privacy Policy', 'Terms of Service'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-gold-400 text-xs tracking-[0.3em] uppercase mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/50 text-sm hover:text-gold-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            © 2026 The Grand Azure. All rights reserved.
          </p>
          <p className="text-white/30 text-xs tracking-wide">
            A Five-Star Luxury Experience
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Navbar scroll effect ──────────────────────────────────────────────────────
function useNavbarEffect() {
  useEffect(() => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 80) {
        nav.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm');
        nav.classList.remove('text-white');
      } else {
        nav.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm');
        nav.classList.add('text-white');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lenis smooth scroll
    let lenis: any;
    (async () => {
      try {
        const Lenis = (await import('@studio-freight/lenis')).default;
        lenis = new Lenis({
          lerp: 0.08,
          smoothWheel: true,
        });
        const raf = (time: number) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      } catch (e) {
        // Lenis import failed, continue without smooth scroll
      }
    })();

    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  useNavbarEffect();

  return (
    <main ref={mainRef} className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Dining />
      <Booking />
      <Testimonials />
      <Footer />
    </main>
  );
}