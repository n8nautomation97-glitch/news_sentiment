import { useNavigate } from 'react-router-dom'
import { CountrySentiment } from '../types/api'
import SentimentBadge from './SentimentBadge'
import { getSentimentColor } from '../utils/sentiment'

interface CountryCardsProps {
  data: CountrySentiment[]
}

export default function CountryCards({ data }: CountryCardsProps) {
  const navigate = useNavigate()

  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-gray-500">No countries available</div>
  }

  const sorted = [...data].sort((a, b) => b.sentiment.score - a.sentiment.score)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {sorted.map((country) => (
        <div
          key={country.code}
          onClick={() => navigate(`/country/${country.code}`)}
          className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg dark:shadow-gray-900 p-4 cursor-pointer transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-gray-700"
        >
          <img
            src={country.flag}
            alt={country.country}
            style={{ width: '70px', height: '50px', objectFit: 'contain' }}
            className="mb-3"
          />
          <h3 className="font-bold text-lg mb-2">{country.country}</h3>
          <div className="mb-3">
            <SentimentBadge label={country.sentiment.label} />
          </div>
          <div className="text-2xl font-bold mb-2" style={{ color: getSentimentColor(country.sentiment.label) }}>
            {country.sentiment.score.toFixed(3)}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Articles: {country.sentiment.article_count}
          </p>
          <button className="w-full px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm">
            Details →
          </button>
        </div>
      ))}
    </div>
  )
}
