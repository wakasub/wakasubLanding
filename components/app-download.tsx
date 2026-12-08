"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Store links. These are the same two URLs the footer uses, kept here as the
 * single source for this section so the band and the footer cannot drift apart
 * if a listing ever moves.
 */
const stores = [
  {
    name: "Google Play",
    hint: "Get it on",
    href: "https://play.google.com/store/apps/details?id=com.wakasub.vtu",
    /* The Play glyph is four fixed brand colours, so it ships as an asset
       rather than as a currentColor path like the Apple mark below. */
    logo: (
      <Image
        src="/ww1.svg"
        alt=""
        width={26}
        height={28}
        unoptimized
        className="h-7 w-auto shrink-0"
      />
    ),
  },
  {
    name: "App Store",
    hint: "Download on the",
    href: "https://apps.apple.com/ng/app/wakasub-data-bills-and-more/id6777371534",
    logo: <AppleMark />,
  },
];

/** Apple's wordless mark, drawn in currentColor so it follows the button text. */
function AppleMark() {
  return (
    <svg
      viewBox="0 0 814 1000"
      fill="currentColor"
      aria-hidden="true"
      className="h-7 w-auto shrink-0"
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.2z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/**
 * Inverted closing band that sends visitors to the mobile app.
 *
 * The surface is `bg-foreground`, the site's existing inverted-panel idiom: it
 * is near-black in the light theme and flips to near-white in the dark one, and
 * the offset `btn-neu` shadow on the store buttons flips with it (see the
 * `:is(.bg-foreground, .bg-primary)` rule in globals.css). Everything on the
 * band is therefore written in `background`/`foreground` pairs rather than in
 * literal black and white.
 *
 * The phone is deliberately cut off by the foot of the section, so the band
 * ends on a hairline floor rather than on a full device.
 */
export function AppDownload() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative overflow-hidden bg-foreground text-background"
    >
      <div className="mx-auto w-full max-w-7xl px-6 pt-24 md:pt-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/*
            The metallic fade is applied per line rather than to the whole
            heading. Across one tall block the last line would bottom out at
            the gradient's faint end; per line, every line starts bright.
          */}
          <h2
            id="download-title"
            className="text-5xl font-bold leading-[0.95] md:text-7xl"
          >
            <span className="title-glow block">Airtime, data, bills.</span>
            <span className="title-glow block">One tap.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-background/60">
            Free to download. Buy airtime and data, pay bills and claim
            rewards, all in one app.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {stores.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neu flex items-center gap-3 bg-background px-6 py-3 text-foreground transition-colors hover:bg-background/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
            >
              {s.logo}
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[11px] text-foreground/60">{s.hint}</span>
                <span className="text-base font-bold tracking-tight">
                  {s.name}
                </span>
              </span>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Device, cropped by its own clip box so it runs off the foot of the band. */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="relative mt-16 md:mt-24"
      >
        <div
          aria-hidden
          className="glow-white pointer-events-none absolute left-1/2 top-8 h-[420px] w-[420px] -translate-x-1/2 opacity-[0.06] md:h-[560px] md:w-[560px]"
        />

        <div className="relative mx-auto h-[300px] w-[232px] overflow-hidden md:h-[420px] md:w-[300px] lg:h-[438px] lg:w-[336px]">
          {/*
            The frame is square, per the site-wide no-radius rule. The capture
            is a full-bleed phone screenshot with no corner mask of its own, so
            the bezel and its hairline rim are what make it read as a handset.
          */}
          <div className="bg-neutral-950 p-2 shadow-2xl shadow-black/50 ring-1 ring-background/15">
            <Image
              src="/app-screen.png"
              alt="The Wakasub app home screen, showing the account balance, recent transactions and services for airtime, data, bills and giveaways."
              width={1170}
              height={2532}
              sizes="(min-width: 1024px) 336px, (min-width: 768px) 300px, 232px"
              className="w-full"
            />
          </div>
        </div>

        {/* Floor line the device appears to stand on. */}
        <div className="relative mx-auto h-px w-full max-w-3xl bg-background/20" />
      </motion.div>
    </section>
  );
}
