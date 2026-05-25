'use client'

import { motion } from 'framer-motion'
import { Flame, ArrowRight } from 'lucide-react'

export function HeroTile({ streak }: { streak: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 grain"
    >
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Welcome back, Alex
          </h1>
          <p className="mt-3 max-w-md text-neutral-400">
            You have {streak} active courses. Your consistency is paying off — keep the momentum!
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span className="text-sm font-semibold text-orange-400">{streak} day streak</span>
          </div>
          <button className="flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors">
            Continue Learning
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
    </motion.div>
  )
}