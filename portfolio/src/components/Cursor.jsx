import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Small dot cursor that grows over interactive elements. Hidden on touch devices.
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40 });
  const sy = useSpring(y, { stiffness: 600, damping: 40 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(!!e.target.closest('a, button, .proj, .tag, .card'));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.div
      className={`cursor ${big ? 'big' : ''}`}
      style={{ left: sx, top: sy }}
      aria-hidden="true"
    />
  );
}
