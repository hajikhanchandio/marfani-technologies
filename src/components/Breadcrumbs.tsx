import {ChevronRight} from 'lucide-react';
import {Link} from '../context/RouterContext';
import type {BreadcrumbCrumb} from '../data/seoData';

export function Breadcrumbs({items}: {items: BreadcrumbCrumb[]}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A69FC4]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className="text-[var(--accent-secondary)] font-semibold">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="hover:text-[#F6F2E9] transition-colors underline-offset-4 hover:underline"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
