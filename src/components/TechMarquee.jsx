import React from 'react';
import { usePortfolio } from '../context/PortfolioContext.jsx';

export default function TechMarquee() {
  const { data } = usePortfolio();
  const items = data.marquee?.length
    ? data.marquee
    : ['REACT.JS', 'THREE.JS / WEBGL', 'PYTHON', 'FASTAPI', 'YOLOV8', 'GENERATIVE AI'];

  return (
    <div className="tech-marquee-wrap" aria-label="Core Technologies">
      <div className="tech-marquee-fade left" aria-hidden="true" />
      <div className="tech-marquee-fade right" aria-hidden="true" />

      <div className="tech-marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="tech-marquee-group" aria-hidden={dup === 1}>
            {items.map((item, idx) => (
              <span key={`${dup}-${idx}-${item}`} className="tech-marquee-item">
                <i className="tech-marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
