import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LoginPage } from '@/features/auth'
import { LessonsPage, LessonDetailPage } from '@/features/lessons'
import { FlashcardsPage } from '@/features/flashcards'
import { AdminLessonsPage } from '@/features/admin'
import { DashboardPage } from '@/features/dashboard'
import { PracticePage } from '@/features/practice'
import { ProfilePage } from '@/features/profile'
import { ProgressPage } from '@/features/progress'
import { EmptyPage } from '@/shared/components/EmptyPage'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { ThemeProvider } from '@/shared/components/layout/ThemeProvider'

export function AppRouter() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/settings" element={<EmptyPage />} />
            <Route path="/practice/:module" element={<EmptyPage />} />
            {[
              'vocabulary',
              'grammar',
              'listening',
              'speaking',
              'toeic',
              'quizzes',
              'review',
              'settings',
            ].map((path) => (
              <Route key={path} path={'/' + path} element={<EmptyPage />} />
            ))}
            <Route path="/lessons" element={<LessonsPage />} />
            <Route path="/lessons/:id" element={<LessonDetailPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/admin/lessons" element={<AdminLessonsPage />} />
            <Route path="*" element={<EmptyPage label="404" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
