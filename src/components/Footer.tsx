import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import siteContent from '@/data/siteContent.json';
import legal from '@/data/legal.json';

const footerLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Visit', href: '/#visit' },
  { label: 'Book', href: siteContent.site.bookingURL },
];
// { label: 'Reviews', href: '#reviews' },

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-display text-lg tracking-tight text-foreground">Hair by Renee</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
          {footerLinks?.map((link) => (
            <a
              key={link?.href}
              href={link?.href}
							target={link?.href.indexOf('http') !== -1 ? "_blank" : ""}
              className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link?.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 border-t border-border px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/imprint"
          className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Imprint
        </Link>
        <Link
          href="/privacy"
          className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Privacy
        </Link>
        {/* Portuguese law requires this link to be visible and prominent on the site */}
        <a
          href={legal.complaintsBook.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-foreground underline underline-offset-4"
        >
          <Icon name="BookOpenIcon" size={20} />
          <span>
            <span lang="pt">Livro de Reclamações</span> (complaints book)
          </span>
        </a>
      </div>
    </footer>
  );
}