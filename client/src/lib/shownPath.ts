/**
 * A requested address, made safe to echo on screen: decoded, stripped of
 * control and format characters (a bidi override could reorder what the
 * visitor reads) and of stacked combining marks (which draw over the page),
 * then cut at 48 characters without splitting one.
 */
export function shownPath(path: string): string {
  let text = path;
  try {
    text = decodeURIComponent(path);
  } catch {
    // A malformed escape: show it as typed.
  }
  const chars = Array.from(text.replace(/[\p{Cc}\p{Cf}]|\p{M}{3,}/gu, ""));
  return chars.length > 48 ? `${chars.slice(0, 47).join("")}…` : chars.join("");
}
