import { ArticleWithSentiment } from '../types/api'
import SentimentBadge from './SentimentBadge'

interface ArticleCardProps {
  article: ArticleWithSentiment
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const date = new Date(article.publishedAt).toLocaleDateString()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-4 border-l-4 transition-all hover:shadow-lg border-gray-200 dark:border-gray-700"
      style={{
        borderLeftColor: article.sentiment.label === 'positive' ? '#28a745' : article.sentiment.label === 'negative' ? '#dc3545' : '#ffc107'
      }}>
      <div className="flex justify-between items-start gap-3 mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1 dark:text-white">{article.title}</h3>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {article.source} • {date}
          </p>
        </div>
        <SentimentBadge label={article.sentiment.label} />
      </div>

      {article.description && (
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">
          {article.description}
        </p>
      )}

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-600 dark:text-gray-400">
          Score: {article.sentiment.score.toFixed(3)}
        </span>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Read More
        </a>
      </div>
    </div>
  )
}
