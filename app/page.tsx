import { getCourses } from './lib/Superbase'
import { Sidebar } from './components/sidebar'
import { BentoGrid } from './components/bento-grid'

export default async function DashboardPage() {
  const courses = await getCourses()

  return (
    <div className="flex min-h-screen bg-neutral-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <BentoGrid courses={courses} />
      </main>
    </div>
  )
}