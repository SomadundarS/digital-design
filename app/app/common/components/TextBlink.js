'use client';

import { useRef } from 'react';
import { useTextBlinkOnScroll } from '../hooks/useTextBlinkOnScroll';

export function TextBlink({ children, lines, className = '', scrollOptions = {}, ...props }) {
  const ref = useRef(null);
  const useLines = Array.isArray(lines) && lines.length > 0;

  useTextBlinkOnScroll(ref, {
    ...scrollOptions,
    sequential: useLines,
  });

  if (useLines) {
    return (
      <span ref={ref} className={`text-blink block ${className}`.trim()} {...props}>
        {lines.map((line, i) => (
          <span key={i} data-text-blink-line className="block">
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={`text-blink ${className}`.trim()} {...props}>
      {children}
    </span>
  );
}
