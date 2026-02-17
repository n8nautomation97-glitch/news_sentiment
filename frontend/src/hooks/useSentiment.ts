import { useQuery } from '@tanstack/react-query'
import { CountrySentiment, ArticleWithSentiment, CountryDetail } from '../types/api'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const useGlobalSentiment = () => {
  return useQuery({
    queryKey: ['sentiment', 'global'],
    queryFn: async () => {
      const url = `${API_BASE}/api/sentiment/global`
      console.log('Fetching India news:', url)
      const res = await fetch(url)
      if (!res.ok) {
        const error = await res.text()
        console.error('API Error:', error)
        throw new Error(`Failed to fetch India sentiment: ${res.status}`)
      }
      const data = await res.json() as Promise<CountrySentiment[]>
      console.log('Received data:', data.length, 'entries')
      return data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  })
}

export const useCountrySentiment = (code: string) => {
  return useQuery({
    queryKey: ['sentiment', 'country', code],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/sentiment/country/${code}`)
      if (!res.ok) throw new Error('Failed to fetch country sentiment')
      return res.json() as Promise<CountryDetail>
    },
    enabled: !!code,
    retry: 2,
  })
}

export const useTrending = () => {
  return useQuery({
    queryKey: ['trending'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/trending`)
      if (!res.ok) throw new Error('Failed to fetch trending')
      return res.json() as Promise<ArticleWithSentiment[]>
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
  })
}

export const useCountries = () => {
  return useQuery({
    queryKey: ['countries'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/countries`)
      if (!res.ok) throw new Error('Failed to fetch countries')
      return res.json()
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    retry: 2,
  })
}
