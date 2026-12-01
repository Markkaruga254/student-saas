import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { ThemeToggle } from './ThemeToggle';

type SectionId = 'community' | 'the-shift' | 'how-it-works' | 'trust';

interface NavbarProps {
  onOpenWaitlist: () => void;
}

const TRACKED_SECTIONS: SectionId[] = ['community', 'the-shift', 'how-it-works', 'trust'];

export function Navbar({ onOpenWaitlist }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems: { id: SectionId; href: string; label: string }[] = [
    { id: 'community', href: '#community', label: t.nav.community },
    { id: 'the-shift', href: '#the-shift', label: t.nav.journey },
    { id: 'how-it-works', href: '#how-it-works', label: t.nav.howItWorks },
    { id: 'trust', href: '#trust', label: t.nav.trust },
  ];

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const anchorLine = window.scrollY + 180;
      const waitlistEl = document.getElementById('waitlist');
      if (waitlistEl && waitlistEl.offsetTop <= anchorLine) {
        setActiveSection((prev) => (prev !== null ? null : prev));
        return;
      }

      let current: SectionId | null = null;
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= anchorLine) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const activeNavItem = navItems.find((item) => item.id === activeSection) ?? null;

  const handleLinkClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0B1F3A]/10 bg-[#FAF7F2]/95 backdrop-blur-sm dark:border-[#FAF7F2]/10 dark:bg-[#071324]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={() => setActiveSection(null)}
          className="font-editorial text-xl font-bold tracking-tight text-[#0B1F3A] dark:text-[#FAF7F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488]"
        >
          SchoolRide
        </a>

        {/* Zone 2: Concise single-line navigation links with gliding active section indicator */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488] ${
                  isActive
                    ? 'font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]'
                    : 'font-medium text-[#0B1F3A]/70 hover:text-[#0B1F3A] dark:text-[#FAF7F2]/70 dark:hover:text-[#FAF7F2]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, active section label + menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              {activeNavItem && (
                <motion.span
                  key={activeNavItem.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.16 }}
                  className="inline-block max-w-[140px] truncate text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]"
                >
                  {activeNavItem.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onOpenWaitlist}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#132E52] dark:bg-[#F59E0B] dark:text-[#0B1F3A] dark:hover:bg-[#FBBF24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0B1F3A]/15 text-[#0B1F3A] dark:border-[#FAF7F2]/15 dark:text-[#FAF7F2] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Continuous reading progress hairline at bottom edge of header */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#0D9488] dark:bg-[#2DD4BF]"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%',
        }}
      />

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#0B1F3A]/10 bg-[#FAF7F2] px-4 py-5 dark:border-[#FAF7F2]/10 dark:bg-[#071324] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-base transition-colors ${
                    isActive
                      ? 'bg-[#F3ECE0] font-semibold text-[#0F766E] dark:bg-[#102642] dark:text-[#2DD4BF]'
                      : 'font-medium text-[#0B1F3A] hover:bg-[#F3ECE0] dark:text-[#FAF7F2] dark:hover:bg-[#0B1F3A]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#0B1F3A]/10 pt-4 dark:border-[#FAF7F2]/10">
            <span className="text-xs font-medium text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
              {t.theme.label}
            </span>
            <ThemeToggle />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#0B1F3A]/10 pt-3 dark:border-[#FAF7F2]/10">
            <span className="text-xs font-medium text-[#0B1F3A]/65 dark:text-[#FAF7F2]/65">
              {t.hero.languageLabel}
            </span>
            <div
              className="inline-flex rounded-lg bg-[#F3ECE0] p-1 dark:bg-[#0B1F3A]"
              role="group"
              aria-label={t.hero.languageLabel}
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  language === 'en'
                    ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
                    : 'text-[#0B1F3A]/70 dark:text-[#FAF7F2]/70'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('sw')}
                className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  language === 'sw'
                    ? 'bg-white text-[#0B1F3A] shadow-xs dark:bg-[#102642] dark:text-[#FAF7F2]'
                    : 'text-[#0B1F3A]/70 dark:text-[#FAF7F2]/70'
                }`}
              >
                Kiswahili
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenWaitlist();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-[#FAF7F2] dark:bg-[#F59E0B] dark:text-[#0B1F3A]"
          >
            {t.nav.cta}
          </button>
        </div>
      )}
    </header>
  );
}
