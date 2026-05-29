import { useRef, useState, useEffect, type MouseEvent } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Mail, Star, Paperclip, Github, Instagram, User } from 'lucide-react';
import art1 from '../../images/works/arts/art1.jpg';
import art2 from '../../images/works/arts/art2.jpg';
import art3 from '../../images/works/arts/art3.jpg';
import art4 from '../../images/works/arts/art4.jpg';
import art5 from '../../images/works/arts/art5.jpg';
import art6 from '../../images/works/arts/art6.jpg';
import art7 from '../../images/works/arts/art7.png';
import art8 from '../../images/works/arts/art8.jpg';
import formal from '../../images/myimage/formal.jpg';
import resumePdf from '../../images/resume/RESUME_LEGASPI.pdf';

const navigationSections = [
  { id: 'home', label: 'HOME', shortLabel: 'HOME' },
  { id: 'about', label: 'ABOUT', shortLabel: 'ABOUT' },
  { id: 'works', label: 'WORKS', shortLabel: 'WORKS' },
  { id: 'archive', label: 'ARCHIVE', shortLabel: 'ARCHIVE' },
  { id: 'skills', label: 'SKILLS', shortLabel: 'SKILLS' },
  { id: 'contact', label: 'CONTACT', shortLabel: 'CONTACT' }
] as const;

