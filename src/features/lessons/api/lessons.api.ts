import { apiClient } from '@/shared/api/client'
import type { Lesson } from '../types'

export async function getLessons() {
  const { data } = await apiClient.get<Lesson[]>('/lessons')
  return data
}

export async function getLesson(id: string) {
  const { data } = await apiClient.get<Lesson>(
    `/lessons/${encodeURIComponent(id)}`,
  )
  return data
}
