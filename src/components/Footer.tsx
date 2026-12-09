import { useState, type FormEvent } from 'react';
import { ChevronRight, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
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
      {/* Uncropped 8500x4781 concert skyline backdrop anchored at the top */}
      <div
        aria-hidden="true"
        className="w-full aspect-[8500/4781] bg-no-repeat pointer-events-none select-none"
        style={{
          backgroundImage: "url('/assets/route/footer-skyline.png?v=9')",
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      >
        {/* Subtle bottom-edge blend only into #08091C so the skyline itself stays untouched */}
        <div className="w-full h-full bg-gradient-to-b from-transparent via-transparent to-[#08091C]" />
      </div>

      {/* Footer content strictly inside the dark lower navy section */}
      <div className="relative z-10 -mt-[30vw] sm:-mt-[32vw] md:-mt-[33vw] lg:-mt-[34vw] bg-[#08091C]/0 font-sans">
        <div className="max-w-[1840px] mx-auto px-6 md:px-10 lg:px-12 xl:px-16 pt-4 pb-10 md:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_20%_25%_27%] items-stretch gap-y-12 md:gap-x-10 lg:gap-x-0 lg:divide-x lg:divide-[#FFB800]/75">
            {/* Column 1 – Brand (28%) */}
            <div className="min-w-0 lg:pr-8 xl:pr-10 flex flex-col items-center text-center justify-between gap-6">
              <div className="flex flex-col items-center">
                <a
                  href="#top"
                  aria-label="Sparkling Events — Back to top"
                  className="inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB800]"
                >
                  <TheRouteLogo className="h-24 md:h-28 lg:h-32 w-auto" />
                </a>
                <p
                  className="mt-4 text-[26px] italic leading-[1.35] text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif" }}
                >
                  Creating Moments. Making
                  <br />
                  Celebrations Unforgettable.
                </p>
              </div>

              <a
                href="https://www.instagram.com/sparkling_entertainments/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 text-[21px] font-medium text-white hover:text-[#FFB800] transition-colors duration-200 w-fit"
              >
                <Instagram className="w-6 h-6 text-[#FFB800] shrink-0" aria-hidden="true" />
                <span>@sparkling_entertainments</span>
              </a>
            </div>

            {/* Column 2 – Quick Links (20%) */}
            <div className="min-w-0 lg:px-8 xl:px-10 flex flex-col">
              <h2 className="font-sans text-[30px] font-bold tracking-[0.02em] uppercase text-[#FFB800] leading-tight">
                Quick Links
              </h2>
              <ul className="mt-6 space-y-5 text-[22px] font-normal leading-[1.35]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-3 text-white hover:text-[#FFB800] hover:translate-x-0.5 transition-all duration-200"
                    >
                      <ChevronRight
                        className="w-5 h-5 text-[#FFB800] shrink-0"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 – Our Services (25%) */}
            <div className="min-w-0 lg:px-8 xl:px-10 flex flex-col">
              <h2 className="font-sans text-[30px] font-bold tracking-[0.02em] uppercase text-[#FFB800] leading-tight">
                Our Services
              </h2>
              <ul className="mt-6 space-y-5 text-[22px] font-normal leading-[1.35]">
                {SERVICES.map((service) => (
                  <li key={service.label}>
                    <a
                      href={service.href}
                      className="inline-flex items-start gap-3 text-white hover:text-[#FFB800] hover:translate-x-0.5 transition-all duration-200"
                    >
                      <ChevronRight
                        className="w-5 h-5 text-[#FFB800] shrink-0 mt-1"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span>{service.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 – Get In Touch (27%) */}
            <div className="min-w-0 lg:pl-8 xl:pl-10 flex flex-col">
              <h2 className="font-sans text-[30px] font-bold tracking-[0.02em] uppercase text-[#FFB800] leading-tight">
                Get In Touch
              </h2>

              <div className="mt-6 space-y-4 text-[20px] font-normal text-white">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-6 h-6 text-[#FFB800] fill-[#FFB800] stroke-[#08091C] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-[1.45]">
                    255, Mettur Road, Erode Fort,
                    <br />
                    Opp. V.S.P. Theater,
                    <br />
                    Erode, Tamil Nadu – 638011.
                  </address>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="w-5 h-5 text-[#FFB800] fill-[#FFB800] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 leading-[1.4]">
                    <a
                      href="tel:8778236613"
                      className="hover:text-[#FFB800] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
                    >
                      87782 36613
                    </a>
                    <span aria-hidden="true" className="text-white/55">
                      |
                    </span>
                    <a
                      href="tel:9715877938"
                      className="hover:text-[#FFB800] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
                    >
                      97158 77938
                    </a>
                  </div>
                </div>
              </div>

              <p
                className="mt-4 text-[20px] italic leading-[1.45] text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif" }}
              >
                Let&apos;s make your next event sparkle!
              </p>

              <form onSubmit={handleSubscribe} className="mt-5" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Your email address
                </label>
                <div className="flex items-center rounded-full border border-white/55 bg-[#08091C]/90 p-1 focus-within:border-[#FFB800] transition-colors">
                  <Mail className="w-5 h-5 text-[#FFB800] shrink-0 ml-3.5" aria-hidden="true" />
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full min-w-0 bg-transparent px-3 py-2.5 text-[18px] text-white placeholder:text-white/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="shrink-0 rounded-full bg-[#FFB800] text-[#08091C] px-6 py-2.5 text-[18px] font-bold tracking-[0.03em] uppercase hover:bg-[#ffc933] transition-colors duration-200 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? '...' : 'SUBSCRIBE'}
                  </button>
                </div>

                {statusMessage && (
                  <p
                    role={isError ? 'alert' : 'status'}
                    className={`mt-2.5 text-[15px] leading-snug ${
                      isError ? 'text-red-300' : 'text-[#FFB800]'
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Full-width horizontal golden separator */}
        <div className="w-full border-t-2 border-[#FFB800]/80">
          <div className="max-w-[1840px] mx-auto px-6 md:px-10 lg:px-12 xl:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[19px] font-normal text-white text-center sm:text-left">
              © 2026 Sparkling Events. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/sparkling_entertainments/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sparkling Events on Instagram"
                className="w-[38px] h-[38px] rounded-full bg-[#FFB800] text-[#08091C] flex items-center justify-center hover:bg-[#ffc933] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
              >
                <Instagram className="w-5 h-5" strokeWidth={2.2} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sparkling Events on Facebook"
                className="w-[38px] h-[38px] rounded-full bg-[#FFB800] text-[#08091C] flex items-center justify-center hover:bg-[#ffc933] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
              >
                <Facebook className="w-5 h-5" strokeWidth={2.2} />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sparkling Events on YouTube"
                className="w-[38px] h-[38px] rounded-full bg-[#FFB800] text-[#08091C] flex items-center justify-center hover:bg-[#ffc933] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB800]"
              >
                <Youtube className="w-5 h-5" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
