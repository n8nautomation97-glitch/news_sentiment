import { SentimentLabel } from '../types/api'

export const getSentimentColor = (label: SentimentLabel): string => {
  const colors = {
    positive: '#28a745',
    neutral: '#ffc107',
    negative: '#dc3545',
  }
  return colors[label] || '#6c757d'
}

export const getSentimentTailwindClass = (label: SentimentLabel): string => {
  const classes = {
    positive: 'bg-green-500 dark:bg-green-600',
    neutral: 'bg-yellow-500 dark:bg-yellow-600',
    negative: 'bg-red-500 dark:bg-red-600',
  }
  return classes[label] || 'bg-gray-500'
}

export const getSentimentBadgeClass = (label: SentimentLabel): string => {
  const classes = {
    positive: 'success',
    neutral: 'warning',
    negative: 'danger',
  }
  return classes[label] || 'secondary'
}

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num)
}
