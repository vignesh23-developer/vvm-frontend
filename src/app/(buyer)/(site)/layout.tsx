
'use client'

import Footer from '@/components/layout/Footer/Footer'
import Navbar from '@/components/layout/Navbar/Navbar'
import React from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Gift, Sparkles, PartyPopper } from 'lucide-react'



const AnniversaryBanner = () => {
  const announcement = (
    <div className="flex shrink-0 items-center gap-5 px-6 text-xs sm:gap-6 sm:px-8 sm:text-sm">

      <span className="flex items-center gap-2 font-black tracking-widest text-white [text-shadow:0_1px_8px_rgba(255,255,255,0.25)]">
        <Sparkles className="h-4 w-4 text-yellow-300" />
        1ST ANNIVERSARY CELEBRATION
      </span>

      <span className="text-amber-300">✦</span>

      <span className="relative overflow-hidden rounded-lg border border-yellow-300/70 bg-gradient-to-r from-[#8a4b08] via-[#e9aa24] to-[#8a4b08] px-4 py-2 font-black tracking-wide text-[#281304] shadow-[0_0_18px_rgba(255,190,40,0.4)]">
        <span className="relative z-10">10 AGENTS. 10 SPECIAL GIFTS!</span>
        <span className="pointer-events-none absolute inset-0 animate-[banner-shine_2.5s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </span>

      <span className="text-amber-300">✦</span>

      <span className="font-extrabold tracking-wider text-white">
        ANNIVERSARY APPRECIATION GIVEAWAY
      </span>

      <span className="text-amber-300">✦</span>

      <span className="font-semibold text-white">
        Register &amp; Publish Your Property
      </span>

      <span className="relative overflow-hidden rounded-lg border border-yellow-200 bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-500 px-4 py-2 font-black tracking-wider text-[#351806] shadow-[0_0_20px_rgba(255,190,30,0.5)]">
        ABSOLUTELY FREE!
        <span className="pointer-events-none absolute inset-0 animate-[banner-shine_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </span>

      <span className="text-amber-300">✦</span>

      <span className="font-semibold text-white">
        10 SELECTED AGENTS ANNOUNCED ON
      </span>

      <span className="rounded-md border border-yellow-300/60 bg-yellow-400/10 px-3 py-2 font-black tracking-wider text-yellow-300 shadow-[0_0_12px_rgba(250,204,21,0.15)]">
        1 JANUARY 2027
      </span>

      <span className="text-amber-300">✦</span>

      <span className="relative flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[#ffe18a] via-[#f5b82e] to-[#ffe18a] px-4 py-2 font-black tracking-widest text-[#321604] shadow-[0_0_22px_rgba(255,190,40,0.5)]">
        <PartyPopper className="h-4 w-4" />
        JOIN NOW!
        <span className="pointer-events-none absolute inset-0 animate-[banner-shine_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </span>

      <span className="text-amber-300">✦</span>
    </div>
  )

  return (
    <div className="anniversary-banner sticky top-16 z-[40] flex h-[58px] w-full items-center overflow-hidden border-y border-yellow-400/50 bg-gradient-to-r from-[#1b0a03] via-[#51250b] to-[#1b0a03] shadow-[0_5px_25px_rgba(0,0,0,0.4)]">

      {/* Animated Gold Border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-200 to-transparent opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      {/* Ambient Golden Light */}
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-y-0 w-40 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent blur-xl"
      />

      {/* Scrolling Text */}
      <div className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden">
        <div className="anniversary-track flex w-max items-center whitespace-nowrap">
          {announcement}
          {announcement}
        </div>
      </div>

      {/* Premium Gift Showcase */}
      <div className="relative z-20 flex h-full w-[78px] shrink-0 items-center justify-center overflow-hidden border-l border-yellow-400/50 bg-gradient-to-br from-[#6a350d] via-[#3b1b08] to-[#1b0a03] sm:w-[90px]">

        {/* Outer Glow */}
        <motion.div
          animate={{
            scale: [0.8, 1.4, 0.8],
            opacity: [0.25, 0.7, 0.25],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute h-14 w-14 rounded-full bg-yellow-400/50 blur-xl"
        />

        {/* Animated Gold Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute h-11 w-11 rounded-full border border-dashed border-yellow-300/50"
        />

        {/* Gift Box */}
        <motion.div
          animate={{
            y: [0, -4, 0],
            rotate: [0, -5, 5, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-yellow-100 bg-gradient-to-br from-[#fff0a6] via-[#f8bd35] to-[#c77b0a] shadow-[0_0_22px_rgba(255,196,55,0.65),inset_0_1px_5px_rgba(255,255,255,0.8)]"
        >
          {/* Ribbon */}
          <div className="absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 bg-gradient-to-r from-yellow-100/70 to-amber-100/80" />
          <div className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 bg-gradient-to-b from-yellow-100/70 to-amber-100/80" />

          <Gift
            className="relative z-10 h-5 w-5 text-[#512b0b] drop-shadow-md"
            strokeWidth={2.5}
          />

          {/* Gift Shine */}
          <motion.div
            animate={{ x: [-45, 45] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 0.8,
            }}
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />
        </motion.div>

        {/* Floating Sparkles */}
        <motion.span
          animate={{
            scale: [0.5, 1.4, 0.5],
            opacity: [0.2, 1, 0.2],
            rotate: [0, 20, 0],
          }}
          transition={{ duration: 1.7, repeat: Infinity }}
          className="absolute right-2 top-1"
        >
          <Sparkles className="h-4 w-4 text-yellow-200 drop-shadow-[0_0_5px_rgba(255,220,100,0.9)]" />
        </motion.span>

        <motion.span
          animate={{
            scale: [1, 0.4, 1],
            opacity: [1, 0.2, 1],
          }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="absolute bottom-1 left-2"
        >
          <Sparkles className="h-3 w-3 text-amber-200" />
        </motion.span>
      </div>

      <style jsx>{`
        .anniversary-track {
          animation: anniversary-scroll 36s linear infinite;
          will-change: transform;
        }

        .anniversary-track:hover {
          animation-play-state: paused;
        }

        @keyframes anniversary-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes banner-shine {
          from {
            transform: translateX(-120%);
          }
          to {
            transform: translateX(120%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .anniversary-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}



const SitePageLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  const pathname = usePathname()
  const isLandingPage = pathname === '/'

  return (
    <div className="m-0 p-0">
      <header>
        <Navbar />
      </header>

      {isLandingPage && <AnniversaryBanner />}

      <main className={isLandingPage ? '-mt-6' : ''}>
        {children}
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default SitePageLayout
