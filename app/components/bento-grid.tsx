'use client'

import { motion } from 'framer-motion'
import { Course } from '../type/course'
import { HeroTile } from './hero-tile'
import { CourseTile } from './course-tile'
import { ActivityTile } from './activity-tile'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 24,
    },
  },
}

export function BentoGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 auto-rows-min"
    >
      <motion.article variants={item} className="md:col-span-2 lg:col-span-2 lg:row-span-2">
        <HeroTile streak={12} />
      </motion.article>

      {courses.map((course) => (
        <motion.article key={course.id} variants={item}>
          <CourseTile course={course} />
        </motion.article>
      ))}

      <motion.article variants={item} className="md:col-span-2 lg:col-span-2 lg:row-span-2">
        <ActivityTile />
      </motion.article>
    </motion.section>
  )
}