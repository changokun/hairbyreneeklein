// Date-dependent values for the page. Call these inside components (not at module level),
// so they are recalculated each time the page is regenerated (see `revalidate` in app/page.tsx).

// Name of next month, e.g. "January", for "Now booking …"
export const getNowBookingMonth = (): string => {
  const d = new Date();
  d.setDate(1); // avoid month overflow, e.g. 31 January + 1 month = 3 March
  d.setMonth(d.getMonth() + 1);
  return d.toLocaleString('en-US', { month: 'long' });
};

// Whole years since Renee started, 1 September 2005
export const getYearsBehindChair = (): number =>
  Math.floor((Date.now() - new Date(2005, 8, 1).getTime()) / (1000 * 60 * 60 * 24 * 365));
