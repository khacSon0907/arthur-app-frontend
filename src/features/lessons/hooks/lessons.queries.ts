import { useQuery } from '@tanstack/react-query'
import { getLesson, getLessons } from '../api/lessons.api'

export const lessonKeys = {
  all: ['lessons'] as const,
  detail: (id: string) => ['lessons', id] as const,
}

export function useLessons() {
  return useQuery({ queryKey: lessonKeys.all, queryFn: getLessons })
}

export function useLesson(id: string) {
  return useQuery({
    queryKey: lessonKeys.detail(id),
    queryFn: () => getLesson(id),
    enabled: Boolean(id),
  })
}
