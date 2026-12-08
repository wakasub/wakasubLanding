"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { DataPricing } from "@/components/data-pricing";
import type { DataPlansPayload, DataPlansSource } from "@/lib/data-plans";
import { RotatingWord } from "@/components/rotating-word";
import TestimonialsMarquee from "@/components/ui/community-testimonial";
import { PathsBackground } from "@/components/ui/background-paths";
import {
  FloatingIconsLayer,
  type FloatingIconItem,
} from "@/components/ui/floating-icons-hero-section";
import { SiteFooter } from "@/components/site-footer";
import { AppDownload } from "@/components/app-download";
import { WhatsAppButton, whatsappChatUrl } from "@/components/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { StarIcon } from "@/components/icons/star";
import { GiftIcon } from "@/components/icons/gift";
import { TrophyIcon } from "@/components/icons/trophy";
import { CoinsIcon } from "@/components/icons/coins";
import { BanknoteIcon } from "@/components/icons/banknote";
import { TicketIcon } from "@/components/icons/ticket";
import { PartyPopperIcon } from "@/components/icons/party-popper";
import { Share2Icon } from "@/components/icons/share-2";
import { BadgePercentIcon } from "@/components/icons/badge-percent";
import { WifiIcon } from "@/components/icons/wifi";
import { ZapIcon } from "@/components/icons/zap";
import { WalletIcon } from "@/components/icons/wallet";
import { SparklesIcon } from "@/components/icons/sparkles";
import { LockIcon } from "@/components/icons/lock";
import { CheckIcon } from "@/components/icons/check";
import { MousePointerClickIcon } from "@/components/icons/mouse-pointer-click";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* ── Data ── */

const tickerTop = [
  { icon: SmartphoneIcon, label: "₦200 airtime → 50 winners" },
  { icon: BanknoteIcon, label: "Ada won ₦5,000 cash" },
  { icon: WifiIcon, label: "1GB data × 30 members" },
  { icon: GiftIcon, label: "Tobi's giveaway · LIVE" },
  { icon: SmartphoneIcon, label: "₦100 airtime claimed" },
  { icon: BanknoteIcon, label: "₦20,000 split 10 ways" },
];

const tickerBottom = [
  { icon: TrophyIcon, label: "Chidi rewarded the group chat" },
  { icon: WifiIcon, label: "2GB data won · just now" },
  { icon: SmartphoneIcon, label: "₦500 airtime · instant" },
  { icon: SparklesIcon, label: "Members-only reward" },
  { icon: BanknoteIcon, label: "Cash credited in seconds" },
  { icon: GiftIcon, label: "Match-day giveaway open" },
];

const howItWorks = [
  {
    n: "01",
    icon: WalletIcon,
    title: "Set it up",
    proof: "₦200 airtime · 50 winners",
    desc: "Pick airtime, data or cash, choose winners and rules. Under a minute.",
  },
  {
    n: "02",
    icon: Share2Icon,
    title: "Share your link",
    proof: "wakasub.com/c/your-link",
    desc: "Drop it on WhatsApp, TikTok, X — one link does it all.",
  },
  {
    n: "03",
    icon: SparklesIcon,
    title: "People claim",
    proof: "Claimed in 3 seconds",
    desc: "Your people tap, claim in seconds, and receiving is always free.",
  },
  {
    n: "04",
    icon: TrophyIcon,
    title: "Winners get paid",
    proof: "₦200 sent to 0803 ••• 4521",
    desc: "Rewards land automatically while you watch the claims roll in.",
  },
];

const testimonials = [
  {
    name: "Tobi A.",
    role: "Content creator",
    location: "Lagos",
    body: "I used to DM winners one by one and buy airtime by hand. Now I set up a campaign, share the link, and everyone gets paid for me. My community looks forward to my giveaways now.",
  },
  {
    name: "Mrs. Bello",
    role: "Group admin",
    location: "Abuja",
    body: "A members-only data reward took our poll turnout from sleepy to packed. Only my people could enter, and Wakasub handled the whole thing.",
  },
  {
    name: "Amaka N.",
    role: "Market vendor",
    location: "Onitsha",
    body: "I won ₦200 airtime and it landed on my phone in seconds. A week later I ran my own little reward for my market group — it's that easy.",
  },
  {
    name: "Chidi E.",
    role: "Freelancer",
    location: "Port Harcourt",
    body: "I split ₦20,000 cash between friends when one of us graduated. They got spendable balance instantly — way better than trying to spray money online.",
  },
  {
    name: "Seun D.",
    role: "Software engineer",
    location: "Lagos",
    body: "I'm picky about apps that promise to be fast. Rewards genuinely land before I close the app, and a claim never quietly fails. It just works.",
  },
  {
    name: "Ngozi A.",
    role: "Fan page owner",
    location: "Ibadan",
    body: "Match-day giveaways keep my audience coming back every week. For the first time I can actually reward the people who show up.",
  },
];

