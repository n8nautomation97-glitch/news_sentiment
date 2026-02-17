export type SentimentLabel = 'positive' | 'neutral' | 'negative'

export interface SentimentScore {
  score: number
  label: SentimentLabel
  article_count: number
}

export interface CountrySentiment {
  country: string
  code: string
  flag: string
  latlng: [number, number]
  sentiment: SentimentScore
}

export interface ArticleWithSentiment {
  title: string
  description: string | null
  url: string
  source: string
  publishedAt: string
  sentiment: SentimentScore
}

export interface CountryDetail {
  country: {
    name: string
    code: string
    capital?: string
    population?: number
    region?: string
    flag: string
  }
  sentiment: SentimentScore
  articles: ArticleWithSentiment[]
}

export interface CountryInfo {
  name: string
  code: string
  flag: string
  capital?: string
  population?: number
  region?: string
  latlng: [number, number]
}
