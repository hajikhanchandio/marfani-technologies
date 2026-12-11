import {CursorLighting} from './components/CursorLighting';
import {Footer} from './components/Footer';
import {HeadManager} from './components/HeadManager';
import {LoadingCurtain} from './components/LoadingCurtain';
import {Navbar} from './components/Navbar';
import {RouterProvider, useRouter} from './context/RouterContext';
import {ThemeProvider} from './context/ThemeContext';
import {PROJECTS} from './data/companyData';
import {normalizePathname} from './data/seoData';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {FounderPage} from './pages/FounderPage';
import {HomePage} from './pages/HomePage';
import {PrivacyPolicyPage, TermsPage} from './pages/LegalPages';
import {NotFoundPage} from './pages/NotFoundPage';
import {ProjectDetailPage} from './pages/ProjectDetailPage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ServicesPage} from './pages/ServicesPage';

function RouteView() {
  const {pathname} = useRouter();
  const path = normalizePathname(pathname);

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesPage />;
  if (path === '/projects') return <ProjectsPage />;
  if (path === '/founder') return <FounderPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/privacy-policy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;

  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '');
    const matched = PROJECTS.find((p) => p.status === 'launched' && p.slug === slug);
    if (matched) {
      return <ProjectDetailPage slug={slug} />;
    }
  }

  return <NotFoundPage />;
}

export default function App({initialPath}: {initialPath?: string}) {
  return (
    <ThemeProvider>
      <RouterProvider initialPath={initialPath}>
        <HeadManager />
        <div
          className="min-h-screen text-[#F6F2E9] flex flex-col relative theme-transition"
          style={{backgroundColor: 'var(--bg-ink)'}}
        >
          <CursorLighting />
          <LoadingCurtain />
          <Navbar />
          <main className="flex-1 relative z-10">
            <RouteView />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </ThemeProvider>
  );
}
