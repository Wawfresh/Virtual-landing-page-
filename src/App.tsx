import { useEffect, useState } from 'react';
import { ChevronRight, Minus, Plus, X, ZoomIn } from 'lucide-react';
import {
  CHANNEL_NAME,
  FAQ_ITEMS,
  MEDIA_ASSETS,
  PLATFORM_SCREENSHOTS,
  TELEGRAM_URL,
  USER_TESTIMONIALS,
  VIDEO_TESTIMONIALS,
} from './data/landingData';
import { VideoTestimonialCard } from './components/VideoTestimonialCard';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';

function TelegramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.944 2.506a1.5 1.5 0 0 0-1.63-.26L2.49 9.748a1.498 1.498 0 0 0 .11 2.812l4.655 1.503 1.79 5.565a1.25 1.25 0 0 0 2.094.492l2.633-2.688 4.742 3.495a1.5 1.5 0 0 0 2.353-.897l2.572-15.925a1.5 1.5 0 0 0-.495-1.599Zm-4.38 3.635-7.977 7.152-.308 3.285-1.298-4.034 9.583-6.403Z" />
    </svg>
  );
}

function SectionHeading({
  whiteText,
  yellowText,
}: {
  whiteText: string;
  yellowText: string;
}) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5 w-full my-1">
      <div className="h-[1.5px] flex-1 max-w-[90px] sm:max-w-[160px] bg-gradient-to-r from-transparent via-[#e50914]/80 to-[#e50914]" />
      <h2 className="text-[19px] sm:text-2xl md:text-[28px] font-extrabold tracking-tight text-center leading-tight shrink-0">
        <span className="text-white">{whiteText} </span>
        <span className="text-[#FACC15]">{yellowText}</span>
      </h2>
      <div className="h-[1.5px] flex-1 max-w-[90px] sm:max-w-[160px] bg-gradient-to-l from-transparent via-[#e50914]/80 to-[#e50914]" />
    </div>
  );
}

function CheckBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 whitespace-nowrap">
      <span className="w-4 h-4 rounded-full bg-[#E50914] flex items-center justify-center text-white shrink-0 shadow-[0_0_8px_rgba(229,9,20,0.7)]">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-2.5 h-2.5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <span>{label}</span>
    </div>
  );
}

