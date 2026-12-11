import {useEffect, useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactSection} from '../components/ContactSection';
import {Link} from '../context/RouterContext';

export function ContactPage() {
  const [subjectFromQuery, setSubjectFromQuery] = useState<string | undefined>(undefined);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subj = params.get('subject');
    if (subj) {
      setSubjectFromQuery(subj);
    }
  }, []);

  return (
    <div className="pt-28 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-10">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'Contact', path: '/contact'},
          ]}
        />

        <header className="max-w-3xl space-y-4">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            Direct Inquiries &amp; Collaboration
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#F6F2E9]">
            Contact Marfani Technologies
          </h1>
          <p className="text-base sm:text-lg text-[#B9A9FF] leading-relaxed">
            Have a question about{' '}
            <Link to="/projects" className="text-[#F6F2E9] hover:underline underline-offset-4">
              our launched AI applications
            </Link>{' '}
            or want to discuss{' '}
            <Link to="/services" className="text-[#F6F2E9] hover:underline underline-offset-4">
              AI development and software engineering
            </Link>
            ? Submit your message securely below.
          </p>
        </header>
      </div>

      <ContactSection prefilledSubject={subjectFromQuery} isSubpage />
    </div>
  );
}
