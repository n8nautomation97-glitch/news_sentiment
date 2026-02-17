import { Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

export default function Navbar() {
  const { isDark, toggle } = useTheme()

  return (
    <nav className="bg-gray-900 dark:bg-black text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:text-blue-400 transition">
          🌍 News Sentiment Visualizer
        </Link>

        <div className="flex items-center gap-4">
          <a href="/#trending" className="hover:text-blue-400 transition">
            Trending
          </a>
          <button
            onClick={toggle}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
