import PasswordGenerator from '@/components/PasswordGenerator';
import SeoContent from '@/components/SeoContent';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 py-8 md:py-16">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary-light text-sm font-medium px-4 py-1.5 rounded-full mb-4 border border-primary/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            100% Free &middot; No Data Stored
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Free Password Generator
          </h1>
          <p className="text-text-muted text-lg">
            Generate strong, secure random passwords instantly.
            <br className="hidden sm:block" />
            Powered by cryptographic randomness in your browser.
          </p>
        </div>

        {/* Generator */}
        <PasswordGenerator />

        {/* SEO Content */}
        <SeoContent />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-2xl mx-auto text-center text-sm text-text-muted space-y-2">
          <p className="font-medium text-text">
            PassGenPro by Noah AI Labs
          </p>
          <p>
            Free developer tools:{' '}
            <a
              href="https://tools.noahailabs.com"
              className="text-primary-light hover:underline"
            >
              Explore all tools
            </a>
          </p>
          <p>
            &copy; {new Date().getFullYear()} Noah AI Labs. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
