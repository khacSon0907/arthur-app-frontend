import {
  BookOpen,
  ClipboardList,
  Headphones,
  LayoutDashboard,
  ListChecks,
  MessagesSquare,
  Settings,
  SpellCheck,
  RotateCcw,
  Layers3,
} from 'lucide-react'

export const navigation = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Vocabulary', path: '/vocabulary', icon: BookOpen },
  { label: 'Grammar', path: '/grammar', icon: SpellCheck },
  { label: 'Listening', path: '/listening', icon: Headphones },
  { label: 'Speaking', path: '/speaking', icon: MessagesSquare },
  { label: 'TOEIC Practice', path: '/toeic', icon: ClipboardList },
  { label: 'Quizzes', path: '/quizzes', icon: ListChecks },
  { label: 'Review', path: '/review', icon: RotateCcw },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export const moduleIcons = {
  Vocabulary: BookOpen,
  Grammar: SpellCheck,
  Listening: Headphones,
  Speaking: MessagesSquare,
  'TOEIC Practice': Layers3,
}
