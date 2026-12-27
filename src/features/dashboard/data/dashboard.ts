export const statistics = [
  {
    value: '12',
    label: 'Day Streak',
    tone: 'orange',
    points: [8, 12, 10, 17, 15, 21, 19, 26, 24, 30],
  },
  {
    value: '1,250',
    label: 'Words Learned',
    tone: 'blue',
    points: [6, 10, 9, 14, 13, 19, 17, 24, 23, 30],
  },
  {
    value: '78%',
    label: 'Overall Progress',
    tone: 'purple',
    points: [7, 9, 15, 13, 18, 17, 23, 22, 27, 30],
  },
] as const

export const modules = [
  {
    name: 'Vocabulary',
    description: 'Build your word bank',
    path: '/vocabulary',
    tone: 'blue',
  },
  {
    name: 'Grammar',
    description: 'Master the rules',
    path: '/grammar',
    tone: 'purple',
  },
  {
    name: 'Listening',
    description: 'Train your listening',
    path: '/listening',
    tone: 'green',
  },
  {
    name: 'Speaking',
    description: 'Improve speaking',
    path: '/speaking',
    tone: 'orange',
  },
  {
    name: 'TOEIC Practice',
    description: 'Prepare for the test',
    path: '/toeic',
    tone: 'pink',
  },
] as const

export const learningProgress = {
  percent: 78,
  items: [
    { label: 'Vocabulary', done: true },
    { label: 'Grammar', done: true },
    { label: 'Listening', done: true },
    { label: 'Speaking', done: false },
  ],
}

export const dailyGoal = { current: 20, target: 30 }