/* Reward ticker pill */
function TickerRow({
  items,
  reverse = false,
}: {
  items: typeof tickerTop;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="relative flex overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        className={`flex shrink-0 items-center gap-3 pr-3 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {doubled.map((p, i) => (
          <span
            key={`${p.label}-${i}`}
            className="inline-flex items-center gap-2 whitespace-nowrap border border-border/70 bg-card px-4 py-2 text-sm font-medium text-foreground/80 shadow-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center bg-primary/10">
              <p.icon size={11} className="text-primary" />
            </span>
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Hero floating icons: the rewards story (give → win), tinted like the rotating word ── */

const heroFloatingIcons: FloatingIconItem[] = [
  {
    id: 1,
    icon: GiftIcon,
    tint: "text-rose-500",
    className: "top-[15%] left-[7%]",
  },
  { id: 2, icon: SmartphoneIcon, className: "top-[13%] right-[8%]" },
  {
    id: 3,
    icon: BanknoteIcon,
    tint: "text-emerald-500",
    className: "top-[36%] left-[4%]",
  },
  {
    id: 4,
    icon: WifiIcon,
    tint: "text-violet-500",
    className: "top-[33%] right-[5%]",
  },
  {
    id: 5,
    icon: TrophyIcon,
    tint: "text-amber-500",
    className: "top-[55%] left-[9%] hidden md:block",
  },
  {
    id: 6,
    icon: CoinsIcon,
    tint: "text-blue-500",
    className: "top-[53%] right-[10%] hidden md:block",
  },
  { id: 7, icon: WalletIcon, className: "top-[5%] left-[24%] hidden lg:block" },
  {
    id: 8,
    icon: TicketIcon,
    tint: "text-violet-500",
    className: "top-[6%] right-[26%] hidden lg:block",
  },
  {
    id: 9,
    icon: PartyPopperIcon,
    tint: "text-rose-500",
    className: "top-[68%] left-[17%] hidden lg:block",
  },
  {
    id: 10,
    icon: ZapIcon,
    tint: "text-amber-500",
    className: "top-[66%] right-[19%] hidden lg:block",
  },
];

/* ── Interactive hero: live claim demo ── */

const demoRewards = [
  {
    icon: SmartphoneIcon,
    amount: "₦200",
    kind: "airtime",
    network: "MTN",
    time: "2.4s",
  },
  {
    icon: WifiIcon,
    amount: "1GB",
    kind: "data",
    network: "Airtel",
    time: "3.1s",
  },
  {
    icon: BanknoteIcon,
    amount: "₦5,000",
    kind: "cash",
    network: "Wallet",
    time: "1.9s",
  },
];

const demoGivers = [
  {
    initial: "T",
    name: "Tobi",
    campaign: "Match-day giveaway",
    phone: "0803 ••• •• 42",
  },
  {
    initial: "A",
    name: "Ada",
    campaign: "10k followers drop",
    phone: "0701 ••• •• 18",
  },
  {
    initial: "C",
    name: "Chidi",
    campaign: "Group reward",
    phone: "0809 ••• •• 73",
  },
];

type DemoStep = "offer" | "sending" | "done";

function Confetti({ seed }: { seed: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2 + seed;
        const dist = 58 + ((i * 37 + seed * 13) % 76);
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 20,
          rotate: (i * 57 + seed * 90) % 360,
          delay: (i % 5) * 0.02,
          tint: i % 3,
          big: i % 4 === 0,
        };
      }),
    [seed],
  );
  const tints = ["bg-primary", "bg-primary/60", "bg-[oklch(0.72_0.14_250)]"];
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden
    >
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className={`absolute ${p.big ? "h-2.5 w-2.5" : "h-1.5 w-1.5"} ${tints[p.tint]}`}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
          animate={{ opacity: 0, x: p.x, y: p.y, scale: 0.4, rotate: p.rotate }}
          transition={{ duration: 0.9, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function LiveClaimDemo() {
  const reduced = useReducedMotion();
  const [round, setRound] = useState(0);
  const [step, setStep] = useState<DemoStep>("offer");

  const reward = demoRewards[round % demoRewards.length];
  const giver = demoGivers[round % demoGivers.length];

  useEffect(() => {
    // An endless loop is hostile to anyone who asked the OS for less motion.
    // Settle on the delivered frame instead, which carries the whole point.
    if (reduced) {
      setStep("done");
      return;
    }

    const durations: Record<DemoStep, number> = {
      offer: 2600,
      sending: 1600,
      done: 2900,
    };
    const next: Record<DemoStep, DemoStep> = {
      offer: "sending",
      sending: "done",
      done: "offer",
    };
    const t = setTimeout(() => {
      if (step === "done") setRound((r) => r + 1);
      setStep(next[step]);
    }, durations[step]);
    return () => clearTimeout(t);
  }, [step, reduced]);

  return (
    <div className="relative w-full max-w-sm" aria-hidden>
      {/* glow */}
      <div className="pointer-events-none absolute -inset-px -z-10 bg-linear-to-b from-primary/30 to-transparent blur-md" />

      <div className="relative overflow-hidden border border-border/70 bg-card/80 p-1.5 shadow-2xl shadow-primary/10 backdrop-blur-xl">
        {/* header */}
        <div className="flex items-center gap-2.5 px-3.5 pb-3 pt-2.5">
          <span className="flex h-8 w-8 items-center justify-center bg-primary/15 text-xs font-bold text-primary">
            {giver.initial}
          </span>
          <div className="min-w-0 flex-1 text-left">
            <p className="truncate text-[13px] font-semibold leading-tight">
              {giver.name}
            </p>
            <p className="truncate text-[11px] leading-tight text-muted-foreground">
              {giver.campaign}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 bg-primary" />
            </span>
            Live
          </span>
        </div>

        {/* body */}
        <div className="relative grid min-h-[228px] place-items-center overflow-hidden bg-background/60 p-5">
          <AnimatePresence mode="wait">
            {step === "offer" && (
              <motion.div
                key="offer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex w-full flex-col items-center"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-primary/12">
                  <reward.icon size={26} className="text-primary" />
                </div>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                  You&apos;ve been sent
                </p>
                <p className="text-2xl font-extrabold leading-tight">
                  {reward.amount}{" "}
                  <span className="text-muted-foreground/80">
                    {reward.kind}
                  </span>
                </p>
                <div className="relative mt-4 w-full">
                  {/* The press lands at ~2.2s, where the cursor finishes its
                      travel, so the button reacts to the tap it is given. */}
                  <motion.div
                    className="flex h-11 w-full items-center justify-center bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/30"
                    animate={reduced ? undefined : { scale: [1, 1, 0.96, 1] }}
                    transition={{
                      duration: 2.5,
                      times: [0, 0.86, 0.92, 1],
                      ease: "easeOut",
                    }}
                  >
                    Claim now
                  </motion.div>
                  {/* auto-tapping cursor */}
                  {!reduced && (
                    <motion.div
                      className="absolute -bottom-1 right-7 text-foreground"
                      initial={{ x: 26, y: 22, opacity: 0 }}
                      animate={{
                        x: [26, 0, 0],
                        y: [22, 0, 0],
                        opacity: [0, 1, 1],
                        scale: [1, 1, 0.82],
                      }}
                      transition={{
                        duration: 1.2,
                        delay: 1.1,
                        times: [0, 0.7, 1],
                        ease: "easeOut",
                      }}
                    >
                      <MousePointerClickIcon
                        size={20}
                        className="drop-shadow"
                      />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {step === "sending" && (
              <motion.div
                key="sending"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex w-full flex-col items-center"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full">
                  <motion.span
                    className="absolute inset-0 border-2 border-primary/20 border-t-primary rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <reward.icon size={22} className="text-primary" />
                </div>
                <p className="mt-4 text-sm font-semibold">
                  Sending {reward.amount} {reward.kind}…
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  to {giver.phone} · {reward.network}
                </p>
                <div className="mt-4 h-1.5 w-44 overflow-hidden bg-border">
                  <motion.div
                    className="h-full bg-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            )}

            {step === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="relative flex w-full flex-col items-center"
              >
                {!reduced && <Confetti seed={round} />}
                <motion.div
                  className="flex h-14 w-14 items-center justify-center bg-primary text-primary-foreground rounded-full"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                >
                  <CheckIcon size={28} />
                </motion.div>
                <p className="mt-3 text-base font-bold">
                  {reward.amount} {reward.kind} delivered
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Landed in {reward.time} · no app switch
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* footer */}
        <div className="flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium text-muted-foreground">
          <LockIcon size={11} className="text-primary" />
          Secured by Wakasub · wakasub.com
        </div>
      </div>
    </div>
  );
}

type LandingPageProps = {
  /** Price feed resolved on the server so the table ships with real prices. */
  initialPlans: DataPlansPayload;
  plansSource: DataPlansSource;
};

export function LandingPage({ initialPlans, plansSource }: LandingPageProps) {
  return (
    <main className="min-h-screen overflow-x-clip pb-20 md:pb-0">
      <Navbar />

      {/* ── 1. HERO (single, centered) ── */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pt-40 pb-16 text-center md:pt-52">
        <div className="bg-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-40" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-background via-background/80 to-background" />
        <PathsBackground className="mask-[linear-gradient(to_bottom,black_5%,black_60%,transparent)]" />
        <div className="glow-primary pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />
        <div className="glow-primary pointer-events-none absolute right-[12%] top-[18%] -z-10 h-72 w-72 opacity-5" />

        <FloatingIconsLayer icons={heroFloatingIcons} />

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="flex w-full max-w-4xl flex-col items-center"
        >
          <motion.h1
            variants={fadeUp}
            className="text-balance text-6xl font-extrabold leading-[0.95] tracking-tight md:text-7xl lg:text-[6.5rem]"
          >
            <span className="title-glow">
              Reward <br className="md:hidden" />
              your
            </span>
            <br />
            <RotatingWord />
            <br />
            <span className="text-gradient">in seconds.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            Share one link. Airtime, data and cash land instantly.
          </motion.p>

          {/*
            Student cue. The headline speaks to the giver, so this is the one
            line that speaks to campus: cheap data first, then the margin for
            anyone reselling it in the hostel. Each half links to the page that
            proves it.
          */}
          <motion.p
            variants={fadeUp}
            className="mt-5 inline-flex max-w-xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 border border-border/60 bg-card/60 px-4 py-2.5 text-sm text-muted-foreground backdrop-blur-sm"
          >
            <span className="bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
              For students
            </span>
            <span>
              <Link
                href="#data-prices"
                className="font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-primary"
              >
                Wholesale data
              </Link>{" "}
              on campus, and a margin when you{" "}
              <Link
                href="/reseller"
                className="font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-primary"
              >
                resell it
              </Link>
              .
            </span>
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              className="h-13 px-9 text-base font-semibold shadow-lg shadow-primary/25"
              asChild
            >
              <Link href="https://app.wakasub.com/register">
                Sign up free
                <ArrowRightIcon className="btn-icon" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-13 px-9 text-base font-medium"
              asChild
            >
              <Link href="#how-it-works">
                See how it works
                <ArrowRightIcon className="btn-icon" />
              </Link>
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm text-muted-foreground"
          >
            Already have an account?{" "}
            <Link
              href="https://app.wakasub.com/login"
              className="font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              Log in
            </Link>
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-3 text-sm text-muted-foreground"
          >
            <div className="flex -space-x-2">
              {["A", "C", "T", "N"].map((c) => (
                <span
                  key={c}
                  className="flex h-7 w-7 items-center justify-center border-2 border-background bg-primary/15 text-[11px] font-bold text-primary"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    size={12}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>
              <span>Loved by 50,000+ Nigerians</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Interactive live-claim demo */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
          className="mt-12 flex w-full justify-center"
        >
          <LiveClaimDemo />
        </motion.div>

        {/* Reward ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-12 flex w-full max-w-5xl flex-col gap-3"
        >
          <TickerRow items={tickerTop} />
          <TickerRow items={tickerBottom} reverse />
        </motion.div>
      </section>

      {/* ── 3.5 RESELLER HINT ── */}
      <section className="py-12 md:py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <Link
              href="/reseller"
              className="group relative flex flex-col items-start gap-5 overflow-hidden border border-border/60 bg-card p-6 transition-colors hover:border-primary/40 md:flex-row md:items-center md:justify-between md:p-8"
            >
              <div className="glow-primary pointer-events-none absolute -right-16 -top-16 h-48 w-48 opacity-10" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10 text-primary">
                  <BadgePercentIcon size={22} />
                </div>
                <div>
                  <span className="mb-1.5 inline-block bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                    For VTU resellers
                  </span>
                  <h2 className="text-xl font-bold leading-tight md:text-2xl">
                    Are you a reseller? Get Nigeria&apos;s best rates.
                  </h2>
                  <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                    Resell airtime, data, cable TV &amp; electricity at
                    wholesale prices — instant delivery, an API, and 24/7
                    support.
                  </p>
                </div>
              </div>
              <span className="relative inline-flex shrink-0 items-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 btn-neu transition-all">
                Explore reselling
                <ArrowRightIcon className="btn-icon" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <DataPricing initialPlans={initialPlans} source={plansSource} />

      {/* ── 11. HOW IT WORKS ── */}
      <section
        id="how-it-works"
        className="relative mx-4 my-12 overflow-hidden bg-foreground py-24 text-background md:py-28"
      >
        <div className="glow-primary pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] opacity-20" />

        <div className="relative mx-auto w-full max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-14 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                How it works
              </p>
              <h2 className="font-display max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                From idea to paid winners.
              </h2>
            </div>
            <Button
              size="lg"
              className="self-start px-10 text-base font-semibold md:self-auto"
              asChild
            >
              <Link href="https://app.wakasub.com/register">
                Create your first campaign
                <ArrowRightIcon className="btn-icon" />
              </Link>
            </Button>
          </motion.div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4"
          >
            {howItWorks.map((s) => (
              <motion.li
                key={s.n}
                variants={fadeUp}
                className="flex flex-col bg-foreground p-7"
              >
                <span
                  aria-hidden
                  className="font-display text-7xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]"
                >
                  {s.n}
                </span>
                <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-background/60">
                  {s.desc}
                </p>
                <div className="mt-8 flex items-center gap-3 border border-white/10 bg-white/5 px-4 py-3 text-sm lg:mt-auto">
                  <s.icon size={16} className="shrink-0 text-primary" />
                  <span className="font-medium text-background/80">
                    {s.proof}
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ── 12. TESTIMONIALS ── */}
      <section id="testimonials" className="overflow-hidden py-24 md:py-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 w-full max-w-7xl px-6 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="title-glow text-4xl font-bold md:text-5xl">
            Creators and winners.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <TestimonialsMarquee
            rows={[
              { id: "r1", items: testimonials.slice(0, 3), duration: "50s" },
              {
                id: "r2",
                items: testimonials.slice(3, 6),
                duration: "62s",
                reverse: true,
              },
            ]}
          />
        </motion.div>
      </section>

      {/* ── 13. FINAL CTA ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="relative mx-auto max-w-4xl overflow-hidden bg-primary px-8 py-20 text-center text-primary-foreground md:px-16"
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-size-[32px_32px]" />
            </div>
            <div className="glow-white pointer-events-none absolute -left-20 -top-20 h-72 w-72 opacity-10" />
            <div className="glow-white pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 opacity-10" />

            <div className="relative">
              <h2 className="title-glow mb-6 text-4xl font-bold leading-tight md:text-6xl">
                Reward your people.
                <br />
                Or get rewarded.
              </h2>
              <p className="mx-auto mb-10 max-w-lg text-lg text-primary-foreground/70">
                Create a campaign in under a minute, or claim your first reward
                in seconds.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="h-14 px-12 text-base font-bold shadow-xl"
                asChild
              >
                <Link href="https://app.wakasub.com/register">
                  Sign up free
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 14. GET THE APP ── */}
      <AppDownload />

      {/* ── 15. FOOTER ── */}
      <SiteFooter />

      {/* ── 16. FLOATING WHATSAPP SUPPORT ── */}
      {/* Mobile sits above the sticky CTA bar; desktop clears the viewport edge. */}
      <WhatsAppButton
        href={whatsappChatUrl("Hi Wakasub, I need help with")}
        className="fixed bottom-24 right-6 z-50 px-5 py-3 md:bottom-16 md:right-8"
      >
        Contact us
      </WhatsAppButton>

      {/* ── 17. STICKY MOBILE CTA ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
        <div className="flex gap-2 border-t border-border/50 bg-background/95 px-4 py-3 shadow-2xl shadow-black/10 backdrop-blur-md">
          <Button
            size="lg"
            variant="outline"
            className="h-12 flex-1 text-base font-semibold"
            asChild
          >
            <Link href="https://app.wakasub.com/login">Log in</Link>
          </Button>
          <Button
            size="lg"
            className="h-12 flex-[1.4] text-base font-semibold"
            asChild
          >
            <Link href="https://app.wakasub.com/register">Sign up free</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
