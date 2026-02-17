import { useParams, useNavigate } from 'react-router-dom'
import { useCountrySentiment } from '../hooks/useSentiment'
import Loading from '../components/Loading'
import Error from '../components/Error'
import SentimentBadge from '../components/SentimentBadge'
import ArticleCard from '../components/ArticleCard'
import { formatNumber } from '../utils/sentiment'

export default function CountryDetail() {
  const { code } = useParams<{ code: string }>()
  const navigate = useNavigate()
  const { data, isLoading, error } = useCountrySentiment(code!)

  if (isLoading) return <Loading />
  if (error) return <Error message={(error as Error).message} />
  if (!data) return <Error message="Country not found" />

  const { country, sentiment, articles } = data

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded transition"
        >
          ← Back
        </button>
        <div>
          <div className="flex items-center gap-4">
            {country.flag && (
              <img
                src={country.flag}
                alt={country.name}
                style={{ width: '80px', height: '60px', objectFit: 'contain' }}
              />
            )}
            <div>
              <h1 className="text-4xl font-bold">{country.name}</h1>
              <div className="mt-2">
                <SentimentBadge label={sentiment.label} score={sentiment.score} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Country Info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {country.capital && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Capital</p>
            <p className="font-semibold">{country.capital}</p>
          </div>
        )}
        {country.region && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Region</p>
            <p className="font-semibold">{country.region}</p>
          </div>
        )}
        {country.population && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Population</p>
            <p className="font-semibold">{formatNumber(country.population)}</p>
          </div>
        )}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Articles</p>
          <p className="font-semibold">{sentiment.article_count}</p>
        </div>
      </div>

      {/* Sentiment Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Sentiment Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">Overall Sentiment Score</p>
            <div className="text-5xl font-bold" style={{ color: sentiment.score > 0 ? '#28a745' : sentiment.score < 0 ? '#dc3545' : '#ffc107' }}>
              {sentiment.score.toFixed(3)}
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
              Range: -1 (most negative) to 1 (most positive)
            </p>
          </div>
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">Classification</p>
            <div className="text-3xl">
              <SentimentBadge label={sentiment.label} />
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm">
              Based on analysis of {sentiment.article_count} recent articles
            </p>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Recent Articles</h2>
        {articles && articles.length > 0 ? (
          <div className="space-y-4">
            {articles.map((article, idx) => (
              <ArticleCard key={idx} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No articles found</p>
        )}
      </div>
    </div>
  )
}
