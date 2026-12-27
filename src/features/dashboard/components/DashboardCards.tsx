import { useId } from 'react'
import { Link } from 'react-router'
import {
  Check,
  Circle,
  Flame,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Target,
  Quote,
} from 'lucide-react'
import { moduleIcons } from '@/shared/navigation'
import {
  dailyGoal,
  learningProgress,
  modules,
  statistics,
} from '../data/dashboard'
import styles from './Dashboard.module.scss'

const statIcons = [Flame, BookOpen, TrendingUp]

function Sparkline({ points }: { points: readonly number[] }) {
  const id = useId().replace(/:/g, '')
  const coords = points.map((y, i) => i * 8 + 2 + ',' + (36 - y)).join(' ')
  return (
    <svg className={styles.sparkline} viewBox="0 0 78 36" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".25" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={'2,36 ' + coords + ' 74,36'} fill={'url(#' + id + ')'} />
      <polyline
        points={coords}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Statistics() {
  return (
    <section className={styles.stats} aria-label="Learning statistics">
      {statistics.map((stat, i) => {
        const Icon = statIcons[i]
        return (
          <article
            className={styles.statCard}
            data-tone={stat.tone}
            key={stat.label}
          >
            <span className={styles.statIcon}>
              <Icon size={23} />
            </span>
            <div className={styles.statText}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
            <Sparkline points={stat.points} />
          </article>
        )
      })}
    </section>
  )
}

export function ModulePicker() {
  return (
    <section className={styles.modulesSection}>
      <div className={styles.sectionHeading}>
        <h2>Choose a Module</h2>
        <span>Explore your learning paths</span>
      </div>
      <div className={styles.modules}>
        {modules.map((module) => {
          const Icon = moduleIcons[module.name]
          return (
            <Link
              key={module.name}
              to={module.path}
              className={styles.moduleCard}
              data-tone={module.tone}
            >
              <span className={styles.moduleIcon}>
                <Icon size={25} />
              </span>
              <ArrowUpRight className={styles.moduleArrow} size={17} />
              <strong>{module.name}</strong>
              <small>{module.description}</small>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function LearningProgress() {
  const circumference = 2 * Math.PI * 48
  return (
    <section className={styles.progressCard}>
      <h2>Your Learning Progress</h2>
      <div className={styles.progressBody}>
        <div className={styles.ring}>
          <svg viewBox="0 0 112 112" aria-hidden="true">
            <circle
              cx="56"
              cy="56"
              r="48"
              fill="none"
              stroke="var(--line)"
              strokeWidth="9"
            />
            <circle
              cx="56"
              cy="56"
              r="48"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={
                circumference * (1 - learningProgress.percent / 100)
              }
              transform="rotate(-90 56 56)"
            />
          </svg>
          <div>
            <strong>{learningProgress.percent}%</strong>
            <small>Completed</small>
          </div>
        </div>
        <ul className={styles.checklist}>
          {learningProgress.items.map((item) => (
            <li key={item.label}>
              {item.done ? (
                <Check className={styles.checked} size={18} />
              ) : (
                <Circle className={styles.pending} size={18} />
              )}
              <span>{item.label}</span>
              <small>{item.done ? 'Complete' : 'In progress'}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function GoalAndQuote() {
  const percent = (dailyGoal.current / dailyGoal.target) * 100
  return (
    <div className={styles.goalColumn}>
      <section className={styles.goalCard}>
        <div className={styles.goalTitle}>
          <Target size={21} />
          <h2>Today's Goal</h2>
        </div>
        <div className={styles.goalNumbers}>
          <strong>
            {dailyGoal.current} / {dailyGoal.target}
          </strong>
          <span>minutes</span>
        </div>
        <div
          className={styles.goalTrack}
          role="progressbar"
          aria-label="Today's goal"
          aria-valuenow={dailyGoal.current}
          aria-valuemin={0}
          aria-valuemax={dailyGoal.target}
        >
          <span style={{ width: percent + '%' }} />
        </div>
        <Link className={styles.goalLink} to="/review">
          Keep practicing <ArrowRight size={16} />
        </Link>
      </section>
      <blockquote className={styles.quoteCard}>
        <Quote size={23} />
        <p>Small steps every day lead to big results.</p>
      </blockquote>
    </div>
  )
}