// Reusable Punched Binder Holes Component - Realistic Construction
function BinderHoles() {
  return (
    <div className="binder-holes absolute left-0 top-0 h-full w-16 pointer-events-none" aria-hidden="true">
      <div className="binder-spine-shadow" />
      <div
        className="binder-edge absolute left-0 top-0 h-full w-2 rounded-l-xl"
        style={{
          background: 'linear-gradient(to right, #D8D0B8 0%, #E2D8C0 60%, #EBE1C8 100%)',
          boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.18), inset 1px 0 1px rgba(255,255,255,0.25)',
          zIndex: 40
        }}
      />

      {/* Paper left margin area with subtle gradient */}
      <div
        className="binder-paper-margin absolute left-0 top-0 h-full w-14"
        style={{ zIndex: 40 }}
      >
        <div className="binder-red-line" />
        <div className="binder-holes-track">
          {Array.from({ length: 6 }).map((_, index) => (
            <span className="binder-hole" key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    setActiveSection(id);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    scrollToSection(id);
  };

  useEffect(() => {
    const observedSections = navigationSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!observedSections.length || !('IntersectionObserver' in window)) {
      return;
    }

    const visibleSections = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
            entry.target.classList.add('is-visible');
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        const mostVisible = [...visibleSections.entries()].sort((a, b) => b[1] - a[1])[0];
        if (mostVisible) {
          setActiveSection(mostVisible[0]);
        }
      },
      {
        root: null,
        threshold: [0, 0.1, 0.25, 0.4, 0.6],
        rootMargin: '-25% 0px -45% 0px'
      }
    );

    observedSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="scrapbook-app min-h-screen relative overflow-x-hidden"
      style={{
        backgroundColor: '#0E0E0E',
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(26,26,26,0.8) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(26,26,26,0.6) 0%, transparent 50%),
          url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noiseFilter)' opacity='0.03' /%3E%3C/svg%3E")
        `,
        fontFamily: 'var(--font-typewriter)'
      }}
    >
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Star confetti */}
        <div className="absolute top-20 right-32">
          <Star size={16} fill="#F4EA4A" stroke="none" opacity={0.3} />
        </div>
        <div className="absolute top-60 left-40">
          <Star size={12} fill="#89CFF0" stroke="none" opacity={0.2} />
        </div>
        <div className="absolute bottom-40 right-64">
          <Star size={14} fill="#98D8C8" stroke="none" opacity={0.25} />
        </div>
      </div>

      {/* Sticky Navigation Tabs - Enhanced */}
      <div className="scrapbook-tabs fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {navigationSections.map((section, index) => {
          const isActive = activeSection === section.id;

          return (
          <motion.a
            key={section.id}
            href={`#${section.id}`}
            onClick={(event) => handleNavClick(event, section.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`scrapbook-tab px-5 py-3 rounded-l-xl border-2 border-black relative overflow-hidden${isActive ? ' active' : ''}`}
            style={{
              backgroundColor: isActive ? '#F4EA4A' : '#F4F0D8',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: isActive ? 700 : 500,
              letterSpacing: '0.5px'
            }}
            whileHover={{
              x: isActive ? -6 : -4,
              scale: 1.03,
              boxShadow: '0 10px 22px rgba(0,0,0,0.34), inset 0 -2px 4px rgba(0,0,0,0.15)'
            }}
            whileTap={{ scale: 0.98 }}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: isActive ? -4 : 0, opacity: 1 }}
            transition={{
              delay: isActive ? 0 : 0.1 * index,
              duration: 0.26,
              ease: [0.23, 1, 0.32, 1]
            }}
          >
            <span className="tab-active-mark" aria-hidden="true" />
            <span className="tab-label tab-label-full">{section.label}</span>
            <span className="tab-label tab-label-short" aria-hidden="true">{section.shortLabel}</span>
          </motion.a>
          );
        })}
      </div>

      {/* Binder Spine Behind Rings - Dark fabric background */}
      <div className="binder-spine fixed left-0 top-0 h-full w-20 z-30" style={{
        background: 'linear-gradient(to right, #060606 0%, #0E0E0E 30%, #1A1A1A 70%, #242424 100%)',
        boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.9), 6px 0 16px rgba(0,0,0,0.5)'
      }}>
        {/* Fabric/leather texture */}
        <div className="absolute inset-0 opacity-25" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fabric'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' /%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23fabric)' /%3E%3C/svg%3E")`
        }} />

        {/* Spine edge highlight */}
        <div className="absolute right-0 top-0 h-full w-[2px]" style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0.05) 80%, transparent 100%)'
        }} />
      </div>

      {/* Elegant Silver Metal Binder Rings - Premium and Refined */}
      <div className="metal-rings fixed left-0 top-0 h-full flex flex-col justify-evenly py-16 pointer-events-none" style={{ width: '50px' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="metal-ring relative w-[44px] h-16 flex items-center justify-center">

            {/* Soft shadow cast on desk */}
            <div
              className="absolute left-[-2px] top-2 w-[42px] h-[42px] rounded-full blur-lg opacity-40"
              style={{
                background: 'radial-gradient(circle at center, rgba(0,0,0,0.6) 0%, transparent 65%)',
                zIndex: 20
              }}
            />

            {/* Back curved segment (behind paper) - darker silver */}
            <div
              className="absolute left-0 top-0 w-[40px] h-[40px] rounded-full border-[5px]"
              style={{
                borderColor: '#858585',
                background: `
                  radial-gradient(circle at 20% 30%,
                    #9E9E9E 0%,
                    #888888 35%,
                    #7A7A7A 70%,
                    #707070 100%
                  )
                `,
                boxShadow: `
                  inset 4px 4px 8px rgba(0,0,0,0.55),
                  inset -2px -2px 4px rgba(255,255,255,0.08)
                `,
                clipPath: 'ellipse(48% 48% at 22% 50%)',
                zIndex: 25
              }}
            />

            {/* Middle ring segment (inside hole) */}
            <div
              className="absolute left-[16px] top-[3px] w-[6px] h-[34px] rounded-full"
              style={{
                background: 'linear-gradient(to right, #7E7E7E 0%, #9A9A9A 40%, #ABABAB 100%)',
                boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.45)',
                zIndex: 41
              }}
            />

            {/* Front curved segment (in front of paper) - bright silver */}
            <div
              className="absolute left-0 top-0 w-[40px] h-[40px] rounded-full border-[5px]"
              style={{
                borderColor: '#C0C0C0',
                background: `
                  radial-gradient(circle at 72% 28%,
                    #FAFAFA 0%,
                    #E8E8E8 25%,
                    #D0D0D0 50%,
                    #BABABA 80%,
                    #A8A8A8 100%
                  )
                `,
                boxShadow: `
                  0 4px 12px rgba(0,0,0,0.65),
                  inset -4px -4px 8px rgba(0,0,0,0.45),
                  inset 4px 4px 8px rgba(255,255,255,0.85)
                `,
                clipPath: 'ellipse(48% 48% at 78% 50%)',
                zIndex: 60
              }}
            />

            {/* Primary bright highlight */}
            <div
              className="absolute left-[23px] top-[7px] w-3 h-10 rounded-full"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.6) 35%, rgba(255,255,255,0.2) 70%, transparent 100%)',
                filter: 'blur(1.5px)',
                zIndex: 61
              }}
            />

            {/* Edge shimmer detail */}
            <div
              className="absolute left-[26px] top-[24px] w-1.5 h-5 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.7)',
                filter: 'blur(1px)',
                zIndex: 61
              }}
            />

            {/* Subtle reflection on back segment */}
            <div
              className="absolute left-[6px] top-[9px] w-2 h-8 rounded-full"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, transparent 100%)',
                filter: 'blur(1px)',
                zIndex: 26
              }}
            />

            {/* Shadow on paper surface */}
            <div
              className="absolute left-[15px] top-0 w-8 h-[40px] rounded-full opacity-30"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, transparent 55%)',
                filter: 'blur(2.5px)',
                zIndex: 39
              }}
            />

            {/* Contact shadow at ring-paper intersection */}
            <div
              className="absolute left-[12px] top-[3px] w-6 h-[34px]"
              style={{
                background: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 45%, transparent 100%)',
                filter: 'blur(1.5px)',
                zIndex: 39
              }}
            />

            {/* Subtle lift shadow (ring slightly elevated from paper) */}
            <div
              className="absolute left-[18px] top-[1px] w-4 h-[38px] rounded-full opacity-20"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, transparent 50%)',
                filter: 'blur(2px)',
                zIndex: 39
              }}
            />
          </div>
        ))}
      </div>

      {/* Main Content - positioned to align with binder rings */}
      <div className="binder-content ml-12 px-12 py-20">
        <HeroSection />
        <AboutSection />
        <FeaturedWorksSection />
        <WorkArchiveSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="home" className="scrapbook-section hero-section min-h-screen flex items-center justify-center py-16">
      {/* Layered background pages */}
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 28 }}>
        <motion.div
          className="page-shadow page-shadow-back w-full max-w-6xl h-[800px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(-8px) rotate(-0.5deg)',
            zIndex: 28
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.1 }}
        />
        <motion.div
          className="page-shadow page-shadow-front absolute w-full max-w-6xl h-[800px] rounded-xl"
          style={{
            backgroundColor: '#E8DEC0',
            boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
            transform: 'translateY(6px) translateX(-4px) rotate(-0.3deg)',
            zIndex: 29
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.2 }}
        />
      </div>

      <motion.div
        className="binder-page hero-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '5.5rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")
          `,
          boxShadow: `
            0 20px 60px rgba(0,0,0,0.35),
            0 0 0 1px rgba(0,0,0,0.05),
            inset 0 1px 0 rgba(255,255,255,0.3)
          `,
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: 1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number and Metadata */}
        <div className="page-meta absolute top-8 right-8 text-right space-y-1">
          <div className="text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
            PAGE 001
          </div>
          <div className="text-[10px]" style={{ color: '#999', fontFamily: 'var(--font-mono)' }}>
            ARCHIVE 2026
          </div>
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        <div className="hero-grid grid grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="hero-copy space-y-8">
            {/* Title with Enhanced Highlight */}
            <motion.div
              className="hero-title-wrap relative mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {/* Realistic highlighter stroke */}
              <svg
                className="highlight-stroke absolute -left-3 -top-4 w-full h-full pointer-events-none"
                style={{ zIndex: 0 }}
                viewBox="0 0 600 200"
              >
                <motion.path
                  d="M10,100 Q150,85 300,95 T590,100"
                  stroke="#F4EA4A"
                  strokeWidth="85"
                  fill="none"
                  opacity="0.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                />
              </svg>
              <h1
                className="hidden md:block hero-name relative z-10 text-[5.5rem] leading-[0.95]"
                style={{ fontFamily: 'var(--font-handwritten)', color: '#111111' }}
              >
                Andrian <span className="hero-last-name">Legaspi</span>
              </h1>

              {/* Mobile compact header: name + small polaroid beside each other */}
              <div className="hero-mobile-header md:hidden flex items-center justify-between gap-3" style={{ alignItems: 'center' }}>
                <div className="name-block flex-1 min-w-0">
                  <h1
                    className="hero-name-mobile" 
                    style={{
                      fontFamily: 'var(--font-handwritten)',
                      color: '#111111',
                      fontSize: 'clamp(28px, 8vw, 36px)',
                      lineHeight: 1,
                      margin: 0,
                      wordBreak: 'break-word'
                    }}
                  >
                    Andrian <span className="hero-last-name">Legaspi</span>
                  </h1>
                </div>

                <div className="mobile-polaroid" style={{ width: 'clamp(105px, 32vw, 150px)', maxWidth: '42%', transform: 'rotate(3deg)' }}>
                  <div style={{ background: 'white', padding: '6px', border: '3px solid #fff', boxShadow: '0 6px 16px rgba(0,0,0,0.15)', overflow: 'hidden' }}>
                    <img src={formal} alt="Andrian portrait" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Subtitle Capsule */}
            <motion.div
              className="role-capsule inline-block px-5 py-2.5 border-2 rounded-full"
              style={{
                borderColor: '#111111',
                backgroundColor: 'white',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.5px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              CREATIVE DESIGNER / WEB DEVELOPER / VISUAL STORYTELLER
            </motion.div>

            {/* Hero Paragraph with better spacing */}
            <motion.div
              className="hero-intro space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p
                className="body-copy text-base leading-[1.75]"
                style={{ color: '#242424' }}
              >
                A curated collection of my{' '}
                <span className="relative inline-block mx-1">
                  <span
                    className="absolute inset-0 -rotate-1 rounded-sm"
                    style={{ backgroundColor: '#F4EA4A', opacity: 0.35, transform: 'scaleX(1.05)' }}
                  />
                  <span className="relative font-bold">digital works</span>
                </span>
                ,{' '}
                <span className="relative inline-block mx-1">
                  <span
                    className="absolute inset-0 rotate-1 rounded-sm"
                    style={{ backgroundColor: '#F4EA4A', opacity: 0.35, transform: 'scaleX(1.05)' }}
                  />
                  <span className="relative font-bold">design experiments</span>
                </span>
                , visual systems, and creative ideas — arranged like pages from my personal{' '}
                <span className="relative inline-block mx-1">
                  <span
                    className="absolute inset-0 -rotate-1 rounded-sm"
                    style={{ backgroundColor: '#F4EA4A', opacity: 0.35, transform: 'scaleX(1.05)' }}
                  />
                  <span className="relative font-bold">creative archive</span>
                </span>
                .
              </p>

              {/* Handwritten side note */}
              <motion.p
                className="text-sm italic pl-4 border-l-2"
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  color: '#6B6B6B',
                  borderColor: '#F4EA4A'
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                collected ideas, visuals, and experiments
              </motion.p>
            </motion.div>

            {/* Enhanced Buttons */}
            <div className="hero-actions flex gap-4 pt-2">
              <motion.button
                type="button"
                className="scrapbook-button px-7 py-3.5 border-[3px] border-black rounded-xl flex items-center gap-2 relative overflow-hidden"
                style={{
                  backgroundColor: '#F4EA4A',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(244,234,74,0.3), 0 2px 4px rgba(0,0,0,0.2)'
                }}
                whileHover={{
                  y: -8,
                  rotate: -2,
                  boxShadow: '0 12px 28px rgba(244,234,74,0.4), 0 6px 12px rgba(0,0,0,0.3)'
                }}
                whileTap={{ scale: 0.96, y: -4 }}
                onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                <span>VIEW MY WORKS</span>
                <motion.div whileHover={{ x: 4 }}>
                  <ArrowRight size={16} />
                </motion.div>
              </motion.button>

              <motion.button
                type="button"
                className="scrapbook-button px-7 py-3.5 border-[3px] border-black rounded-xl"
                style={{
                  backgroundColor: '#FEFEFE',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
                whileHover={{
                  y: -8,
                  rotate: 2,
                  boxShadow: '0 12px 28px rgba(0,0,0,0.25)'
                }}
                whileTap={{ scale: 0.96, y: -4 }}
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                ABOUT ME
              </motion.button>
            </div>
          </div>

          {/* Right Side - Polaroid with Placeholder Portrait - Enhanced */}
          <motion.div
            className="polaroid-wrap relative hidden md:block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 100 }}
          >
            {/* Decorative tape piece on top */}
            <div
              className="paper-tape polaroid-tape absolute -top-3 right-8 w-20 h-9 rounded-sm z-10 rotate-12"
              style={{
                background: 'rgba(255,255,255,0.5)',
                backdropFilter: 'blur(2px)',
                boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.6), 0 2px 4px rgba(0,0,0,0.1)',
                borderLeft: '1px solid rgba(200,200,200,0.6)',
                borderRight: '1px solid rgba(200,200,200,0.6)'
              }}
            />

            <motion.div
              className="polaroid-card bg-white p-5 shadow-2xl rotate-3 relative"
              style={{
                boxShadow: '0 16px 50px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.08)'
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ rotate: 5, y: -14, boxShadow: '0 22px 60px rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.25)', transition: { duration: 0.3 } }}
            >
              {/* Neutral Portrait Placeholder */}
              <div
                className="portrait-frame w-full h-96 flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundColor: '#E8E8E8',
                  backgroundImage: `
                    radial-gradient(circle at 30% 30%, rgba(244,234,74,0.1) 0%, transparent 50%),
                    linear-gradient(135deg, #F0F0F0 0%, #E0E0E0 100%)
                  `
                }}
              >
                {/* Portrait image (local) */}
                <div className="relative flex items-center justify-center">
                  <img
                    src={formal}
                    alt="Archive portrait"
                    className="portrait-img"
                    style={{
                      width: 320,
                      height: 360,
                      objectFit: 'cover',
                      position: 'relative',
                      border: '4px solid white',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                      zIndex: 50
                    }}
                  />
                </div>

                {/* Decorative frame overlay */}
                <div className="absolute inset-0 border-2 border-dashed border-gray-300 m-4" />
              </div>

              <p
                className="mt-5 text-center text-lg"
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  color: '#242424'
                }}
              >
                archive portrait / 2026
              </p>

              {/* Small label */}
              <div
                className="absolute -bottom-2 -right-2 px-2 py-1 border-2 border-black bg-yellow-100 text-[9px] rotate-6"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ARCHIVE PORTRAIT
              </div>
            </motion.div>

            {/* Paper Clip */}
            <motion.div
              className="absolute -top-6 right-16 z-20"
              animate={{ rotate: [0, -8, 5, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Paperclip size={36} strokeWidth={2} style={{ color: '#A0A0A0', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
            </motion.div>

            {/* Star Sticker */}
            <motion.div
              className="absolute -bottom-6 -left-6"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            >
              <Star size={32} fill="#F4EA4A" stroke="#111111" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.2))' }} />
            </motion.div>

            {/* Handwritten arrow */}
            <motion.div
              className="absolute top-10 -left-16"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 0.6, pathLength: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
                <motion.path
                  d="M5,10 Q20,30 15,50 T10,70"
                  stroke="#242424"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                />
                <path d="M10,70 L8,62 L15,68 Z" fill="#242424" />
              </svg>
            </motion.div>

            {/* Additional star */}
            <motion.div
              className="absolute top-16 -right-8"
              animate={{ rotate: [0, -360] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <Star size={20} fill="#89CFF0" stroke="#111111" strokeWidth={2} opacity={0.8} />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Labels */}
        <div className="page-bottom-labels absolute bottom-8 left-8 flex gap-3">
          <div
            className="px-4 py-1.5 border-2 border-black bg-white text-xs rotate-[-1deg]"
            style={{
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
            }}
          >
            DESIGN + CODE
          </div>
          <div
            className="px-4 py-1.5 border-2 border-black text-xs rotate-[2deg]"
            style={{
              fontFamily: 'var(--font-mono)',
              backgroundColor: '#98D8C8',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
            }}
          >
            PERSONAL COLLECTION
          </div>
        </div>

        {/* Folded corner */}
        <div className="folded-corner absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div
            className="absolute top-0 right-0 w-24 h-24 origin-top-right rotate-45"
            style={{
              background: 'linear-gradient(135deg, #E8DEC0 0%, #DDD3B8 100%)',
              boxShadow: '-2px 2px 4px rgba(0,0,0,0.15)'
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <section id="about" className="scrapbook-section about-section min-h-screen flex items-center justify-center py-16" ref={ref}>
      {/* Layered pages */}
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 28 }}>
        <motion.div
          className="page-shadow w-full max-w-6xl h-[900px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(8px) rotate(0.5deg)',
            zIndex: 28
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
          transition={{ delay: 0.1 }}
        />
      </div>

      <motion.div
        className="binder-page about-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '6rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.3)',
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: -1 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number and Metadata */}
        <div className="page-meta absolute top-8 right-8 text-right space-y-1">
          <div className="text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
            PAGE 002 / ABOUT
          </div>
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        {/* Title */}
        <motion.div
          className="section-label mb-10 inline-block px-5 py-2.5 border-2 border-black"
          style={{
            backgroundColor: 'white',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '1px',
            boxShadow: '0 3px 10px rgba(0,0,0,0.12)'
          }}
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          ABOUT ME
        </motion.div>

        {/* Main Headline with Enhanced Highlight */}
        <motion.h2
          className="section-heading text-5xl mb-12 relative inline-block max-w-3xl"
          style={{ fontFamily: 'var(--font-handwritten)', color: '#111111', lineHeight: 1.3 }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          <svg
            className="absolute -left-2 -top-2 w-full h-full pointer-events-none"
            viewBox="0 0 800 150"
            style={{ zIndex: 0 }}
          >
            <motion.path
              d="M10,75 Q200,65 400,75 T790,75"
              stroke="#F4EA4A"
              strokeWidth="75"
              fill="none"
              opacity="0.35"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ delay: 0.6, duration: 1.2 }}
            />
          </svg>
          <span className="relative">Designing digital experiences with personality</span>
        </motion.h2>

        <div className="about-grid grid grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-7">
            <motion.p
              className="body-copy text-base leading-relaxed"
              style={{ color: '#242424' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              I'm a creative person who enjoys building{' '}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-yellow-300" style={{ opacity: 0.4 }} />
                <span className="relative font-bold">beautiful digital experiences</span>
              </span>{' '}
              through design,{' '}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-yellow-300" style={{ opacity: 0.4 }} />
                <span className="relative font-bold">storytelling</span>
              </span>
              , and technology. My work focuses on clean layouts, meaningful visuals,{' '}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-yellow-300" style={{ opacity: 0.4 }} />
                <span className="relative font-bold">smooth interactions</span>
              </span>
              , and{' '}
              <span className="relative inline-block">
                <span className="absolute inset-0 bg-yellow-300" style={{ opacity: 0.4 }} />
                <span className="relative font-bold">memorable details</span>
              </span>
              .
            </motion.p>

            {/* Profile Info Sheet */}
            <motion.div
              className="profile-card relative p-7 border-[3px] border-black bg-white"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.6)',
                lineHeight: 1.8
              }}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              {/* Small handwritten note */}
              <div
                className="absolute -right-3 -top-7 px-2 py-1 text-xs rotate-3"
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  color: '#6B6B6B'
                }}
              >
                ↓ portfolio bio
              </div>
              <div className="space-y-3">
                <div><strong className="font-bold">NAME:</strong> Andrian Legaspi</div>
                <div><strong className="font-bold">ROLE:</strong> Creative Designer / Web Developer</div>
                <div><strong className="font-bold">LOCATION:</strong> Philippines</div>
                <div><strong className="font-bold">STYLE:</strong> Cinematic, clean, expressive</div>
                <div><strong className="font-bold">FOCUS:</strong> Websites, portfolios, visual systems</div>
                <div>
                  <strong className="font-bold">STATUS:</strong>{' '}
                  <span className="inline-block px-3 py-1 ml-2 border border-black" style={{ backgroundColor: '#98D8C8' }}>
                    Open for creative projects
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Note Cards */}
          <div className="note-stack space-y-9">
            {[
              { title: 'VISUAL DESIGN', text: 'Creating layouts, graphics, and polished visual systems.', delay: 1.0, rotation: 2 },
              { title: 'WEB DESIGN', text: 'Designing responsive websites with structure, clarity, and personality.', delay: 1.2, rotation: -1 },
              { title: 'CREATIVE DIRECTION', text: 'Building visual concepts, moods, and stories that feel memorable.', delay: 1.4, rotation: 1 }
            ].map((card, index) => (
              <motion.div
                key={index}
                className="note-card relative p-7 bg-white border-[3px] border-black"
                style={{
                  rotate: `${card.rotation}deg`,
                  boxShadow: `0 10px 30px rgba(0,0,0,0.28),
                              0 4px 8px rgba(0,0,0,0.15),
                              inset 0 1px 0 rgba(255,255,255,0.6)`
                }}
                initial={{ opacity: 0, x: 40, rotate: card.rotation + 15 }}
                animate={isInView ? { opacity: 1, x: 0, rotate: card.rotation } : {}}
                transition={{ delay: card.delay, type: 'spring', stiffness: 100 }}
                whileHover={{
                  y: -12,
                  rotate: card.rotation + 5,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.38), 0 8px 16px rgba(0,0,0,0.2)',
                  transition: { duration: 0.3 }
                }}
              >
                {/* Paper edge shadow */}
                <div
                  className="absolute -left-1 top-1 w-full h-full border-[3px] border-black rounded-sm -z-10"
                  style={{
                    backgroundColor: '#E8E8E8',
                    transform: `rotate(${card.rotation * 0.3}deg)`
                  }}
                />

                {/* Realistic Tape with enhanced texture */}
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-9 rounded-sm"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.45)',
                    backdropFilter: 'blur(2px)',
                    boxShadow: `inset 0 2px 3px rgba(255,255,255,0.6),
                                inset 0 -1px 2px rgba(0,0,0,0.08),
                                0 3px 6px rgba(0,0,0,0.12)`,
                    borderLeft: '1.5px solid rgba(200,200,200,0.65)',
                    borderRight: '1.5px solid rgba(200,200,200,0.65)',
                    backgroundImage: `linear-gradient(90deg,
                                      transparent 0%,
                                      rgba(255,255,255,0.3) 50%,
                                      transparent 100%)`
                  }}
                />

                <h3 className="text-sm mb-3 relative inline-block" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  <span
                    className="absolute inset-0 rounded-sm"
                    style={{ backgroundColor: '#F4EA4A', opacity: 0.4, transform: 'scaleX(1.1)' }}
                  />
                  <span className="relative">{card.title}</span>
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#242424' }}>
                  {card.text}
                </p>

                {/* Small star decoration */}
                {index === 1 && (
                  <div className="absolute -bottom-2 -right-2">
                    <Star size={18} fill="#89CFF0" stroke="#111111" strokeWidth={2} />
                  </div>
                )}

                {/* Paper corner fold on first card */}
                {index === 0 && (
                  <div className="absolute -bottom-1 -right-1 w-0 h-0"
                       style={{
                         borderStyle: 'solid',
                         borderWidth: '0 0 20px 20px',
                         borderColor: 'transparent transparent #E8E8E8 transparent',
                         filter: 'drop-shadow(-1px -1px 2px rgba(0,0,0,0.15))'
                       }} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function FeaturedWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  const systemsImages = [
    new URL('../../images/works/systems/system1.png', import.meta.url).href,
    new URL('../../images/works/systems/system2.png', import.meta.url).href,
    new URL('../../images/works/systems/system3.png', import.meta.url).href,
    new URL('../../images/works/systems/system4.png', import.meta.url).href,
    new URL('../../images/works/systems/system5.jpg', import.meta.url).href,
    new URL('../../images/works/systems/system6.png', import.meta.url).href,
  ];

  const projects = [
    {
      number: '01',
      title: 'NUTRIWATCH',
      category: 'Capstone Project',
      description: 'A calorie-focused food monitoring system designed to support smarter meal tracking and wellness decisions.',
      image: systemsImages[0],
      fit: 'cover'
    },
    {
      number: '02',
      title: 'REXONA LIBRARY',
      category: 'Full-Stack Library System',
      description: 'A complete library management website with frontend and backend features for organizing books, users, and records.',
      image: systemsImages[1],
      fit: 'cover'
    },
    {
      number: '03',
      title: 'HUWAG KA MAGPAPAGABI',
      category: '3D Horror Game',
      description: 'A dark 3D horror experience built around suspense, atmosphere, and survival-driven exploration.',
      image: systemsImages[2],
      fit: 'contain'
    },
    {
      number: '04',
      title: 'USER INTERFACE',
      category: 'Horror Game Interface',
      description: 'A horror-themed game interface focused on mood, clarity, and immersive visual direction.',
      image: systemsImages[3],
      fit: 'contain'
    },
    {
      number: '05',
      title: 'LILIM',
      category: 'Suspense Game',
      description: 'A suspense-driven game concept with cinematic tension, eerie visuals, and atmospheric storytelling.',
      image: systemsImages[4],
      fit: 'contain'
    },
    {
      number: '06',
      title: 'SENTRA',
      category: 'Full-Stack Survey System',
      description: 'A complete survey website and system with implemented frontend and backend functionality for collecting and managing responses.',
      image: systemsImages[5],
      fit: 'cover'
    }
  ];

  return (
    <section id="works" className="scrapbook-section works-section min-h-screen flex items-center justify-center py-16" ref={ref}>
      {/* Layered pages */}
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 28 }}>
        <motion.div
          className="page-shadow w-full max-w-6xl h-[1100px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(-8px) rotate(-0.5deg)',
            zIndex: 28
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
        />
      </div>

      <motion.div
        className="binder-page works-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '6rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.3)',
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: 1 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number */}
        <div className="page-meta absolute top-8 right-8 text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
          PAGE 003 / WORKS
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        {/* Title */}
        <div className="section-title-wrap relative mb-8 inline-block">
          <motion.div
            className="section-label px-5 py-2.5 border-[2.5px] border-black"
            style={{
              backgroundColor: 'white',
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '1px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            FEATURED WORKS
          </motion.div>

          {/* Small handwritten arrow */}
          <div
            className="absolute -right-12 top-1 text-2xl"
            style={{ fontFamily: 'var(--font-handwritten)', color: '#6B6B6B' }}
          >
            →
          </div>
        </div>

        <motion.p
          className="section-intro mb-14 text-lg max-w-2xl"
          style={{ fontFamily: 'var(--font-handwritten)', color: '#242424', lineHeight: 1.6 }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          Selected projects and experiments from my creative archive.
        </motion.p>

        {/* Projects Grid - Asymmetric Layout */}
        <div className="projects-grid grid grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card relative bg-white border-[3px] border-black p-9"
              style={{
                boxShadow: `0 12px 36px rgba(0,0,0,0.28),
                            0 4px 10px rgba(0,0,0,0.15),
                            inset 0 1px 0 rgba(255,255,255,0.7)`
              }}
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -2 : 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.15, type: 'spring', stiffness: 80 }}
                whileHover={{
                  y: -12,
                  rotate: 0,
                  boxShadow: '0 28px 60px rgba(0,0,0,0.38), 0 10px 20px rgba(0,0,0,0.2)',
                  transition: { duration: 0.32, ease: [0.23, 1, 0.32, 1] }
                }}
            >
              {/* Enhanced Tape Corners with better realism */}
              <div
                className="paper-tape project-tape project-tape-left absolute -top-4 -left-4 w-24 h-11 rotate-45 rounded-sm"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.5)',
                  backdropFilter: 'blur(2.5px)',
                  boxShadow: `inset 0 2px 4px rgba(255,255,255,0.7),
                              inset 0 -1px 2px rgba(0,0,0,0.1),
                              0 3px 8px rgba(0,0,0,0.14),
                              0 1px 2px rgba(0,0,0,0.08)`,
                  borderLeft: '1.5px solid rgba(210,210,210,0.75)',
                  borderRight: '0.5px solid rgba(230,230,230,0.5)',
                  backgroundImage: `linear-gradient(135deg,
                                    rgba(255,255,255,0.4) 0%,
                                    transparent 50%,
                                    rgba(0,0,0,0.03) 100%)`
                }}
              />
              <div
                className="paper-tape project-tape project-tape-right absolute -top-4 -right-4 w-24 h-11 -rotate-45 rounded-sm"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.5)',
                  backdropFilter: 'blur(2.5px)',
                  boxShadow: `inset 0 2px 4px rgba(255,255,255,0.7),
                              inset 0 -1px 2px rgba(0,0,0,0.1),
                              0 3px 8px rgba(0,0,0,0.14),
                              0 1px 2px rgba(0,0,0,0.08)`,
                  borderRight: '1.5px solid rgba(210,210,210,0.75)',
                  borderLeft: '0.5px solid rgba(230,230,230,0.5)',
                  backgroundImage: `linear-gradient(-135deg,
                                    rgba(255,255,255,0.4) 0%,
                                    transparent 50%,
                                    rgba(0,0,0,0.03) 100%)`
                }}
              />

              {/* Placeholder panel until systems images are added */}
              <div
                className="project-image-frame mb-8 overflow-hidden border-[2.5px] border-gray-400 rounded-sm"
                style={{
                  height: 'clamp(190px, 22vw, 250px)',
                  padding: '0.75rem',
                  background: 'linear-gradient(135deg, #e8e0c4 0%, #f7f2df 45%, #ddd3b0 100%)',
                  boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.5),
                              0 4px 12px rgba(0,0,0,0.12)`
                }}
              >
                {project.image ? (
                  <div className="w-full h-full bg-white overflow-hidden border border-black/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full ${project.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                      style={{ display: 'block' }}
                    />
                  </div>
                ) : (
                  <div
                    className="w-full h-full border-2 border-dashed border-black/30 bg-white/80 flex items-center justify-center text-center px-6"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span className="px-4 py-2 border-2 border-black text-[10px] tracking-[0.2em] rotate-[-2deg] bg-white">
                      SYSTEMS IMAGE GOES HERE
                    </span>
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div className="text-[11px] tracking-wider" style={{ fontFamily: 'var(--font-mono)', color: '#6B6B6B' }}>
                  PROJECT {project.number}
                </div>

                <h3 className="project-title text-xl relative inline-block" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  <span
                    className="absolute inset-0 -rotate-1 rounded-sm"
                    style={{ backgroundColor: '#F4EA4A', opacity: 0.45, transform: 'scaleX(1.08)' }}
                  />
                  <span className="relative">{project.title}</span>
                </h3>

                <div className="text-sm font-medium" style={{ color: '#6B6B6B' }}>{project.category}</div>
                <p className="text-sm leading-relaxed" style={{ color: '#242424' }}>{project.description}</p>

                {/* Removed 'VIEW CASE STUDY' button as requested */}
              </div>

              {/* Star Sticker */}
              {index === 0 && (
                <div className="absolute -bottom-4 -right-4">
                  <Star size={36} fill="#F4EA4A" stroke="#111111" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))' }} />
                </div>
              )}

              {/* Additional decorations */}
              {index === 2 && (
                <div className="absolute -top-3 right-12">
                  <Paperclip size={20} style={{ color: '#A0A0A0' }} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function WorkArchiveSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  const archiveItems = [
    { label: 'Experimental Poster', category: 'TYPE PLAY', image: art1 },
    { label: 'Campaign Layout', category: 'PROMO DROP', image: art2 },
    { label: 'Editorial Mockup', category: 'BLOOM BOOK', image: art3 },
    { label: 'Graphic Artwork', category: 'DISTRESS POSTER', image: art4 },
    { label: 'Product Concept', category: 'COFFEE BRAND', image: art5 },
    { label: 'Nature Layout', category: 'ECO INFOGRAPHIC', image: art6 },
    { label: 'Visual Key Art', category: 'GAME TITLE', image: art7 },
    { label: 'Concept Artwork', category: 'CINEMATIC POSTER', image: art8 }
  ];

  return (
    <section id="archive" className="scrapbook-section archive-section min-h-screen flex items-center justify-center py-16" ref={ref}>
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="page-shadow w-full max-w-6xl h-[900px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(8px) rotate(0.5deg)'
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
        />
      </div>

      <motion.div
        className="binder-page archive-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '6rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.3)',
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: -1 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number */}
        <div className="page-meta absolute top-8 right-8 text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
          PAGE 004 / ARCHIVE
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        {/* Title */}
        <motion.div
          className="section-label mb-8 inline-block px-4 py-2 border-2 border-black"
          style={{ backgroundColor: 'white', fontFamily: 'var(--font-mono)', fontSize: '14px' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          WORK ARCHIVE
        </motion.div>

        <motion.p
          className="section-intro mb-12 text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: '#242424' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          More visuals, experiments, and concepts collected as the archive grows.
        </motion.p>

        {/* Archive Grid */}
        <div className="archive-grid grid grid-cols-4 gap-7 mb-10">
          {archiveItems.map((item, index) => (
            <motion.div
              key={index}
              className="archive-card relative bg-white border-[3px] border-black p-5 flex flex-col items-center justify-start"
              style={{
                  minHeight: 'clamp(240px, 28vw, 320px)',
                boxShadow: '0 6px 18px rgba(0,0,0,0.2)'
              }}
              initial={{ opacity: 0, scale: 0.86, rotate: index % 2 === 0 ? -4 : 4 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.08, type: 'spring', stiffness: 120 }}
              whileHover={{
                y: -8,
                rotate: index % 2 === 0 ? 2 : -2,
                boxShadow: '0 18px 42px rgba(0,0,0,0.32)',
                transition: { duration: 0.32, ease: [0.23, 1, 0.32, 1] }
              }}
            >
              {/* Handwritten Number */}
              <div
                className="absolute top-2 left-3 text-3xl"
                style={{ fontFamily: 'var(--font-handwritten)', color: '#B0B0B0' }}
              >
                {index + 1}
              </div>

              {/* Archive thumbnail */}
              <div
                className="w-full mb-4 rounded border border-gray-300 overflow-hidden"
                style={{
                  height: 'clamp(100px, 12vw, 160px)',
                  backgroundColor: '#F8F8F8',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.45)'
                }}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Category Tag */}
              <div
                className="px-3 py-1.5 text-[10px] mb-2 border-2 border-black"
                style={{
                  fontFamily: 'var(--font-mono)',
                  backgroundColor: '#F4EA4A',
                  fontWeight: 600,
                  letterSpacing: '0.5px'
                }}
              >
                {item.category}
              </div>

              {/* Label */}
              <div className="text-center text-xs font-medium px-2" style={{ fontFamily: 'var(--font-mono)', lineHeight: 1.3 }}>
                {item.label}
              </div>

              {/* Tiny date stamp */}
              <div className="absolute bottom-2 right-2 text-[9px] opacity-40" style={{ fontFamily: 'var(--font-mono)' }}>
                '26
              </div>

              {/* Random tape or clip */}
              {index % 3 === 0 && (
                <div
                  className="absolute -top-2 right-6 w-14 h-7 rounded-sm"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.45)',
                    backdropFilter: 'blur(2px)',
                    borderLeft: '1px solid rgba(200,200,200,0.6)'
                  }}
                />
              )}
              {index % 4 === 0 && (
                <div className="absolute -top-3 -right-1">
                  <Paperclip size={18} style={{ color: '#A0A0A0' }} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Side Note */}
        <motion.div
          className="archive-note relative p-6 border-[3px] border-black shadow-lg rotate-1 max-w-lg mx-auto"
          style={{
            backgroundColor: '#FFF9C4',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
          }}
          initial={{ opacity: 0, rotate: 6 }}
          animate={isInView ? { opacity: 1, rotate: 1 } : {}}
          transition={{ delay: 1.4, type: 'spring' }}
          whileHover={{ rotate: -3, y: -6, boxShadow: '0 12px 30px rgba(0,0,0,0.3)' }}
        >
          <p className="text-base italic leading-relaxed" style={{ fontFamily: 'var(--font-handwritten)', color: '#242424' }}>
            Some pieces are polished, some are experimental — all are part of the creative archive.
          </p>
          {/* Pin */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-400 border-2 border-red-600" />
        </motion.div>

        {/* Archive Stamp */}
        <motion.div
          className="archive-stamp absolute bottom-10 right-10 px-5 py-3 border-[5px] border-black rotate-12"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1px',
            backgroundColor: 'rgba(244,240,216,0.9)'
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={isInView ? { opacity: 0.75, scale: 1, rotate: 12 } : {}}
          transition={{ delay: 1.6 }}
        >
          COLLECTION / 2026
        </motion.div>
      </motion.div>
    </section>
  );
}

function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  const technicalSkills = [
    'Graphic Design', 'Web Design', 'UI / UX', 'HTML', 'CSS', 'JavaScript',
    'Responsive Design', 'Prototyping', 'Animation', 'Typography', 'Layout Design'
  ];

  const software = ['Figma', 'Photoshop', 'Illustrator', 'Canva', 'VS Code', 'GitHub'];

  const softSkills = [
    'Creative thinking', 'Attention to detail', 'Fast learner',
    'Visual communication', 'Problem solving', 'Collaboration', 'Adaptability'
  ];

  const skillLevels = [
    { name: 'DESIGN', level: 95 },
    { name: 'FRONTEND', level: 85 },
    { name: 'BRANDING', level: 80 },
    { name: 'MOTION', level: 75 },
    { name: 'UI / UX', level: 90 }
  ];

  const skillTags = [
    'FIGMA', 'WEB DESIGN', 'UI UX', 'TYPOGRAPHY', 'BRANDING', 'LAYOUT',
    'HTML', 'CSS', 'JAVASCRIPT', 'ANIMATION', 'RESPONSIVE', 'PROTOTYPE'
  ];

  return (
    <section id="skills" className="scrapbook-section skills-section min-h-screen flex items-center justify-center py-16" ref={ref}>
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 28 }}>
        <motion.div
          className="page-shadow w-full max-w-6xl h-[1000px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(-8px) rotate(-0.5deg)',
            zIndex: 28
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
        />
      </div>

      <motion.div
        className="binder-page skills-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '6rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.3)',
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: 1 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number */}
        <div className="page-meta absolute top-8 right-8 text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
          PAGE 005 / SKILLS
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        {/* Title */}
        <motion.div
          className="section-label mb-8 inline-block px-4 py-2 border-2 border-black"
          style={{ backgroundColor: 'white', fontFamily: 'var(--font-mono)', fontSize: '14px' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          CREATIVE TOOLKIT
        </motion.div>

        <motion.p
          className="section-intro mb-12 text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: '#242424' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          The tools, skills, and visual languages I use to build digital experiences.
        </motion.p>

        {/* Skills Grid */}
        <div className="skills-grid grid grid-cols-3 gap-8 mb-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-sm mb-4 px-3 py-1.5 inline-block border-2 border-black rotate-[-1deg]" style={{ fontFamily: 'var(--font-mono)', backgroundColor: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }}>
              TECHNICAL SKILLS
            </h3>
            <ul className="space-y-2">
              {technicalSkills.map((skill, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-2 text-sm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  <Star size={12} fill="#111111" stroke="none" />
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Software */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-sm mb-4 px-3 py-1.5 inline-block border-2 border-black rotate-[1deg]" style={{ fontFamily: 'var(--font-mono)', backgroundColor: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }}>
              SOFTWARE
            </h3>
            <div className="software-grid grid grid-cols-3 gap-3">
              {software.map((app, index) => (
                <motion.div
                  key={index}
                  className="software-tile aspect-square bg-black rounded-xl flex items-center justify-center text-white text-xs text-center p-2.5 border-[3px] border-white"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    boxShadow: '0 3px 10px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.2)'
                  }}
                  initial={{ opacity: 0, scale: 0, rotate: -10 }}
                  animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.9 + index * 0.1, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.12, rotate: index % 2 === 0 ? 5 : -5, boxShadow: '0 6px 16px rgba(0,0,0,0.4)' }}
                >
                  {app}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-sm mb-4 px-3 py-1.5 inline-block border-2 border-black rotate-[-0.5deg]" style={{ fontFamily: 'var(--font-mono)', backgroundColor: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }}>
              SOFT SKILLS
            </h3>
            <ul className="space-y-2">
              {softSkills.map((skill, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-2 text-sm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.0 + index * 0.05 }}
                >
                  <Star size={12} fill="#111111" stroke="none" />
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Skill Bars - Refined */}
        <div className="skill-bars space-y-5 mb-12">
          {skillLevels.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-bar-item"
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.2 + index * 0.1 }}
            >
              <div className="skill-bar-heading flex items-center justify-between mb-2">
                <span className="text-sm relative inline-block" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="absolute inset-0 bg-yellow-300 -rotate-1 rounded-sm" style={{ opacity: 0.35, width: '105%', transform: 'scaleX(1.05) rotate(-1deg)' }} />
                  <span className="relative font-bold">{skill.name}</span>
                </span>
                <span className="skill-status text-[11px] px-2.5 py-1 border-2 border-black" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                  {skill.level >= 90 ? 'HIGH' : skill.level >= 80 ? 'STRONG' : 'CONFIDENT'}
                </span>
              </div>
              <div className="h-5 bg-gray-200 border-[2.5px] border-black rounded-full overflow-hidden" style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.15)' }}>
                <motion.div
                  className="h-full bg-black relative"
                  style={{
                    boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)'
                  }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small decorative note */}
        <motion.div
          className="skill-note mb-8 p-4 border-2 border-black bg-yellow-100 rotate-1 max-w-xs"
          style={{
            fontFamily: 'var(--font-handwritten)',
            fontSize: '14px',
            boxShadow: '0 3px 10px rgba(0,0,0,0.15)'
          }}
          initial={{ opacity: 0, rotate: 5 }}
          animate={isInView ? { opacity: 1, rotate: 1 } : {}}
          transition={{ delay: 1.6 }}
        >
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-400 border-2 border-red-600" />
          Always learning and growing!
        </motion.div>

        {/* Animated Marquee Tags - Sticker Strip */}
        <div className="skill-marquee">
          <div className="skill-marquee-track">
            {[...skillTags, ...skillTags].map((tag, index) => (
              <motion.div
                key={`${tag}-${index}`}
                className="skill-tag"
                whileHover={{ scale: 1.1, y: -3, boxShadow: '0 4px 10px rgba(0,0,0,0.25)' }}
              >
                {tag}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <section id="contact" className="scrapbook-section contact-section min-h-screen flex items-center justify-center py-16" ref={ref}>
      <div className="page-stack absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 28 }}>
        <motion.div
          className="page-shadow w-full max-w-6xl h-[850px] rounded-xl"
          style={{
            backgroundColor: '#EEE7C8',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            transform: 'translateY(12px) translateX(8px) rotate(0.5deg)',
            zIndex: 28
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.6 } : {}}
        />
      </div>

      <motion.div
        className="binder-page contact-page relative w-full max-w-6xl rounded-xl"
        style={{
          paddingLeft: '6rem',
          paddingRight: '5rem',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          backgroundColor: '#F4F0D8',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08' /%3E%3C/svg%3E")`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.3)',
          zIndex: 40
        }}
        initial={{ opacity: 0, y: 60, rotate: -1 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Page Number */}
        <div className="page-meta absolute top-8 right-8 text-xs tracking-wider" style={{ color: '#6B6B6B', fontFamily: 'var(--font-mono)' }}>
          PAGE 006 / CONTACT
        </div>

        {/* Realistic Punched Binder Holes */}
        <BinderHoles />

        <div className="contact-content text-center max-w-4xl mx-auto space-y-14">
          {/* Main Headline - Enhanced Emotional Impact */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          >
            <h2 className="contact-heading section-heading text-8xl mb-10 relative inline-block leading-tight" style={{ fontFamily: 'var(--font-handwritten)', color: '#111111', letterSpacing: '-0.02em' }}>
              <svg
                className="absolute -left-6 -top-6 w-full h-full pointer-events-none"
                viewBox="0 0 1000 220"
                style={{ zIndex: 0 }}
              >
                <motion.path
                  d="M15,110 Q220,90 500,105 T985,110"
                  stroke="#F4EA4A"
                  strokeWidth="100"
                  fill="none"
                  opacity="0.45"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ delay: 0.4, duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
                />
              </svg>
              <span className="relative" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.08)' }}>
                Let's Create Something Beautiful
              </span>
            </h2>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="body-copy text-lg leading-relaxed"
            style={{ color: '#242424' }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            Have an idea, collaboration, or project in mind? Let's turn it into{' '}
            <span className="relative inline-block mx-1">
              <span className="absolute inset-0 rounded-sm" style={{ backgroundColor: '#F4EA4A', opacity: 0.4, transform: 'scaleX(1.05) rotate(1deg)' }} />
              <span className="relative font-bold">something unforgettable</span>
            </span>
            .
          </motion.p>

          {/* Contact Card - Premium and Important */}
          <motion.div
            className="contact-card relative p-12 border-[4px] border-black bg-white text-left"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '15px',
              boxShadow: `0 16px 48px rgba(0,0,0,0.32),
                          0 6px 16px rgba(0,0,0,0.18),
                          inset 0 2px 0 rgba(255,255,255,0.7),
                          inset 0 0 0 1px rgba(255,255,255,0.4)`,
              lineHeight: 2.0,
              letterSpacing: '0.3px'
            }}
            initial={{ opacity: 0, y: 50, rotate: -3 }}
            animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
          >
            {/* Layered paper depth */}
            <div
              className="absolute -left-2 top-2 w-full h-full border-[4px] border-black rounded-sm -z-10"
              style={{
                backgroundColor: '#F0F0F0',
                transform: 'rotate(-1deg)'
              }}
            />

            {/* Corner decoration - small yellow accent */}
            <div
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full border-[3px] border-black"
              style={{
                backgroundColor: '#F4EA4A',
                boxShadow: '0 4px 12px rgba(244,234,74,0.4)'
              }}
            />

            {/* Important label tag */}
            <div
              className="absolute -top-5 left-8 px-4 py-1.5 border-[2.5px] border-black text-[10px] tracking-widest font-bold"
              style={{
                backgroundColor: '#98D8C8',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 4px 10px rgba(152,216,200,0.4)',
                letterSpacing: '1px'
              }}
            >
              CONTACT INFO
            </div>

            <div className="contact-info space-y-5">
              <div><strong className="font-bold">EMAIL:</strong> legaspiandrian11@gmail.com</div>
              <div><strong className="font-bold">LOCATION:</strong> Philippines</div>
              <div>
                <strong className="font-bold">AVAILABILITY:</strong>{' '}
                <span className="availability-pill inline-block px-4 py-1.5 ml-3 border-2 border-black" style={{ backgroundColor: '#98D8C8' }}>
                  Open for creative projects
                </span>
              </div>
              <div className="socials-row flex items-center gap-3">
                <strong className="font-bold">SOCIALS:</strong>
                <div className="flex gap-3 ml-2">
                  <motion.a
                    href="https://www.instagram.com/aaand_what"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Andrian Legaspi Instagram"
                    className="inline-flex items-center justify-center"
                    style={{ color: '#111111', textDecoration: 'none' }}
                    whileHover={{ y: -3, rotate: -4 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Instagram size={20} strokeWidth={2} />
                  </motion.a>
                  <motion.a
                    href="https://github.com/legaspiandrian11-code"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Andrian Legaspi GitHub"
                    className="inline-flex items-center justify-center"
                    style={{ color: '#111111', textDecoration: 'none' }}
                    whileHover={{ y: -3, rotate: 4 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Github size={20} strokeWidth={2} />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="contact-actions flex flex-wrap gap-5 justify-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.0 }}
          >
            <motion.a
              href="mailto:legaspiandrian11@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Andrian%2C%0A%0AI%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.%0A"
              aria-label="Send an email to legaspiandrian11@gmail.com"
              className="scrapbook-button px-9 py-4 border-[3px] border-black rounded-xl flex items-center gap-3"
              style={{
                backgroundColor: '#F4EA4A',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: '0 6px 18px rgba(244,234,74,0.4), 0 3px 6px rgba(0,0,0,0.2)'
              }}
              whileHover={{
                y: -10,
                rotate: -2,
                boxShadow: '0 18px 40px rgba(244,234,74,0.5), 0 8px 16px rgba(0,0,0,0.3)'
              }}
              whileTap={{ scale: 0.96 }}
            >
              <Mail size={18} strokeWidth={2} /> EMAIL ME
            </motion.a>

            <motion.a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Andrian Legaspi resume PDF"
              className="scrapbook-button px-9 py-4 border-[3px] border-black rounded-xl"
              style={{
                backgroundColor: 'white',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: '0 6px 18px rgba(0,0,0,0.15)'
              }}
              whileHover={{
                y: -10,
                rotate: 2,
                boxShadow: '0 18px 40px rgba(0,0,0,0.25)'
              }}
              whileTap={{ scale: 0.96 }}
            >
              VIEW RESUME
            </motion.a>
          </motion.div>

          {/* Handwritten Note - Enhanced */}
          <div className="contact-note-wrap relative pt-10">
            <motion.p
              className="contact-note text-4xl relative inline-block"
              style={{ fontFamily: 'var(--font-handwritten)', color: '#6B6B6B' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.2 }}
            >
              "End of archive — but the story continues."

              {/* Small hand-drawn arrow */}
              <motion.svg
                className="absolute -right-12 top-8"
                width="40"
                height="40"
                viewBox="0 0 40 40"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 0.6 } : {}}
                transition={{ delay: 1.5 }}
              >
                <path
                  d="M5,10 Q15,5 25,15 T35,25"
                  stroke="#6B6B6B"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <path d="M35,25 L30,22 L33,28 Z" fill="#6B6B6B" />
              </motion.svg>
            </motion.p>
          </div>

          {/* Star decoration */}
          <motion.div
            className="my-6"
            initial={{ opacity: 0, rotate: 0 }}
            animate={isInView ? { opacity: 1, rotate: 360 } : {}}
            transition={{ delay: 1.3, duration: 1 }}
          >
            <Star size={28} fill="#F4EA4A" stroke="#111111" strokeWidth={2.5} />
          </motion.div>

          {/* Available Stamp - Enhanced */}
          <motion.div
            className="available-stamp inline-block px-8 py-4 border-[5px] border-black"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '1.2px',
              backgroundColor: 'rgba(244,240,216,0.95)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={isInView ? { opacity: 0.75, scale: 1, rotate: 6 } : {}}
            transition={{ delay: 1.4, type: 'spring', stiffness: 150 }}
            whileHover={{ scale: 1.05, rotate: 8 }}
          >
            AVAILABLE FOR CREATIVE PROJECTS
          </motion.div>
        </div>

        {/* Footer with tear effect */}
        <motion.div
          className="contact-footer absolute -bottom-10 left-0 right-0 text-center py-5 text-xs"
          style={{
            fontFamily: 'var(--font-mono)',
            color: '#6B6B6B',
            backgroundColor: '#E8DEC0',
            borderTop: '3px dashed rgba(100,100,100,0.3)',
            boxShadow: '0 -4px 12px rgba(0,0,0,0.15)'
          }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.6 }}
        >
          © 2026 Andrian Legaspi. Designed with creativity, motion, and detail.
        </motion.div>
      </motion.div>
    </section>
  );
}
