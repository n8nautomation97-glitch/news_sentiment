import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CountrySentiment } from '../types/api'
import { getSentimentColor } from '../utils/sentiment'
import SentimentBadge from './SentimentBadge'

interface WorldMapProps {
  data: CountrySentiment[]
}

export default function WorldMap({ data }: WorldMapProps) {
  const navigate = useNavigate()

  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-gray-500">No data available</div>
  }

  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 h-96">
      <MapContainer center={[20, 0]} zoom={2} className="h-full w-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {data.map((country) => (
          <CircleMarker
            key={country.code}
            center={country.latlng}
            radius={12}
            fillColor={getSentimentColor(country.sentiment.label)}
            color="#fff"
            weight={2}
            opacity={1}
            fillOpacity={0.8}
            eventHandlers={{
              click: () => navigate(`/country/${country.code}`),
            }}
            className="cursor-pointer hover:opacity-100"
          >
            <Popup>
              <div className="text-center min-w-40">
                <img
                  src={country.flag}
                  alt={country.country}
                  style={{ width: '60px', height: '40px', objectFit: 'contain' }}
                  className="mb-2"
                />
                <div className="font-bold mb-2">{country.country}</div>
                <SentimentBadge label={country.sentiment.label} score={country.sentiment.score} />
                <div className="text-xs mt-2 text-gray-700">
                  Articles: {country.sentiment.article_count}
                </div>
                <button
                  onClick={() => navigate(`/country/${country.code}`)}
                  className="mt-2 px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition"
                >
                  View Details →
                </button>
              </div>
            </Popup>
            <Tooltip direction="top" offset={[0, -10]} permanent={false}>
              {country.country}
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
