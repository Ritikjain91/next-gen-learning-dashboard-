'use client'

import { motion } from 'framer-motion'

const levels = [
  0, 1, 2, 2, 3, 1, 0, 2, 3, 3, 1, 0, 2, 1, 3, 2, 1, 0, 2, 3, 1, 2, 0, 1, 3, 2, 1, 0, 2, 3, 1, 2, 0, 1, 3,
]

const levelColors = [
  'bg-neutral-800',
  'bg-neutral-700',
  'bg-indigo-900/50',
  'bg-indigo-500/70',
]

export function ActivityTile() {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/80 p-6 grain"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-neutral-200">Learning Activity</h3>
          <span className="text-xs text-neutral-500">Last 5 weeks</span>
        </div>

        <div className="mt-6 grid grid-cols-7 gap-1.5">
          {levels.map((level, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.015 + 0.5 }}
              className={`aspect-square rounded-sm ${levelColors[level]}`}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs text-neutral-500">
          <span>Less</span>
          <div className="flex gap-1">
            {levelColors.map((color, i) => (
              <div key={i} className={`h-3 w-3 rounded-sm ${color}`} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </motion.div>
  )
}