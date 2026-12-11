import {Breadcrumbs} from '../components/Breadcrumbs';
import {Link} from '../context/RouterContext';
import {COMPANY_INFO} from '../data/companyData';

export function PrivacyPolicyPage() {
  return (
    <article className="pt-28 pb-24 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'Privacy Policy', path: '/privacy-policy'},
          ]}
        />

        <header className="space-y-4 border-b border-[rgba(246,242,233,0.12)] pb-8">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            Legal &amp; Data Practices
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#A69FC4]">
            Applies to the official {COMPANY_INFO.name} corporate website.
          </p>
        </header>

        <div className="space-y-8 text-base leading-relaxed text-[#B9A9FF]">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              1. Information You Voluntarily Provide
            </h2>
            <p>
              When you submit an inquiry through our{' '}
              <Link to="/contact" className="text-[#F6F2E9] underline underline-offset-4 hover:text-[var(--accent-secondary)]">
                Contact page
              </Link>
              , we collect only the information you enter into the form: your full name, email
              address, subject, and message. This information is used solely to review and respond
              to your inquiry.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              2. How Inquiries Are Processed
            </h2>
            <p>
              Form submissions are validated and forwarded server-side over encrypted HTTPS to our
              configured contact notification endpoint. No webhook URLs or private credentials are
              exposed in browser code, and submitted inquiry data is never sold or shared for
              advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              3. Local Browser Preferences
            </h2>
            <p>
              This website stores your selected visual color theme in your browser&apos;s{' '}
              <code className="font-mono text-sm text-[#F6F2E9]">localStorage</code> solely to
              preserve your chosen palette across page navigation. No cross-site advertising cookies
              or behavioral ad trackers are used on this corporate website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              4. External Applications &amp; Third-Party Links
            </h2>
            <p>
              Our{' '}
              <Link to="/projects" className="text-[#F6F2E9] underline underline-offset-4 hover:text-[var(--accent-secondary)]">
                Projects
              </Link>{' '}
              and{' '}
              <Link to="/founder" className="text-[#F6F2E9] underline underline-offset-4 hover:text-[var(--accent-secondary)]">
                Founder
              </Link>{' '}
              pages link to standalone web applications and third-party platforms (such as GitHub,
              Fiverr, and YouTube). Those external applications and services operate under their own
              respective privacy practices when visited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">5. Contact</h2>
            <p>
              If you have questions about how your inquiry data is handled or wish to request
              deletion of a prior contact message, please reach out through our{' '}
              <Link to="/contact" className="text-[var(--accent-secondary)] underline underline-offset-4">
                contact form
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

export function TermsPage() {
  return (
    <article className="pt-28 pb-24 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'Terms & Conditions', path: '/terms'},
          ]}
        />

        <header className="space-y-4 border-b border-[rgba(246,242,233,0.12)] pb-8">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            Website Guidelines
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#A69FC4]">
            Terms governing access to the {COMPANY_INFO.name} website.
          </p>
        </header>

        <div className="space-y-8 text-base leading-relaxed text-[#B9A9FF]">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              1. Informational Purpose
            </h2>
            <p>
              This website presents information about {COMPANY_INFO.name}, an independent
              technology brand founded by {COMPANY_INFO.founder}, along with links to launched web
              applications and previews of software initiatives currently under development.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              2. Intellectual Property &amp; Brand Assets
            </h2>
            <p>
              The Marfani Technologies name, custom M emblem, original visual design, conceptual
              interface mockups, and written content on this site belong to {COMPANY_INFO.name}{' '}
              and its founder unless explicitly noted otherwise. Downloadable brand SVG assets are
              provided for legitimate editorial reference and attribution.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              3. Pre-Release &amp; External Applications
            </h2>
            <p>
              Projects marked &ldquo;Under Development&rdquo; represent ongoing prototypes and
              architectural work in progress without guaranteed launch dates. Launched applications
              linked from our{' '}
              <Link to="/projects" className="text-[#F6F2E9] underline underline-offset-4 hover:text-[var(--accent-secondary)]">
                Projects
              </Link>{' '}
              directory are provided &ldquo;as is&rdquo; on an experimental and informational basis.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">
              4. Acceptable Use
            </h2>
            <p>
              Visitors agree not to misuse the contact endpoint through automated spam, malicious
              payloads, or unauthorized interference with website availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9]">5. Inquiries</h2>
            <p>
              Questions regarding these terms or project collaboration can be directed via the{' '}
              <Link to="/contact" className="text-[var(--accent-secondary)] underline underline-offset-4">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
