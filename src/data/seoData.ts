import {COMPANY_INFO, EXPERTISE_ITEMS, FOUNDER_INFO, PROJECTS} from './companyData';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'profile';
  robots: 'index, follow' | 'noindex, follow';
  breadcrumbs: BreadcrumbCrumb[];
  jsonLd: Record<string, unknown>[];
}

export const PUBLIC_ROUTES: readonly string[] = [
  '/',
  '/about',
  '/services',
  '/projects',
  '/projects/marfani-ai-workspace',
  '/projects/marfani-bg-remover',
  '/projects/marfani-marketplace',
  '/projects/marfani-ai',
  '/founder',
  '/contact',
  '/privacy-policy',
  '/terms',
] as const;

export function normalizePathname(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function resolveSiteOrigin(explicitOrigin?: string): string {
  if (explicitOrigin) {
    return explicitOrigin.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined') {
    const envUrl = (import.meta as unknown as {env?: Record<string, string | undefined>}).env
      ?.VITE_SITE_URL;
    if (envUrl && envUrl.startsWith('http')) {
      return envUrl.replace(/\/+$/, '');
    }
    return window.location.origin.replace(/\/+$/, '');
  }
  const procEnv =
    typeof process !== 'undefined' ? (process.env as Record<string, string | undefined>) : {};
  const candidates = [
    procEnv.SITE_URL,
    procEnv.VITE_SITE_URL,
    procEnv.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${procEnv.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    procEnv.VERCEL_URL ? `https://${procEnv.VERCEL_URL}` : undefined,
    procEnv.APP_URL,
  ];
  for (const candidate of candidates) {
    if (candidate && candidate.startsWith('http')) {
      return candidate.replace(/\/+$/, '');
    }
  }
  return 'https://marfani-technologies.vercel.app';
}

function buildOrganizationSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    url: origin,
    logo: `${origin}/favicon.svg`,
    slogan: COMPANY_INFO.positioningTagline,
    description:
      'Independent technology company founded by Haji Khan Chandio, focused on AI development, software engineering, and digital products.',
    founder: {
      '@type': 'Person',
      name: FOUNDER_INFO.name,
      jobTitle: 'Founder & CEO',
      url: `${origin}/founder`,
      sameAs: FOUNDER_INFO.profiles.map((p) => p.url),
    },
    sameAs: FOUNDER_INFO.profiles.map((p) => p.url),
  };
}

function buildWebsiteSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY_INFO.name,
    url: origin,
    description:
      'Official website of Marfani Technologies — AI development, full-stack software engineering, and digital products.',
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      url: origin,
    },
  };
}

