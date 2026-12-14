import React from 'react';

// Two soft, static color glows behind the hero
export default function HeroGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="blob-primary absolute -right-10 top-24 h-72 w-72 rounded-full opacity-60 sm:h-96 sm:w-96" />
      <div className="blob-secondary absolute -left-16 bottom-0 h-72 w-72 rounded-full opacity-25 sm:h-[28rem] sm:w-[28rem]" />
    </div>
  );
}
