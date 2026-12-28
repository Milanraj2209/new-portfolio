import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext.jsx';

function Starburst() {
  return (
    <svg
      className="editorial-starburst"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M32 2 L38 22 L58 14 L44 30 L62 40 L42 42 L48 62 L32 46 L16 62 L22 42 L2 40 L20 30 L6 14 L26 22 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export default function ProfileBanner() {
  const { data } = usePortfolio();
  const banner = data.editorialBanner || {};
  const yearText = String(banner.yearText || new Date().getFullYear());
  const displayName = (banner.nameText || data.profile?.name || 'MILAN RAJ').toUpperCase();
  const imageUrl = banner.imageUrl || '/milan-sticker-cutout.png';
  const speedSeconds = Math.max(3, Math.min(40, Number(banner.speedSeconds) || 10));
  const direction = banner.direction === 'rtl' ? 'rtl' : 'ltr';

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const cutoutY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const cutoutScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1.03, 0.99]);

  const items = [
    { kind: 'year', text: yearText },
    { kind: 'star' },
    { kind: 'name', text: displayName },
    { kind: 'star' },
    { kind: 'year', text: yearText },
    { kind: 'star' },
    { kind: 'name', text: displayName },
    { kind: 'star' }
  ];

  return (
    <section
      className="editorial-live-banner"
      aria-label={`${displayName} ${yearText} Editorial Banner`}
      ref={sectionRef}
    >
      <div className="editorial-graph-bg" aria-hidden="true" />

      <div className="editorial-torn-band" aria-hidden="true">
        <svg
          className="torn-edge torn-edge-top"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 32 L45 18 L92 38 L138 22 L196 42 L252 24 L310 36 L362 12 L428 28 L490 14 L544 34 L608 18 L664 38 L724 14 L782 32 L846 16 L908 38 L966 20 L1030 40 L1092 18 L1148 36 L1212 12 L1274 30 L1336 16 L1392 34 L1440 20 L1440 70 L0 70 Z"
            fill="#0b0b0d"
          />
        </svg>

        <div className="editorial-black-mid">
          <div className="editorial-paper-grain" />

          <div className="editorial-moving-marquee">
            <div
              className="editorial-marquee-track"
              style={{
                animationName: direction === 'rtl' ? 'editorialTextGlideRTL' : 'editorialTextGlide',
                animationDuration: `${speedSeconds}s`
              }}
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="editorial-marquee-group" aria-hidden={dup === 1}>
                  {items.map((item, idx) =>
                    item.kind === 'star' ? (
                      <Starburst key={`${dup}-${idx}`} />
                    ) : (
                      <span
                        key={`${dup}-${idx}`}
                        className={`editorial-giant-word ${item.kind === 'year' ? 'is-year' : 'is-name'}`}
                      >
                        {item.text}
                      </span>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <svg
          className="torn-edge torn-edge-bottom"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0 L1440 0 L1440 42 L1388 26 L1332 48 L1276 30 L1214 52 L1150 28 L1088 46 L1026 24 L964 48 L904 28 L842 50 L778 30 L716 44 L658 26 L598 48 L536 30 L476 52 L416 28 L354 46 L296 24 L236 48 L176 32 L114 50 L54 26 L0 44 Z"
            fill="#0b0b0d"
          />
        </svg>
      </div>

      <motion.div
        className="editorial-cutout-foreground"
        style={{ y: cutoutY, scale: cutoutScale }}
      >
        <img
          src={imageUrl}
          alt={`${displayName} portrait with red sticker outline`}
          className="editorial-cutout-img"
        />
      </motion.div>
    </section>
  );
}
