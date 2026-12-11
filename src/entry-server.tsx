import {renderToString} from 'react-dom/server';
import App from './App';
import {getPageSeo, PUBLIC_ROUTES, resolveSiteOrigin} from './data/seoData';

export {getPageSeo, PUBLIC_ROUTES, resolveSiteOrigin};

export function renderRouteHtml(pathname: string): string {
  return renderToString(<App initialPath={pathname} />);
}
