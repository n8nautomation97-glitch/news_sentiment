import { useNavigate } from 'react-router-dom'
import Plot from 'react-plotly.js'
import { CountrySentiment } from '../types/api'
import { getSentimentColor } from '../utils/sentiment'

interface SentimentChartProps {
  data: CountrySentiment[]
}

export default function SentimentChart({ data }: SentimentChartProps) {
  const navigate = useNavigate()

  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-gray-500">No data available</div>
  }

  // Sort by sentiment score (descending)
  const sorted = [...data].sort((a, b) => b.sentiment.score - a.sentiment.score)

  const countries = sorted.map(d => d.country)
  const scores = sorted.map(d => d.sentiment.score)
  const colors = sorted.map(d => getSentimentColor(d.sentiment.label))
  const codes = sorted.map(d => d.code)

  const trace = {
    x: countries,
    y: scores,
    type: 'bar' as const,
    marker: {
      color: colors,
      line: {
        color: 'rgba(0,0,0,0.2)',
        width: 1
      }
    },
    text: scores.map(s => s.toFixed(3)),
    textposition: 'auto' as const,
    hovertemplate: '<b>%{x}</b><br>Score: %{y:.3f}<extra></extra>',
    customdata: codes,
  }

  const layout = {
    title: 'News Sentiment Score by Country',
    xaxis: {
      title: 'Country',
      tickangle: -45
    },
    yaxis: {
      title: 'Sentiment Score',
      range: [-1, 1]
    },
    height: 450,
    margin: {
      b: 100,
      l: 50,
      r: 50,
      t: 50
    },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'rgba(0,0,0,0.02)',
    showlegend: false,
    font: {
      color: '#374151'
    }
  }

  const config = {
    responsive: true,
    displayModeBar: true,
  }

  return (
    <div
      onClick={(e: React.MouseEvent) => {
        const event = e.nativeEvent as any
        if (event.points && event.points[0]) {
          const code = event.points[0].customdata
          if (code) navigate(`/country/${code}`)
        }
      }}
      style={{ cursor: 'pointer' }}
    >
      <Plot
        data={[trace as any]}
        layout={layout as any}
        config={config}
        useResizeHandler
        style={{ width: '100%' }}
      />
    </div>
  )
}
