'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

type ClickToLoadMapProps = {
  src: string;
  title: string;
};

// Google gets the visitor's IP address as soon as the map loads, so it only loads when asked.
// The choice isn't remembered, because storing it would put data on the visitor's device.
export default function ClickToLoadMap({ src, title }: ClickToLoadMapProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={title}
        src={src}
        className="h-64 w-full"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-4 bg-secondary p-6 text-center">
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[16px] font-semibold text-primary-foreground"
      >
        <Icon name="MapIcon" size={20} /> Show the map
      </button>
      <p className="max-w-xs text-[15px] leading-relaxed text-muted-foreground">
        The map comes from Google, which will receive your IP address and may set cookies.{' '}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
          Privacy notice
        </Link>
      </p>
    </div>
  );
}
