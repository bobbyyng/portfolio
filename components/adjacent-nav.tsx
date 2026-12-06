import Link from "next/link";

type AdjacentLink = {
  href: string;
  title: string;
};

/**
 * Previous / Next footer for article pages.
 * Stacks on narrow screens so long titles never collide; truncates side-by-side from `sm`.
 */
export function AdjacentNav({
  ariaLabel,
  previousLabel,
  nextLabel,
  previous,
  next,
}: {
  ariaLabel: string;
  previousLabel: string;
  nextLabel: string;
  previous?: AdjacentLink | null;
  next?: AdjacentLink | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className="flex flex-col gap-5 border-t border-stroke pt-6 text-sm sm:grid sm:grid-cols-2 sm:gap-4"
    >
      {previous ? (
        <Link href={previous.href} className="group flex min-w-0 flex-col gap-1">
          <span className="text-subdued">{previousLabel}</span>
          <span className="break-words font-semibold text-ink group-hover:underline sm:truncate sm:break-normal">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" aria-hidden="true" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex min-w-0 flex-col gap-1 sm:items-end sm:text-right"
        >
          <span className="text-subdued">{nextLabel}</span>
          <span className="break-words font-semibold text-ink group-hover:underline sm:truncate sm:break-normal">
            {next.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" aria-hidden="true" />
      )}
    </nav>
  );
}
