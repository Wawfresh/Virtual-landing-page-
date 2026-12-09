import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CHANNEL_NAME, TELEGRAM_URL } from '../data/landingData';

interface PrivacyPolicyPageProps {
  onBack: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden selection:bg-red-600 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-red-600/15 blur-[110px]" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-gradient-to-tr from-red-600/25 via-red-600/10 to-transparent -rotate-12 blur-2xl" />
      </div>

      <header className="sticky top-0 z-40 w-full bg-[#070707]/95 backdrop-blur-md border-b border-red-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <a
            href="/"
            onClick={onBack}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full red-circle-glow flex items-center justify-center border border-red-400/40 shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-white fill-current"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
              </svg>
            </div>
            <div className="font-brand text-xl sm:text-2xl font-extrabold tracking-[0.06em] uppercase whitespace-nowrap leading-none">
              <span className="text-white">INSTANT </span>
              <span className="text-[#E50914]">VIRTUALS</span>
            </div>
          </a>

          <a
            href="/"
            onClick={onBack}
            className="red-btn-glow rounded-full px-4 py-2 flex items-center gap-2 text-white text-xs sm:text-sm font-bold cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="rounded-2xl bg-[#0b0b0b] red-card-glow p-5 sm:p-8 md:p-10 space-y-6 text-neutral-200 text-sm sm:text-base leading-relaxed">
          <div className="border-b border-white/10 pb-5 space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              PRIVACY POLICY
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-[#FACC15]">
              Last Updated: 2 November 2026
            </p>
          </div>

          <div className="space-y-4">
            <p>
              At Instant Virtuals, we respect your privacy and are committed to
              protecting the information you provide when using our website.
              This Privacy Policy explains what information we collect, why we
              collect it and how we handle it.
            </p>
            <p>
              By using Instant Virtuals, you acknowledge this Privacy Policy.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              1. Information We Collect
            </h2>
            <p>
              Instant Virtuals collects only the information necessary to create
              user accounts and provide its services.
            </p>
            <p>This includes:</p>
            <div className="space-y-2.5 pl-1">
              <p>
                <strong className="text-white font-bold">Username:</strong> Your
                chosen username, which helps us create, identify and manage your
                account.
              </p>
              <p>
                <strong className="text-white font-bold">
                  Google Gmail Address:
                </strong>{' '}
                Your Gmail address, which is used for account registration,
                identification and account management.
              </p>
              <p>
                <strong className="text-white font-bold">
                  Uploaded Screenshots:
                </strong>{' '}
                Screenshots submitted by users for necessary account or
                transaction confirmation and football game analysis. These
                images help us verify relevant information where required and
                provide the requested analysis.
              </p>
            </div>
            <p>
              We do not request additional personal information unless it
              becomes necessary to provide a specific service or meet a legal
              obligation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              2. How We Use Your Information
            </h2>
            <p>The information collected is used to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Create and manage user accounts.</li>
              <li>Identify users and maintain their account records.</li>
              <li>Provide screenshot-based football game analysis.</li>
              <li>
                Confirm relevant account or transaction details where required.
              </li>
              <li>Maintain the proper operation and security of the platform.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              3. Screenshot Processing
            </h2>
            <p>
              Screenshots uploaded to Instant Virtuals are used for their
              intended purposes, including confirmation where necessary and
              football game analysis.
            </p>
            <p>
              The screenshots are processed using advanced AI-assisted
              screenshot analysis technology to identify relevant game
              information and generate analysis.
            </p>
            <p>
              Users are encouraged to upload only screenshots relevant to the
              service being requested.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              4. Storage and Protection of Information
            </h2>
            <p>
              Account information and relevant uploaded information may be
              stored securely to support account management and the delivery of
              our services.
            </p>
            <p>
              We take reasonable measures to protect information against
              unauthorised access, loss, misuse or disclosure.
            </p>
            <p>
              However, no online platform can guarantee absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              5. Sharing of Information
            </h2>
            <p>We do not sell users&apos; personal information.</p>
            <p>
              Information may be processed by service providers where necessary
              to operate the website, provide screenshot analysis, maintain
              security or fulfil essential service functions.
            </p>
            <p>
              We may also disclose information where required by applicable law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              6. Data Retention
            </h2>
            <p>
              We retain information for as long as reasonably necessary to
              manage user accounts, provide our services, maintain relevant
              records and meet applicable legal obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              7. Cookies and Website Technologies
            </h2>
            <p>
              Our website may use essential cookies or similar technologies to
              support account sessions, website functionality and security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              8. Your Privacy Rights
            </h2>
            <p>
              Subject to applicable law, you may request access to, correction
              of or deletion of your personal information.
            </p>
            <p>
              You may contact us through our official support channel to make a
              privacy-related request.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              9. Third-Party Services
            </h2>
            <p>
              Our website may rely on external services to support essential
              functions. Those services may process relevant information in
              accordance with their own privacy policies and applicable
              obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              10. Children&apos;s Privacy
            </h2>
            <p>
              Instant Virtuals is strictly intended for individuals aged 18
              years and above. We do not knowingly collect personal information
              from anyone under 18.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              11. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy when necessary. Any changes will
              be published on this page with an updated revision date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              12. Contact Us
            </h2>
            <p>
              For questions or concerns about this Privacy Policy or your
              personal information, please contact us through:
            </p>
            <div className="space-y-1.5 pt-1">
              <p>
                <strong className="text-white font-bold">
                  Telegram Channel:
                </strong>{' '}
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FACC15] font-semibold underline underline-offset-4 hover:text-yellow-300 transition-colors"
                >
                  {CHANNEL_NAME}
                </a>
              </p>
              <p>
                <strong className="text-white font-bold">Support Email:</strong>{' '}
                <span className="text-[#FACC15] font-semibold">
                  instantvisualinfo@gmail.com
                </span>
              </p>
            </div>
          </section>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-neutral-400">
              © 2026 Instant Virtuals. All Rights Reserved.
            </p>
            <a
              href="/"
              onClick={onBack}
              className="red-btn-glow rounded-full px-5 py-2.5 flex items-center gap-2 text-white text-xs sm:text-sm font-bold cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Landing Page</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
