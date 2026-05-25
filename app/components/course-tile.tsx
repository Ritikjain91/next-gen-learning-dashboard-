'use client'

import { motion } from 'framer-motion'
import { Course } from '../type/course'
import { ProgressBar } from './progress-bar'
import * as Icons from 'lucide-react'
import { LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  'book-open': Icons.BookOpen,
  'code-2': Icons.Code2,
  brain: Icons.Brain,
  rocket: Icons.Rocket,
  zap: Icons.Zap,
  globe: Icons.Globe,
  cpu: Icons.Cpu,
  database: Icons.Database,
  'bar-chart': Icons.BarChart3,
  layers: Icons.Layers,
}

export function CourseTile({ course }: { course: Course }) {
  const Icon = iconMap[course.icon_name] || Icons.BookOpen

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative h-full min-h-[160px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/80 p-5 grain"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-indigo-500/20" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-800 text-indigo-400">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-xs font-medium tabular-nums text-neutral-500">
            {course.progress}%
          </span>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-neutral-200 line-clamp-2 leading-snug">
            {course.title}
          </h3>
          <div className="mt-3">
            <ProgressBar progress={course.progress} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}