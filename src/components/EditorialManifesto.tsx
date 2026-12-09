import { motion } from 'motion/react';

function InlineStar({ className = 'w-5 h-5 md:w-7 md:h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block align-middle mx-2.5 md:mx-3.5 -mt-1.5 ${className}`}
    >
      <path d="M12 2l2.9 6.7L22 9.4l-5.4 4.7 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.4l7.1-.7L12 2z" />
    </svg>
  );
}

export function EditorialManifesto() {
  return (
    <div id="about" className="bg-[#FFF6F1] text-[#141210]">
      {/* Opening Manifesto */}
      <section className="pt-16 md:pt-24 pb-12 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1100px] mx-auto px-6 text-center"
        >
          <h2 className="font-display text-[30px] sm:text-[40px] md:text-[52px] leading-[1.22] tracking-[0.025em] uppercase">
            <span className="block">
              <span className="text-[#5C554F]">WE ARE THE ROUTE TO </span>
              <span className="text-[#141210]">GLORY</span>
            </span>
            <span className="block mt-1">
              <span className="text-[#5C554F]">THE ROUTE TO </span>
              <span className="text-[#141210]">GREATNESS</span>
              <InlineStar className="w-5 h-5 md:w-7 md:h-7 text-[#6E665F]" />
              <span className="text-[#5C554F]">THE ROUTE TO </span>
              <span className="text-[#141210]">SUCCESS</span>
            </span>
          </h2>
        </motion.div>

        {/* Full-bleed live event spotlight with vertically centered copy on the left */}
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 md:mt-16 w-full overflow-hidden"
        >
          <img
            src="/assets/route/live-event-crowd.jpg"
            alt="Live entertainment event crowd and illuminated stage captured from behind a presenter"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-[460px] sm:h-[540px] md:h-[640px] lg:h-[740px] object-cover object-center block select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/45 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/40 md:to-transparent"
          />
          <figcaption className="absolute inset-0 flex items-center">
            <div className="w-full md:w-[44%] px-6 sm:px-10 lg:px-12 flex justify-center">
              <p className="max-w-[460px] text-center text-[15px] sm:text-[16px] md:text-[18px] leading-[1.8] text-white text-pretty drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                We are <strong className="font-semibold text-white">The Route</strong> - we build
                talents and careers which we do with passion and a vision to help our clients grow
                and shine. With some of the most seasoned talent managers from across the country,
                we pride ourselves on great expertise within the team, having immaculate knowledge
                on all verticals of the film industry.
              </p>
            </div>
          </figcaption>
        </motion.figure>
      </section>

      {/* WHO WE ARE — matches Screenshot 4 */}
      <section className="max-w-[1040px] mx-auto px-6 py-14 md:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-[32px] md:text-[42px] tracking-[0.03em] text-[#141210] uppercase">
            WHO WE ARE
          </h2>

          <blockquote className="mt-7 md:mt-9 font-display text-[28px] sm:text-[38px] md:text-[48px] leading-[1.24] tracking-[0.02em] text-[#58524C] uppercase max-w-[860px] mx-auto">
            “WE ARE UNITED BY OUR PASSION FOR ART, POWERED BY THE AURA OF OUR CLIENTS AND UPLIFTED
            BY THE MOTIVATION OF OUR VISION.”
          </blockquote>

          <div className="mt-10 md:mt-12">
            <a
              href="#talent"
              className="brush-cta font-display text-[20px] md:text-[22px] tracking-[0.08em] uppercase px-9 py-3 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141210]"
            >
              EXPLORE
            </a>
          </div>
        </motion.div>
      </section>

      {/* WHAT MAKES US DIFFERENT — matches Screenshots 5 & 6 */}
      <section className="max-w-[1100px] mx-auto px-6 pt-12 md:pt-20 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-[32px] md:text-[42px] tracking-[0.03em] text-[#141210] uppercase">
            WHAT MAKES US DIFFERENT
          </h2>

          <p className="mt-6 max-w-[580px] mx-auto text-[15px] md:text-[16px] leading-[1.78] text-[#4C4640]">
            We help our clients find{' '}
            <strong className="font-semibold text-[#141210]">The Route</strong> to being culturally
            significant and etching a name for themselves amongst the stars. This is what sets us
            apart from the rest.
          </p>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 md:mt-16 max-w-[740px] mx-auto pb-8"
        >
          <img
            src="/assets/route/actress-portrait.png"
            alt="Monochrome editorial portrait of an actress emerging above a golden star-grid frame"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-auto mx-auto block select-none"
          />
          {/* Golden star-pin descending from the lower edge — matches Screenshot 6 */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 flex flex-col items-center"
          >
            <svg
              viewBox="0 0 32 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-14 text-[#D48F20]"
            >
              <path
                d="M16 2l3.4 8.2L28 11l-6.6 5.6L23.4 25 16 20.4 8.6 25l2-8.4L4 11l8.6-.8L16 2z"
                fill="currentColor"
              />
              <rect x="14.75" y="19" width="2.5" height="33" rx="1.25" fill="currentColor" />
            </svg>
          </div>
        </motion.figure>

        {/* Camera Illustration leading directly into WHAT WE DO — matches Screenshot 6 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-20 flex justify-center"
        >
          <img
            src="/assets/route/camera-emblem.png"
            alt="Hand-illustrated monochrome DSLR camera with mounted flash representing film and visual storytelling"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-[155px] sm:w-[185px] md:w-[215px] h-auto select-none"
          />
        </motion.div>
      </section>
    </div>
  );
}
