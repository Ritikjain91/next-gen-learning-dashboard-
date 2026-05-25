import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Course } from '../type/course'

function getEnvVars() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL')
  if (!key) throw new Error('Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY')

  return { url, key }
}

export async function getCourses(): Promise<Course[]> {
  const { url, key } = getEnvVars()
  const cookieStore = await cookies()

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() { return cookieStore.getAll() },
      setAll() {},
    },
  })

  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Supabase error:', error.message)
    throw new Error('Failed to fetch courses from database')
  }

  return data ?? []
}