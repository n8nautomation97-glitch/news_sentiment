/**
 * API Test Page - for debugging filter functionality
 * Navigate to: http://localhost:5173/#/api-test
 */

import { useState } from 'react'

export default function APITest() {
  const [results, setResults] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const testAPI = async (endpoint: string) => {
    setLoading(true)
    setResults(`Loading: ${endpoint}...`)

    try {
      const res = await fetch(`http://localhost:8000${endpoint}`)
      const data = await res.json()

      if (Array.isArray(data)) {
        setResults(
          `✅ Success! Got ${data.length} countries:\n\n` +
          JSON.stringify(data, null, 2)
        )
      } else {
        setResults(`✅ Success!\n\n${JSON.stringify(data, null, 2)}`)
      }
    } catch (error) {
      setResults(`❌ Error: ${(error as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">API Test Page</h1>

      <div className="space-y-4 mb-8">
        <button
          onClick={() => testAPI('/api/sentiment/global')}
          disabled={loading}
          className="block w-full px-4 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
        >
          Test: GET /api/sentiment/global (All Countries)
        </button>

        <button
          onClick={() => testAPI('/api/sentiment/global?countries=us,gb,ca')}
          disabled={loading}
          className="block w-full px-4 py-3 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400"
        >
          Test: GET /api/sentiment/global?countries=us,gb,ca (Filtered)
        </button>

        <button
          onClick={() => testAPI('/api/trending')}
          disabled={loading}
          className="block w-full px-4 py-3 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:bg-gray-400"
        >
          Test: GET /api/trending
        </button>

        <button
          onClick={() => testAPI('/health')}
          disabled={loading}
          className="block w-full px-4 py-3 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:bg-gray-400"
        >
          Test: GET /health
        </button>
      </div>

      <div className="bg-gray-900 text-white p-4 rounded font-mono text-sm overflow-auto max-h-96">
        <pre>{results || 'Click a button to test an endpoint...'}</pre>
      </div>

      <div className="mt-6 p-4 bg-blue-100 rounded text-blue-800">
        <p className="font-semibold mb-2">💡 Tips:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>If buttons are disabled, an API call is in progress</li>
          <li>Check browser Console (F12) for network errors</li>
          <li>If you see ❌ Error, the backend might not be running</li>
          <li>If you see ✅ Success but no data, NewsAPI might be rate-limited or API key invalid</li>
        </ul>
      </div>
    </div>
  )
}
