import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, Newspaper } from 'lucide-react'
import { fallbackArticles, fetchLatestNews } from '../services/newsApi'

function NewsWidget() {
  const [articles, setArticles] = useState(fallbackArticles)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    let mounted = true

    fetchLatestNews()
      .then((items) => {
        if (mounted && items.length) {
          setArticles(items)
          setIsLive(true)
        }
      })
      .catch(() => {
        if (mounted) setIsLive(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % articles.length)
    }, 2000)

    return () => window.clearInterval(interval)
  }, [articles.length])

  const article = useMemo(
    () => articles[activeIndex % articles.length],
    [activeIndex, articles],
  )

  return (
    <section className="widget news-widget">
      <div className="widget-heading">
        <div>
          <p className="widget-label">Latest News</p>
          <h2>Auto rotating feed</h2>
        </div>
        <Newspaper size={30} />
      </div>

      <a href={article.url} target="_blank" rel="noreferrer" className="news-card">
        <img src={article.image} alt="" />
        <span className="news-card__source">
          {article.source}
          <ExternalLink size={15} />
        </span>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
      </a>

      <div className="news-dots" aria-label="News rotation progress">
        {articles.map((item, index) => (
          <span
            className={index === activeIndex ? 'news-dots__item active' : 'news-dots__item'}
            key={item.id}
          />
        ))}
      </div>

      <p className="microcopy">{isLive ? 'Updated from live API' : 'Showing fallback headlines'}</p>
    </section>
  )
}

export default NewsWidget
