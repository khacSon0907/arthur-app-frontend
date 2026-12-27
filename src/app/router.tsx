import { BrowserRouter, Route, Routes } from 'react-router'
import { LoginPage } from '@/features/auth'
import { LessonsPage, LessonDetailPage } from '@/features/lessons'
import { FlashcardsPage } from '@/features/flashcards'
import { AdminLessonsPage } from '@/features/admin'
import { EmptyPage } from '@/shared/components/EmptyPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmptyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/lessons/:id" element={<LessonDetailPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/admin/lessons" element={<AdminLessonsPage />} />
        <Route path="*" element={<EmptyPage label="404" />} />
      </Routes>
    </BrowserRouter>
  )
}
