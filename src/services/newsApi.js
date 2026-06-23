import axios from 'axios'

export const fallbackArticles = [
  {
    id: 'fallback-1',
    title: 'Global markets open with cautious optimism after technology gains',
    source: 'Daily Brief',
    image:
      'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80',
    description:
      'Investors are watching earnings, policy signals, and consumer demand as the week begins.',
    url: 'https://www.reuters.com/',
  },
  {
    id: 'fallback-2',
    title: 'New climate dashboard highlights heat trends across major cities',
    source: 'World Watch',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description:
      'Researchers say clearer public data can help residents prepare for extreme weather.',
    url: 'https://apnews.com/',
  },
  {
    id: 'fallback-3',
    title: 'Streaming studios expand regional entertainment catalogs',
    source: 'Culture Wire',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    description:
      'Platforms are adding more local language releases and live event formats this season.',
    url: 'https://www.bbc.com/news',
  },
]

export async function fetchLatestNews() {
  const response = await axios.get(
    'https://api.spaceflightnewsapi.net/v4/articles/',
    {
      params: {
        limit: 8,
        ordering: '-published_at',
      },
    },
  )

  return response.data.results.map((article) => ({
    id: article.id,
    title: article.title,
    source: article.news_site,
    image: article.image_url,
    description: article.summary,
    url: article.url,
  }))
}
