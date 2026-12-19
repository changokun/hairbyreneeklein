'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

type ReviewCard = {
  name: string;
  service: string;
  quote: string;
  url: string;
  dateLabel: string | null;
  gridClasses: string;
};

type ReviewsGridProps = {
  reviews: ReviewCard[];
  pageBreakOn: number;
  // The panel saying where the reviews come from, shown as the first card
  children: React.ReactNode;
};

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex text-accent" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="StarIcon" variant="solid" size={18} />
      ))}
    </div>
  );
}

// Every review is rendered, so all of them are in the HTML. The ones past the page break
// are hidden with CSS until "View all" is clicked.
export default function ReviewsGrid({ reviews, pageBreakOn, children }: ReviewsGridProps) {
  const [showAllReviews, setShowAllReviews] = useState(false);

  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(200px,auto)]">
        {children}

        {reviews.map((r, i) => {
          if (r.quote.indexOf(' ') === -1) return null;
          const isExtra = i >= pageBreakOn;
          const display = !isExtra
            ? 'flex'
            : showAllReviews
              ? 'flex animate-fadeInUp opacity-0'
              : 'hidden';

          return (
            <article
              key={r.name + i}
              // Extra cards have their own animation, so RevealObserver must skip them
              data-reveal={isExtra ? undefined : true}
              data-reveal-delay={isExtra ? undefined : '100'}
              className={`${display} flex-col justify-between rounded-[2rem] border border-primary-foreground/15 bg-primary-foreground/5 p-7 backdrop-blur-sm ${r.gridClasses}`}
            >
              <div>
                <Stars />
                <p className="font-display mt-4 text-xl leading-snug sm:text-2xl">“{r.quote}”</p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-primary-foreground/15 pt-4">
                <div>
                  <p className="text-[16px] font-semibold">{r.name}</p>
                  <p className="text-[15px] text-primary-foreground/70">
                    {r.dateLabel}, at a previous salon
                  </p>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] text-primary-foreground/70 underline underline-offset-4 transition-colors hover:text-primary-foreground"
                  >
                    Read on Google
                  </a>
                </div>
                {r.service && r.service.indexOf('SSS') === -1 && (
                  <span className="rounded-full bg-accent px-4 py-1 text-[15px] font-medium text-accent-foreground max-w-[50%] truncate">
                    {r.service}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {!showAllReviews && reviews.length > pageBreakOn && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAllReviews(true)}
            className="text-[15px] text-primary-foreground/70 hover:text-primary-foreground underline underline-offset-4 transition-colors"
          >
            View all {reviews.length} reviews
          </button>
        </div>
      )}
    </>
  );
}
