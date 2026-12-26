import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollBackdropText() {
  const { scrollYProgress } = useScroll();

  const xOne = useTransform(scrollYProgress, [0, 1], ['6%', '-28%']);
  const xTwo = useTransform(scrollYProgress, [0, 1], ['-24%', '12%']);
  const xThree = useTransform(scrollYProgress, [0, 1], ['14%', '-20%']);

  return (
    <div className="scroll-backdrop-text-layer" aria-hidden="true">
      <motion.div className="backdrop-word word-top" style={{ x: xOne }}>
        INNOVATION · INTELLIGENCE · SYSTEMS
      </motion.div>
      <motion.div className="backdrop-word word-mid" style={{ x: xTwo }}>
        PROJECTS · AI · COMPUTER VISION
      </motion.div>
      <motion.div className="backdrop-word word-bot" style={{ x: xThree }}>
        EXPERIENCE · 3D WEBGL · DESIGN
      </motion.div>
    </div>
  );
}