function buildBreadcrumbSchema(origin: string, crumbs: BreadcrumbCrumb[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${origin}${crumb.path === '/' ? '' : crumb.path}` || origin,
    })),
  };
}

export function getPageSeo(rawPathname: string, explicitOrigin?: string): PageSeoConfig {
  const pathname = normalizePathname(rawPathname);
  const origin = resolveSiteOrigin(explicitOrigin);

  if (pathname === '/') {
    return {
      title: 'Marfani Technologies — AI Development & Software Engineering',
      description:
        'Independent technology company founded by Haji Khan Chandio, building AI web applications, custom software, and digital products.',
      canonicalPath: '/',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: [{name: 'Home', path: '/'}],
      jsonLd: [buildOrganizationSchema(origin), buildWebsiteSchema(origin)],
    };
  }

  if (pathname === '/about') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'About', path: '/about'},
    ];
    return {
      title: 'About Marfani Technologies — Independent Tech Company',
      description:
        'Learn about Marfani Technologies, an independent technology brand founded by Haji Khan Chandio focused on AI development and digital products.',
      canonicalPath: '/about',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [buildOrganizationSchema(origin), buildBreadcrumbSchema(origin, crumbs)],
    };
  }

  if (pathname === '/services') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Services', path: '/services'},
    ];
    return {
      title: 'AI & Software Development Services | Marfani Technologies',
      description:
        'Explore AI development, full-stack web engineering, AI integration, custom software, and intelligent automation by Marfani Technologies.',
      canonicalPath: '/services',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [
        buildBreadcrumbSchema(origin, crumbs),
        ...EXPERTISE_ITEMS.map((item) => ({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: item.title,
          serviceType: item.tag,
          description: item.summary,
          provider: {
            '@type': 'Organization',
            name: COMPANY_INFO.name,
            url: origin,
          },
          url: `${origin}/services`,
        })),
      ],
    };
  }

  if (pathname === '/projects') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Projects', path: '/projects'},
    ];
    return {
      title: 'AI Web Apps & Digital Projects | Marfani Technologies',
      description:
        'Browse launched AI web applications including Marfani AI Workspace, Marfani BG Remover, Marfani Marketplace, Marfani AI, and active R&D.',
      canonicalPath: '/projects',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [
        buildBreadcrumbSchema(origin, crumbs),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Marfani Technologies Projects',
          url: `${origin}/projects`,
          description:
            'Launched AI software products and experimental digital projects under active development at Marfani Technologies.',
        },
      ],
    };
  }

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    const project = PROJECTS.find((p) => p.status === 'launched' && p.slug === slug);
    if (project) {
      const crumbs = [
        {name: 'Home', path: '/'},
        {name: 'Projects', path: '/projects'},
        {name: project.name, path: `/projects/${project.slug}`},
      ];
      return {
        title: `${project.name} — ${project.discipline} | Marfani`,
        description: project.description,
        canonicalPath: `/projects/${project.slug}`,
        ogType: 'website',
        robots: 'index, follow',
        breadcrumbs: crumbs,
        jsonLd: [
          buildBreadcrumbSchema(origin, crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: project.name,
            applicationCategory: project.applicationCategory ?? 'WebApplication',
            operatingSystem: 'Web',
            url: project.url,
            sameAs: project.url,
            description: project.description,
            creator: {
              '@type': 'Organization',
              name: COMPANY_INFO.name,
              url: origin,
            },
            author: {
              '@type': 'Person',
              name: FOUNDER_INFO.name,
              url: `${origin}/founder`,
            },
          },
        ],
      };
    }
  }

  if (pathname === '/founder') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Founder', path: '/founder'},
    ];
    return {
      title: 'Haji Khan Chandio — Founder & CEO | Marfani Technologies',
      description: FOUNDER_INFO.seoSummary,
      canonicalPath: '/founder',
      ogType: 'profile',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [
        buildBreadcrumbSchema(origin, crumbs),
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: FOUNDER_INFO.name,
          jobTitle: 'Founder & CEO',
          description: FOUNDER_INFO.seoSummary,
          image: `${origin}${FOUNDER_INFO.portraitPath}`,
          url: `${origin}/founder`,
          worksFor: {
            '@type': 'Organization',
            name: COMPANY_INFO.name,
            url: origin,
          },
          sameAs: FOUNDER_INFO.profiles.map((p) => p.url),
        },
      ],
    };
  }

  if (pathname === '/contact') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Contact', path: '/contact'},
    ];
    return {
      title: 'Contact Marfani Technologies — Start a Collaboration',
      description:
        'Get in touch with Marfani Technologies and founder Haji Khan Chandio regarding AI development, custom web software, or product inquiries.',
      canonicalPath: '/contact',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [
        buildBreadcrumbSchema(origin, crumbs),
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Marfani Technologies',
          url: `${origin}/contact`,
          description:
            'Send a direct inquiry regarding AI development, full-stack software engineering, or digital product collaboration.',
        },
      ],
    };
  }

  if (pathname === '/privacy-policy') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Privacy Policy', path: '/privacy-policy'},
    ];
    return {
      title: 'Privacy Policy | Marfani Technologies',
      description:
        'Read how Marfani Technologies handles contact inquiry submissions, browser theme preferences, and third-party external links.',
      canonicalPath: '/privacy-policy',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [buildBreadcrumbSchema(origin, crumbs)],
    };
  }

  if (pathname === '/terms') {
    const crumbs = [
      {name: 'Home', path: '/'},
      {name: 'Terms & Conditions', path: '/terms'},
    ];
    return {
      title: 'Terms & Conditions | Marfani Technologies',
      description:
        'Review the terms of use governing access to the Marfani Technologies corporate website, brand assets, and linked digital products.',
      canonicalPath: '/terms',
      ogType: 'website',
      robots: 'index, follow',
      breadcrumbs: crumbs,
      jsonLd: [buildBreadcrumbSchema(origin, crumbs)],
    };
  }

  return {
    title: 'Page Not Found (404) | Marfani Technologies',
    description:
      'The requested page could not be found on Marfani Technologies. Return to the homepage or browse our launched AI products and services.',
    canonicalPath: pathname,
    ogType: 'website',
    robots: 'noindex, follow',
    breadcrumbs: [{name: 'Home', path: '/'}],
    jsonLd: [buildOrganizationSchema(origin)],
  };
}
