'use client';

import { useRef } from 'react';
import { useTextTypeOnScroll } from '../hooks/useTextTypeOnScroll';

export function TextType({
  text,
  lines,
  words,
  className = '',
  scrollOptions = {},
  ...props
}) {
  const ref = useRef(null);
  const useLines = Array.isArray(lines) && lines.length > 0;
  const useWords = Array.isArray(words) && words.length > 0;
  const texts = useWords ? words : (useLines ? lines : (text ? [text] : []));
  const isSequential = useLines || useWords;

  useTextTypeOnScroll(ref, {
    ...scrollOptions,
    sequential: isSequential,
    showCursor: false,
  });

  const isRow = useWords;

  return (
    <span ref={ref} className={`text-type ${isRow ? 'flex justify-between w-full' : ''} ${className}`.trim()} {...props}>
      {texts.map((line, lineIdx) => (
        <span key={lineIdx}>
          {line.split('').map((char, i) => (
            <span key={i} data-text-type="char" data-line={lineIdx} className="text-type__char">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
          {!isRow && lineIdx < texts.length - 1 && <br />}
        </span>
      ))}
    </span>
  );
}
