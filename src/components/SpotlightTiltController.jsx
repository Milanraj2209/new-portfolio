import { useEffect } from 'react';

const TILT_SELECTOR =
  '.cinematic-project-card, .skill-card-3d, .about-feature-card, .bio-lead-card, .timeline-card-content, .circuit-node-card';

export default function SpotlightTiltController() {
  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduceMotion) return;

    let activeCard = null;

    const resetCard = (card) => {
      if (!card) return;
      card.style.setProperty('--spot-opacity', '0');
      card.style.transform = '';
      card.classList.remove('spotlight-active');
    };

    const handleMove = (e) => {
      const card = e.target?.closest?.(TILT_SELECTOR);
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (!card) return;

      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const px = (relX / rect.width) * 100;
      const py = (relY / rect.height) * 100;

      // Gentle 3D tilt (stronger on smaller cards, subtler on wide cards)
      const maxDeg = rect.width > 520 ? 3 : 5.5;
      const rotY = ((relX / rect.width) - 0.5) * maxDeg * 2;
      const rotX = -((relY / rect.height) - 0.5) * maxDeg * 2;

      card.classList.add('spotlight-active');
      card.style.setProperty('--spot-x', `${px}%`);
      card.style.setProperty('--spot-y', `${py}%`);
      card.style.setProperty('--spot-opacity', '1');
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
    };

    const handleLeave = () => {
      resetCard(activeCard);
      activeCard = null;
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      resetCard(activeCard);
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return null;
}
