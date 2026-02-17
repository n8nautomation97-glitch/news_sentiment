import { useState } from 'react'
import { useGlobalSentiment, useTrending } from '../hooks/useSentiment'
import { useWebSocket } from '../hooks/useWebSocket'
import Loading from '../components/Loading'
import Error from '../components/Error'
import FilterBar from '../components/FilterBar'
import WorldMap from '../components/WorldMap'
import SentimentChart from '../components/SentimentChart'
import CountryCards from '../components/CountryCards'
import ArticleCard from '../components/ArticleCard'

export default function Dashboard() {
  const [selectedStates, setSelectedStates] = useState<string[]>([])
  const [sentimentFilter, setSentimentFilter] = useState<string>('all')

  // Fetch India news (states are filtered client-side, not via API)
  const { data: globalData, isLoading, error } = useGlobalSentiment()
  const { data: trendingData } = useTrending()
  const { data: liveData, isConnected } = useWebSocket()

  const displayData = liveData || globalData

  // Filter articles by selected states
  const filterArticlesByStates = (articles: any[]) => {
    if (selectedStates.length === 0) return articles // Show all if no states selected

    return articles.filter((article) => {
      const title = article.title?.toLowerCase() || ''
      const description = article.description?.toLowerCase() || ''
      const content = title + ' ' + description

      return selectedStates.some(state => content.includes(state.toLowerCase()))
    })
  }

  // Get filtered articles
  const filteredArticles = displayData ? filterArticlesByStates(displayData[0]?.articles || []) : []

  // Apply sentiment filter client-side
  const filteredData =
    sentimentFilter === 'all'
      ? displayData
      : displayData?.filter(c => c.sentiment.label === sentimentFilter)

  // Show loading only if we have no data at all and still loading
  if (isLoading && !displayData) return <Loading />

  // Show error only if we have no data and there's an error
  if (error && !displayData) return <Error message={(error as Error).message} />

  // Show error if still no data after loading/error checks
  if (!displayData) return <Error message="No data available" />

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-4">🇮🇳 India News Sentiment Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Analyzing sentiment across India
          {selectedStates.length > 0 && ` • Filtered to ${selectedStates.length} state(s)`}
          • {filteredArticles.length} articles
        </p>
        {isConnected && (
          <div className="mt-2 inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Live updates enabled
          </div>
        )}
      </div>

      {/* Filter Bar */}
      <FilterBar
        selectedStates={selectedStates}
        onStatesChange={setSelectedStates}
        sentimentFilter={sentimentFilter}
        onSentimentChange={setSentimentFilter}
      />

      {/* Legend */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-4 border border-gray-200 dark:border-gray-700">
        <h2 className="font-semibold mb-3">Sentiment Legend</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Positive</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Neutral</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Negative</span>
          </div>
        </div>
      </div>

      {/* World Map */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">India Map</h2>
        <WorldMap data={filteredData || []} />
      </div>

      {/* Sentiment Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Overall Sentiment</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Sentiment based on filtered articles</p>
        <SentimentChart data={filteredData || []} />
      </div>

      {/* Country Cards */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">India Overview</h2>
        <CountryCards data={filteredData || []} />
      </div>

      {/* Articles Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">
          News Articles {selectedStates.length > 0 ? `from ${selectedStates.join(', ')}` : 'from India'}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
        </p>
        {filteredArticles && filteredArticles.length > 0 ? (
          <div className="space-y-4">
            {filteredArticles.slice(0, 10).map((article, idx) => (
              <ArticleCard key={idx} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">
            No articles found
            {selectedStates.length > 0 && ' for the selected states'}. Try selecting different states or clearing the filter.
          </p>
        )}
      </div>

      {/* Trending Topics */}
      <div id="trending" className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-gray-900 p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Trending Topics Globally</h2>
        {trendingData && trendingData.length > 0 ? (
          <div className="space-y-4">
            {trendingData.slice(0, 5).map((article, idx) => (
              <ArticleCard key={idx} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No trending articles found</p>
        )}
      </div>
    </div>
  )
}
