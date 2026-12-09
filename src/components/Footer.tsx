import { useState, type FormEvent } from 'react';
import { Facebook, Instagram, MapPin } from 'lucide-react';
import { TheRouteLogo } from './TheRouteLogo';

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#what-we-do' },
  { label: 'Our Events', href: '#production' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  { label: 'Cultural Events', href: '#what-we-do' },
  { label: 'College Fests', href: '#what-we-do' },
  { label: 'Corporate Meets', href: '#what-we-do' },
  { label: 'Special Celebrations', href: '#what-we-do' },
  { label: 'Entertainment & Artist Management', href: '#talent' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setIsError(true);
      setStatusMessage('Please enter your email address.');
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);
    setIsError(false);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await response.json()) as {
        alreadySubscribed?: boolean;
        error?: string;
      };
      if (!response.ok) {
        throw new Error(data.error ?? 'Could not subscribe. Please try again.');
      }
      setEmail('');
      setIsError(false);
      setStatusMessage(
        data.alreadySubscribed
          ? 'You are already on our updates list.'
          : 'Subscribed! Stay tuned for upcoming celebrations.'
      );
    } catch (err) {
      setIsError(true);
      setStatusMessage(
        err instanceof Error ? err.message : 'Could not subscribe. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative bg-[#08091C] text-white overflow-hidden">
      {/* Uncropped 1024x405 concert skyline backdrop anchored at the top */}
      <div
        aria-hidden="true"
        className="w-full aspect-[1024/405] bg-no-repeat pointer-events-none select-none"
        style={{
          backgroundImage: "url('/assets/route/footer-skyline.jpg?v=4')",
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      >
        {/* Subtle bottom-edge blend only into #08091C so the skyline itself stays untouched */}
        <div className="w-full h-full bg-gradient-to-b from-transparent via-transparent to-[#08091C]" />
      </div>

      {/* Footer content strictly inside the dark lower navy section */}
      <div className="relative z-10 -mt-[12vw] sm:-mt-[13vw] md:-mt-[14vw] bg-[#08091C]/0">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-4 pb-12 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 md:gap-x-8 lg:gap-x-0 lg:divide-x lg:divide-[#FFAD18]/25">
            {/* Column 1 – Brand */}
            <div className="lg:pr-8 flex flex-col justify-between gap-5">
              <div>
                <a
                  href="#top"
                  aria-label="Sparkling Events — Back to top"
                  className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFAD18]"
                >
                  <TheRouteLogo className="h-16 md:h-[72px] w-auto" />
                </a>
                <p className="mt-4 text-[14px] leading-[1.7] text-white/80 max-w-[260px]">
                  Creating Moments. Making Celebrations Unforgettable.
                </p>
              </div>

              <a
                href="https://www.instagram.com/sparkling_entertainments/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-white/90 hover:text-[#FFAD18] transition-colors duration-200 w-fit"
              >
                <Instagram className="w-4 h-4 text-[#FFAD18] shrink-0" />
                <span>@sparkling_entertainments</span>
              </a>
            </div>

            {/* Column 2 – Quick Links */}
            <div className="lg:px-8">
              <h2 className="font-display text-[20px] tracking-[0.06em] uppercase text-white">
                Quick Links
              </h2>
              <ul className="mt-5 space-y-3 text-[14px]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block text-white/80 hover:text-[#FFAD18] hover:translate-x-0.5 transition-all duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 – Our Services */}
            <div className="lg:px-8">
              <h2 className="font-display text-[20px] tracking-[0.06em] uppercase text-white">
                Our Services
              </h2>
              <ul className="mt-5 space-y-3 text-[14px]">
                {SERVICES.map((service) => (
                  <li key={service.label}>
                    <a
                      href={service.href}
                      className="inline-block text-white/80 hover:text-[#FFAD18] hover:translate-x-0.5 transition-all duration-200"
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 – Get In Touch */}
            <div className="lg:pl-8">
              <h2 className="font-display text-[20px] tracking-[0.06em] uppercase text-white">
                Get In Touch
              </h2>

              <p className="mt-5 inline-flex items-center gap-2 text-[14px] text-white/90">
                <MapPin className="w-4 h-4 text-[#FFAD18] shrink-0" />
                <span>Erode, Tamil Nadu</span>
              </p>

              <p className="mt-2.5 text-[14px] leading-[1.65] text-white/75">
                Let&apos;s make your next event sparkle!
              </p>

              <form onSubmit={handleSubscribe} className="mt-5 space-y-2.5" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3.5 py-2.5 text-[14px] bg-[#08091C] border border-[#FFAD18]/35 text-white placeholder:text-white/45 focus:outline-none focus:border-[#FFAD18] transition-colors"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 text-[14px] font-semibold tracking-[0.04em] uppercase bg-[#FFAD18] text-[#08091C] hover:bg-[#ffbe47] transition-colors duration-200 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Subscribing...' : 'Subscribe'}
                </button>

                {statusMessage && (
                  <p
                    role={isError ? 'alert' : 'status'}
                    className={`text-[12px] leading-snug ${
                      isError ? 'text-red-300' : 'text-[#FFAD18]'
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="mt-12 pt-6 border-t border-[#FFAD18]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/70">
            <p className="text-center sm:text-left">
              Copyright © 2026 Sparkling Events. All Rights Reserved.
            </p>

            <div className="flex items-center gap-5">
              <a
                href="https://www.instagram.com/sparkling_entertainments/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sparkling Events on Instagram"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#FFAD18] transition-colors duration-200"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sparkling Events on Facebook"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#FFAD18] transition-colors duration-200"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
