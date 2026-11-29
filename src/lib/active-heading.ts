// Shared scroll-spy rule. The table of contents highlights the section this
// returns, and DocLayout mirrors the same section into the URL hash, so the
// highlighted entry and the address bar always agree.

function readingLine(): number {
  const offset = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  );
  const anchorLine = Number.isFinite(offset) ? offset + 1 : 105;

  // Near the end of a page, later headings cannot always reach the normal
  // anchor line. Pull the reading line down gradually so short final sections
  // still receive an active state before the reader hits the absolute bottom.
  const remaining = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight - window.scrollY,
  );
  const pullRange = Math.min(220, window.innerHeight * 0.24);
  return anchorLine + Math.max(0, pullRange - remaining);
}

/** Id of the section being read, or null above the first heading. */
export function activeHeadingId(targets: HTMLElement[]): string | null {
  if (targets.length === 0) return null;
  // At the very bottom of the page, the last section is the one being read
  // even if its heading never reaches the reading line.
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  if (atBottom) return targets[targets.length - 1].id;

  const line = readingLine();
  let current: string | null = null;
  for (const el of targets) {
    if (el.getBoundingClientRect().top <= line) {
      current = el.id;
    } else {
      break;
    }
  }
  return current;
}
