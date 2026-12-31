import { useLayoutEffect } from 'react';

export function usePageTitle(title?: string): void {
  useLayoutEffect(() => {
    document.title = title ? `${title} — Yurii Soma` : 'Yurii Soma';
  }, [title]);
}
