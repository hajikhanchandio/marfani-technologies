import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, useRouter} from '../context/RouterContext';
import {BrandMark} from './BrandMark';

const NAV_LINKS = [
  {label: 'About', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Projects', to: '/projects'},
  {label: 'Founder', to: '/founder'},
  {label: 'Contact', to: '/contact'},
] as const;

export function Navbar() {
  const {pathname} = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isRouteActive = (to: string) => {
    if (to === '/projects') {
      return pathname === '/projects' || pathname.startsWith('/projects/');
    }
    return pathname === to;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || pathname !== '/'
          ? 'bg-[#171526]/92 backdrop-blur-md border-b border-[rgba(246,242,233,0.1)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 text-[#F6F2E9] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-secondary)] rounded-md"
        >
          <BrandMark className="w-8 h-8 shrink-0" variant="standalone" />
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight">
            Marfani Technologies
          </span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[var(--accent-secondary)] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-secondary)] rounded-sm ${
                  active
                    ? 'text-[#F6F2E9] after:w-full'
                    : 'text-[#B9A9FF] hover:text-[#F6F2E9] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-text, #F6F2E9)',
            }}
          >
            Collaborate
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[rgba(246,242,233,0.14)] bg-[#1E1B33] text-[#F6F2E9] hover:border-[var(--accent-secondary)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-secondary)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#171526]/98 backdrop-blur-lg border-b border-[rgba(246,242,233,0.12)] px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isRouteActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#26223F] text-[#F6F2E9]'
                      : 'text-[#B9A9FF] hover:text-[#F6F2E9] hover:bg-[#26223F]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 py-3 px-4 rounded-lg text-center text-sm font-semibold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-primary-text, #F6F2E9)',
              }}
            >
              Collaborate
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
