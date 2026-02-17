import { SentimentLabel } from '../types/api'
import { getSentimentTailwindClass } from '../utils/sentiment'

interface SentimentBadgeProps {
  label: SentimentLabel
  score?: number
}

export default function SentimentBadge({ label, score }: SentimentBadgeProps) {
  const colors = {
    positive: 'bg-green-500 dark:bg-green-600 text-white',
    neutral: 'bg-yellow-500 dark:bg-yellow-600 text-black',
    negative: 'bg-red-500 dark:bg-red-600 text-white',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${colors[label]}`}>
      {label.toUpperCase()}
      {score !== undefined && ` (${score.toFixed(3)})`}
    </span>
  )
}
