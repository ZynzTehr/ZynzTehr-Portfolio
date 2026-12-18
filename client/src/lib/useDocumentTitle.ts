import { useEffect } from "react";

/**
 * Sets the tab title while the caller is mounted, then restores the previous
 * one. Not a hoisted <title>: React 19 adopts index.html's own <title> element
 * and removes it on unmount, which would leave the next page untitled.
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
