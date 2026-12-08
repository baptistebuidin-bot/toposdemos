import { useCallback, useEffect, useState } from 'react';
import type { Route } from './i18n/types';
import { ROUTES } from './i18n/types';

export interface RouteState {
  route: Route;
  anchor: string | null;
}

const PATH_TO_ROUTE: Record<string, Route> = {
  '': 'home',
  project: 'project',
  activities: 'activities',
  partners: 'partners',
  resources: 'resources',
};

export function parseHash(hash: string): RouteState {
  const parts = hash.replace(/^#\/?/, '').split('/');
  const route = PATH_TO_ROUTE[parts[0] ?? ''] ?? 'home';
  const anchor = parts[1] ?? null;
  return { route, anchor };
}

export function buildHash(route: Route, anchor?: string): string {
  const path = route === 'home' ? '' : route;
  const suffix = anchor ? `/${anchor}` : '';
  return `#/${path}${suffix}`;
}

export function navigateTo(route: Route, anchor?: string) {
  const target = buildHash(route, anchor);
  if (window.location.hash === target) {
    scrollToAnchor(anchor);
    return;
  }
  window.location.hash = target;
}

export function scrollToAnchor(anchor: string | null | undefined) {
  if (!anchor) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }
  requestAnimationFrame(() => {
    const el = document.getElementById(anchor);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'auto' });
  });
}

export function useRoute(): RouteState {
  const [state, setState] = useState<RouteState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      const next = parseHash(window.location.hash);
      setState(next);
      scrollToAnchor(next.anchor);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((route: Route, anchor?: string) => navigateTo(route, anchor), []);

  return { ...state, navigate } as RouteState & { navigate: typeof navigate };
}

export function isRoute(value: string): value is Route {
  return (ROUTES as string[]).includes(value);
}
