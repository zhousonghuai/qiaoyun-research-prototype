'use client';

import { useEffect, useRef, useState } from 'react';
import NumberFlow from '@number-flow/react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function AnimatedNumber({ value, suffix, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const frame = window.requestAnimationFrame(() => {
      setDisplayValue(value);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={reduceMotion ? value : displayValue}
        locales="zh-CN"
        suffix={suffix}
      />
    </span>
  );
}
