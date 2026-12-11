import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {normalizePathname} from '../data/seoData';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function scrollToTarget(hash: string) {
  if (typeof window === 'undefined') return;
  if (!hash) {
    window.scrollTo({top: 0, behavior: 'auto'});
    return;
  }
  const id = hash.replace(/^#/, '');
  window.requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  });
}

export function RouterProvider({
  children,
  initialPath,
}: {
  children: ReactNode;
  initialPath?: string;
}) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      if (window.location.hash) {
        scrollToTarget(window.location.hash);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:')) {
      window.location.assign(to);
      return;
    }

    const [rawPath, rawHash] = to.split('#');
    const nextPath = rawPath ? normalizePathname(rawPath) : normalizePathname(window.location.pathname);
    const hash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${nextPath}${hash}`;

    if (normalizePathname(window.location.pathname) !== nextPath || window.location.hash !== hash) {
      window.history.pushState({}, '', fullUrl);
    }

    setPathname(nextPath);
    scrollToTarget(hash);
  }, []);

  return <RouterContext.Provider value={{pathname, navigate}}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function Link({to, onClick, target, ...rest}: LinkProps) {
  const {navigate} = useRouter();
  const isExternal =
    to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:') || target === '_blank';

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      isExternal ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
