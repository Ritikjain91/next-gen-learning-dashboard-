'use client'

import { motion } from 'framer-motion'

export function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-neutral-800">
      <motion.div
        className="absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.4,
        }}
        style={{ originX: 0 }}
      />
    </div>
  )
}