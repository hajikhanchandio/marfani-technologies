import {useEffect} from 'react';
import {useRouter} from '../context/RouterContext';
import {getPageSeo, resolveSiteOrigin} from '../data/seoData';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function HeadManager() {
  const {pathname} = useRouter();

  useEffect(() => {
    const origin = resolveSiteOrigin();
    const seo = getPageSeo(pathname, origin);
    const canonicalUrl = `${origin}${seo.canonicalPath === '/' ? '' : seo.canonicalPath}` || origin;
    const ogImageUrl = `${origin}/og-image.png`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);
    if (seo.robots === 'index, follow') {
      upsertLink('canonical', canonicalUrl);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', 'Marfani Technologies');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);

    // Replace managed JSON-LD scripts cleanly per route
    document.head
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((node) => node.remove());

    for (const schema of seo.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
