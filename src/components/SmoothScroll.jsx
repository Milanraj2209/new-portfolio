import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let isScrolling = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const hasScrollableParent = (node) => {
      let el = node;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      currentY += diff * 0.1;

      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' });
        isScrolling = false;
        rafId = null;
        return;
      }

      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      // Allow native scrolling inside modals, CMS panels, or nested scrollable boxes
      if (document.querySelector('.admin-overlay') || hasScrollableParent(e.target)) return;
      if (e.ctrlKey || e.metaKey) return;

      e.preventDefault();
      if (!isScrolling) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + e.deltaY * 1.05));
      if (!isScrolling) {
        isScrolling = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScrollSync = () => {
      if (!isScrolling) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onResize = () => {
      targetY = Math.min(targetY, getMaxScroll());
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
