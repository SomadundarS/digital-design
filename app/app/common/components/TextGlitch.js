'use client';

import React, { useRef } from 'react';
import { useTextTypeGlitchOnScroll } from '../hooks/useTextTypeGlitchOnScroll';

function getTextSegments(children) {
  const segments = [];
  React.Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      segments.push({ text: String(child), className: null });
    } else if (React.isValidElement(child) && child.props?.children != null) {
      const inner = getTextSegments(
        Array.isArray(child.props.children) ? child.props.children : [child.props.children]
      );
      const cls = child.props.className || null;
      inner.forEach((seg) => segments.push({ text: seg.text, className: seg.className ?? cls }));
    }
  });
  return segments;
}

export function TextGlitch({
  children,
  className = '',
  scrollOptions = {},
  typing = false,
  ...props
}) {
  const ref = useRef(null);
  const segments = getTextSegments(React.Children.toArray(children));
  const text = segments.map((s) => s.text).join('');

  useTextTypeGlitchOnScroll(ref, { ...scrollOptions, typing });

  const content = typing && text ? (
    (() => {
      let i = 0;
      return segments.flatMap((seg) =>
        seg.text.split('').map((char) => {
          const idx = i++;
          return (
            <span
              key={idx}
              data-text-type="char"
              data-line="0"
              className={`text-glitch__char ${seg.className ?? ''}`.trim()}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })
      );
    })()
  ) : (
    children
  );

  return (
    <span
      ref={ref}
      className={`text-glitch ${typing ? 'block text-center' : ''} ${className}`.trim()}
      {...props}
    >
      <span className="text-glitch__original" aria-hidden="false">
        {content}
      </span>
    </span>
  );
}
