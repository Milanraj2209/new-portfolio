import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MAGNETIC_SELECTOR =
  '.button, .talk-button, .social-btn, .project-btn, .back-to-top-btn, .loader-enter-btn';
const REVEAL_SELECTOR =
  '.about-big-title, .section-title, .contact-main-heading';

export default function MotionEffects() {
  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    // 1. Kinetic Masked Heading Reveals
    const headings = document.querySelectorAll(REVEAL_SELECTOR);
    headings.forEach((h) => h.classList.add('kinetic-reveal-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('kinetic-reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    headings.forEach((h) => observer.observe(h));

    // 2. Subtle GSAP ScrollTrigger editorial animations
    const gsapCtx = gsap.context(() => {
      gsap.utils.toArray('.section-label').forEach((el) => {
        gsap.from(el, {
          y: 14,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.about-feature-card, .metric-box').forEach((el, i) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          delay: (i % 3) * 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        });
      });

      const heroGlow = document.querySelector('.hero-ambient-glow');
      if (heroGlow) {
        gsap.to(heroGlow, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        });
      }
    });

    // 3. Magnetic Buttons (desktop fine-pointer)
    let activeBtn = null;

    const resetBtn = (btn) => {
      if (!btn) return;
      btn.style.transform = '';
      btn.classList.remove('magnetic-active');
    };

    const onMove = (e) => {
      if (!canHover) return;
      const btn = e.target?.closest?.(MAGNETIC_SELECTOR);
      if (btn?.closest?.('.admin-modal-card')) {
        resetBtn(activeBtn);
        activeBtn = null;
        return;
      }
      if (btn !== activeBtn) {
        resetBtn(activeBtn);
        activeBtn = btn;
      }
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const strength = 0.22;
      btn.classList.add('magnetic-active');
      btn.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
    };

    const onLeave = () => {
      resetBtn(activeBtn);
      activeBtn = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      gsapCtx.revert();
      observer.disconnect();
      resetBtn(activeBtn);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return null;
}