function isPrivacyPath(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return path === '/privacy-policy' || path === '/privacy-policy.html';
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState<boolean>(() =>
    isPrivacyPath(),
  );
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setShowPrivacyPolicy(isPrivacyPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage]);

  const handleOpenPrivacy = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', '/privacy-policy');
    setShowPrivacyPolicy(true);
  };

  const handleBackHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', '/');
    setShowPrivacyPolicy(false);
  };

  if (showPrivacyPolicy) {
    return <PrivacyPolicyPage onBack={handleBackHome} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden selection:bg-red-600 selection:text-white">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-red-600/15 blur-[110px]" />
        <div className="absolute top-[28%] -left-32 w-[340px] h-[340px] rounded-full bg-red-600/10 blur-[100px]" />
        <div className="absolute top-[55%] -right-32 w-[360px] h-[360px] rounded-full bg-red-600/10 blur-[110px]" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-gradient-to-tr from-red-600/30 via-red-600/10 to-transparent -rotate-12 blur-2xl" />
        <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-gradient-to-tl from-red-600/35 via-red-600/10 to-transparent rotate-12 blur-2xl" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#070707]/95 backdrop-blur-md border-b border-red-900/30">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <a
            href="#top"
            className="flex items-center gap-1.5 min-[390px]:gap-2 sm:gap-2.5 shrink-0 select-none"
          >
            <div className="w-7 h-7 min-[390px]:w-8 min-[390px]:h-8 sm:w-9 sm:h-9 rounded-full red-circle-glow flex items-center justify-center border border-red-400/40 shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 min-[390px]:w-4 min-[390px]:h-4 sm:w-5 sm:h-5 text-white fill-current"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
              </svg>
            </div>
            <div className="font-brand text-[16px] min-[390px]:text-[18px] sm:text-2xl md:text-[26px] font-extrabold tracking-[0.05em] sm:tracking-[0.06em] uppercase whitespace-nowrap leading-none">
              <span className="text-white">INSTANT </span>
              <span className="text-[#E50914]">VIRTUALS</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-neutral-300 select-none">
            <a
              href="#how-it-works"
              className="whitespace-nowrap hover:text-white transition-colors"
            >
              How It Works
            </a>
            <a
              href="#platform-in-action"
              className="whitespace-nowrap hover:text-white transition-colors"
            >
              Platform
            </a>
            <a
              href="#testimonials"
              className="whitespace-nowrap hover:text-white transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#video-testimonials"
              className="whitespace-nowrap hover:text-white transition-colors"
            >
              Videos
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap hover:text-white transition-colors"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="red-btn-glow rounded-full px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2 text-white transition-transform active:scale-95 shrink-0"
            >
              <TelegramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-[9.5px] min-[390px]:text-[10px] sm:text-xs font-bold leading-[1.12] text-left">
                <span className="block whitespace-nowrap">
                  Join {CHANNEL_NAME}
                </span>
                <span className="block whitespace-nowrap">on Telegram</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 pb-12 space-y-8 sm:space-y-12"
      >
        {/* Hero Section */}
        <section className="relative pt-1 sm:pt-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="md:col-span-7 space-y-3.5 sm:space-y-4 text-left">
              <div className="space-y-0.5">
                <h1 className="text-[28px] sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.12] text-white">
                  A Smarter Way to Read
                  <span className="block text-[#FACC15] mt-0.5">
                    Instant Football
                  </span>
                </h1>
              </div>

              <p className="text-[14px] sm:text-base lg:text-[17px] text-neutral-200 leading-snug max-w-lg">
                <strong className="font-bold text-white">Upload</strong> your
                SportyBet screenshot and{' '}
                <strong className="font-bold text-white">
                  get AI-assisted match predictions
                </strong>{' '}
                in seconds.
              </p>

              <div className="pt-1">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 red-btn-glow text-white font-bold text-[13px] sm:text-sm md:text-base px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-transform active:scale-95 shadow-lg"
                >
                  <TelegramIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span className="whitespace-nowrap">
                    Join {CHANNEL_NAME} on Telegram
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-3 sm:gap-x-5 gap-y-2 text-[11px] sm:text-xs font-semibold text-neutral-200">
                <CheckBadge label="Fast" />
                <CheckBadge label="Simple to Use" />
                <CheckBadge label="Trusted by Users" />
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[360px] rounded-2xl overflow-hidden red-card-glow bg-[#080808] select-none">
                <img
                  src={MEDIA_ASSETS.hero_card}
                  alt="Instant Virtuals Prediction Interface"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain pointer-events-none"
                />
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Join Telegram Channel to Get Prediction"
                  className="absolute left-[9.9%] right-[10%] top-[73.85%] bottom-[10.08%] rounded-2xl flex items-center justify-center px-3 sm:px-4 text-white transition-transform active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex items-center justify-center gap-2.5 sm:gap-3 pr-4">
                    <TelegramIcon className="w-5 h-5 min-[380px]:w-6 min-[380px]:h-6 text-white shrink-0" />
                    <span className="text-[12px] min-[380px]:text-[13.5px] sm:text-[14.5px] font-bold leading-[1.18] text-left tracking-tight text-white">
                      <span className="block whitespace-nowrap">
                        Join Telegram Channel
                      </span>
                      <span className="block whitespace-nowrap">
                        to Get Prediction
                      </span>
                    </span>
                  </div>
                  <ChevronRight className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-4 h-4 min-[380px]:w-5 min-[380px]:h-5 text-white stroke-[2.4] shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="space-y-4 sm:space-y-6 pt-1 scroll-mt-20">
          <SectionHeading whiteText="How It" yellowText="Works" />
          <div className="grid grid-cols-3 items-start justify-between gap-1 sm:gap-4 max-w-3xl mx-auto pt-1">
            <div className="flex flex-col items-center text-center relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full red-circle-glow flex items-center justify-center text-white font-extrabold text-sm sm:text-base mb-2">
                1
              </div>
              <p className="text-[12px] sm:text-sm md:text-base font-semibold text-white leading-tight max-w-[120px] sm:max-w-[160px]">
                Upload your screenshot
              </p>
              <div
                aria-hidden="true"
                className="absolute -right-2.5 sm:-right-4 top-6 sm:top-7 text-[#E50914]"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.8]" />
              </div>
            </div>

            <div className="flex flex-col items-center text-center relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full red-circle-glow flex items-center justify-center text-white font-extrabold text-sm sm:text-base mb-2">
                2
              </div>
              <p className="text-[12px] sm:text-sm md:text-base font-semibold text-white leading-tight max-w-[120px] sm:max-w-[160px]">
                Get instant predictions
              </p>
              <div
                aria-hidden="true"
                className="absolute -right-2.5 sm:-right-4 top-6 sm:top-7 text-[#E50914]"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.8]" />
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full red-circle-glow flex items-center justify-center text-white font-extrabold text-sm sm:text-base mb-2">
                3
              </div>
              <p className="text-[12px] sm:text-sm md:text-base font-semibold text-white leading-tight max-w-[120px] sm:max-w-[160px]">
                Start winning!
              </p>
            </div>
          </div>
        </section>

        {/* See the Platform in Action */}
        <section
          id="platform-in-action"
          className="space-y-4 sm:space-y-6 pt-1 scroll-mt-20"
        >
          <SectionHeading whiteText="See the Platform" yellowText="in Action" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-start max-w-4xl mx-auto">
            {PLATFORM_SCREENSHOTS.map((item) => (
              <div
                key={item.key}
                className="relative group rounded-2xl overflow-hidden bg-[#0a0a0a] red-card-glow max-w-[290px] sm:max-w-[310px] md:max-w-[295px] mx-auto w-full"
              >
                <div
                  onClick={() =>
                    setLightboxImage({ src: item.src, alt: item.alt })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxImage({ src: item.src, alt: item.alt });
                    }
                  }}
                  className="relative w-full cursor-zoom-in block"
                  title="Tap to view larger screenshot"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block object-contain"
                  />
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-md bg-black/70 text-white/80 text-[10px] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <ZoomIn className="w-3 h-3" />
                    <span>Tap to enlarge</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Watch Video Testimonials */}
        <section
          id="video-testimonials"
          className="space-y-4 sm:space-y-6 pt-1 scroll-mt-20"
        >
          <SectionHeading whiteText="Watch Video" yellowText="Testimonials" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-start max-w-4xl mx-auto">
            {VIDEO_TESTIMONIALS.map((item, idx) => (
              <VideoTestimonialCard
                key={item.key}
                index={idx}
                videoSrc={item.video}
                posterSrc={item.poster}
              />
            ))}
          </div>
        </section>

        {/* Real User Testimonials */}
        <section
          id="testimonials"
          className="space-y-4 sm:space-y-6 pt-1 scroll-mt-20"
        >
          <SectionHeading whiteText="Real User" yellowText="Testimonials" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-start max-w-4xl mx-auto">
            {USER_TESTIMONIALS.map((item) => (
              <div
                key={item.key}
                className="relative group rounded-2xl overflow-hidden bg-[#0a0a0a] red-card-glow max-w-[290px] sm:max-w-[310px] md:max-w-[295px] mx-auto w-full"
              >
                <div
                  onClick={() =>
                    setLightboxImage({ src: item.src, alt: item.alt })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxImage({ src: item.src, alt: item.alt });
                    }
                  }}
                  className="relative w-full cursor-zoom-in block"
                  title="Tap to view full conversation screenshot"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block object-contain"
                  />
                  <div className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/70 text-white/90 text-[10px] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <ZoomIn className="w-3 h-3" />
                    <span>Tap to enlarge</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Telegram Community Banner */}
        <section className="pt-1">
          <div className="rounded-2xl bg-[#090909] red-card-glow px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-5 w-full sm:w-auto">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-[#37AEE2] to-[#1E96C8] flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(55,174,226,0.45)]">
                <TelegramIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white -ml-0.5" />
              </div>
              <div
                aria-hidden="true"
                className="w-[1.5px] h-12 sm:h-14 bg-gradient-to-b from-transparent via-[#E50914] to-transparent shrink-0"
              />
              <div className="text-left min-w-0 flex-1">
                <h3 className="text-[15px] sm:text-lg md:text-xl font-extrabold text-white leading-snug">
                  Join <span className="text-[#FACC15]">{CHANNEL_NAME}</span> on
                  Telegram
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 font-medium leading-snug mt-0.5">
                  Get the latest updates, winning tips, and platform guidance.
                </p>
              </div>
            </div>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto red-btn-glow rounded-full px-5 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-white font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-transform active:scale-95"
            >
              <TelegramIcon className="w-4 h-4 shrink-0" />
              <span>Join Now</span>
            </a>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section id="faq" className="space-y-4 sm:space-y-5 pt-1 scroll-mt-20">
          <SectionHeading
            whiteText="Frequently Asked"
            yellowText="Questions"
          />
          <div className="space-y-2.5 max-w-3xl mx-auto">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl bg-[#111111]/95 border border-white/10 overflow-hidden transition-colors hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="text-[13px] sm:text-sm md:text-[15px] font-bold text-white">
                      {item.question}
                    </span>
                    <span className="text-neutral-300 shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                      ) : (
                        <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-white/5 pt-2.5">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Primary CTA */}
        <section className="pt-3 sm:pt-5 flex flex-col items-center justify-center">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-md red-btn-glow rounded-full px-6 py-3.5 sm:py-4 flex items-center justify-center gap-2.5 text-white font-extrabold text-sm sm:text-base md:text-lg transition-transform active:scale-95"
          >
            <TelegramIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span className="whitespace-nowrap">
              Join {CHANNEL_NAME} on Telegram
            </span>
          </a>
        </section>

        {/* Footer */}
        <footer className="pt-2 pb-6 flex flex-col items-center justify-center gap-5 border-t border-white/10 mt-6">
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 w-full max-w-lg px-2 pt-3">
            <span className="h-[1px] flex-1 max-w-[40px] sm:max-w-[64px] bg-neutral-600" />
            <p className="text-[11px] sm:text-xs md:text-sm text-neutral-200 font-semibold text-center">
              Instant Virtuals{' '}
              <span className="mx-1 text-neutral-500">•</span> Smarter
              Predictions. Better Decisions.
            </p>
            <span className="h-[1px] flex-1 max-w-[40px] sm:max-w-[64px] bg-neutral-600" />
          </div>

          <div
            id="disclaimer"
            className="max-w-2xl mx-auto px-4 py-3.5 rounded-xl bg-[#0b0b0b]/90 border border-white/10 text-center space-y-1.5"
          >
            <h4 className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-[#FACC15]">
              DISCLAIMER
            </h4>
            <p className="text-[11px] sm:text-xs text-neutral-300 leading-relaxed">
              Instant Virtuals uses advanced artificial intelligence-assisted
              screenshot analysis technology to provide football match analysis
              and predictions. All predictions are for informational purposes
              only.
            </p>
            <p className="text-[11px] sm:text-xs font-semibold text-neutral-200">
              Strictly for users aged 18 and above. Bet responsibly.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 text-center text-xs text-neutral-300">
            <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5">
              <a
                href="/privacy-policy"
                onClick={handleOpenPrivacy}
                className="text-white hover:text-[#FACC15] underline underline-offset-4 font-semibold transition-colors cursor-pointer"
              >
                Privacy Policy
              </a>
              <span className="text-neutral-600">•</span>
              <span className="font-bold text-[#FACC15]">
                18+ | Bet Responsibly
              </span>
            </div>
            <p className="text-[11px] text-neutral-500">
              © 2026 Instant Virtuals. All Rights Reserved.
            </p>
          </div>
        </footer>
      </main>

      {/* Lightbox Image Preview */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close image preview"
            className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-red-600 text-white flex items-center justify-center border border-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-xl border border-red-500/40 shadow-2xl cursor-default"
          />
        </div>
      )}
    </div>
  );
}
