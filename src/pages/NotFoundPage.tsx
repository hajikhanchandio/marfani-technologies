import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {Link} from '../context/RouterContext';

export function NotFoundPage() {
  return (
    <section
      className="min-h-[75vh] pt-32 pb-24 flex items-center theme-transition"
      style={{backgroundColor: 'var(--bg-ink)'}}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <p className="font-mono text-xs tracking-[0.24em] text-[var(--accent-secondary)] uppercase">
          Error 404 · Route Not Found
        </p>

        <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F6F2E9]">
          Page Not Found.
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#B9A9FF] max-w-2xl">
          The page you requested does not exist or may have moved. You can return to the Marfani
          Technologies homepage or jump straight to our launched AI products and services.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
            style={{
              backgroundColor: 'var(--accent-secondary)',
              color: 'var(--accent-secondary-text, #171526)',
            }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-[rgba(246,242,233,0.16)] bg-[#1E1B33] text-[#F6F2E9] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
          >
            <span>Browse Projects</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            to="/contact"
            className="text-sm font-semibold text-[#B9A9FF] hover:text-[#F6F2E9] px-3 py-2"
          >
            Contact Us →
          </Link>
        </div>
      </div>
    </section>
  );
}
