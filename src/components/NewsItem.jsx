import React, { Component } from 'react'
import { formatPublishedDate } from './FormatDate'

const FALLBACK_IMG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#1e242b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="32" font-weight="600">GenZ News</text>
    </svg>`
  )

export class NewsItem extends Component {
  constructor(props) {
    super(props)
    this.state = {
      imageLoaded: !props.imageUrl
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.imageUrl !== this.props.imageUrl) {
      this.setState({ imageLoaded: !this.props.imageUrl })
    }
  }

  handleImageLoad = () => {
    this.setState({ imageLoaded: true })
  }

  handleImageError = (e) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = FALLBACK_IMG
    this.setState({ imageLoaded: true })
  }

  renderSkeleton = (compact) => (
    <div
      className={`flex w-full flex-col gap-4 p-4 bg-base-100 ${
        compact ? 'h-full' : 'lg:flex-row lg:items-center lg:p-6'
      }`}
    >
      <div className={`skeleton w-full ${compact ? 'h-40' : 'h-64 lg:h-80 lg:w-1/2'}`}></div>
      <div className={`flex flex-col gap-3 ${compact ? 'w-full' : 'w-full lg:w-1/2'}`}>
        <div className="skeleton h-4 w-28"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-3/4"></div>
      </div>
    </div>
  )

  render() {
    const {
      title,
      description = 'Click Read More for details.',
      imageUrl,
      newsUrl = '/',
      category = 'GENERAL',
      source = 'GenZ News',
      pubDate,
      pubDateTZ,
      compact = false,
      loading = false
    } = this.props

    const { imageLoaded } = this.state
    const safeImage = imageUrl && imageUrl.trim() ? imageUrl : FALLBACK_IMG
    const publishedAt = formatPublishedDate(pubDate, pubDateTZ)

    // Show skeleton if explicitly loading, text is missing, or image is still fetching
    const showSkeleton = loading || !title || !imageLoaded

    // Compact vertical card for the 3x4 Top Headlines grid
    if (compact) {
      return (
        <div className="relative card bg-base-100 border border-base-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 h-full flex flex-col overflow-hidden rounded-xl">
          {showSkeleton && (
            <div className="absolute inset-0 z-10">
              {this.renderSkeleton(true)}
            </div>
          )}

          <figure className="relative h-44 w-full bg-base-300 overflow-hidden shrink-0">
            <img
              src={safeImage}
              alt={title || 'News'}
              loading="lazy"
              onLoad={this.handleImageLoad}
              onError={this.handleImageError}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                showSkeleton ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span className="badge badge-primary badge-sm absolute top-3 left-3 shadow-sm font-medium">
              {category}
            </span>
          </figure>

          <div
            className={`card-body p-4 flex flex-col grow min-w-0 gap-2 transition-opacity duration-300 ${
              showSkeleton ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <h3
              className="font-bold text-base leading-snug line-clamp-2 wrap-break-word text-base-content"
              title={title}
            >
              {title}
            </h3>

            <p className="text-xs text-base-content/70 line-clamp-3 leading-relaxed wrap-break-word">
              {description}
            </p>

            <div className="card-actions justify-between items-center mt-auto pt-3 border-t border-base-300/80 gap-2">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-xs font-medium text-base-content/70 truncate" title={source}>
                  {source}
                </span>
                <span className="text-[11px] text-base-content/50 truncate" title={publishedAt}>
                  {publishedAt}
                </span>
              </div>
              <a
                href={newsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-xs shrink-0"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      )
    }

    // Large horizontal hero card for Trending News
    return (
      <div className="relative card lg:card-side bg-base-100 shadow-xl w-full overflow-hidden border border-base-300 rounded-2xl">
        {showSkeleton && (
          <div className="absolute inset-0 z-10">
            {this.renderSkeleton(false)}
          </div>
        )}

        <figure className="lg:w-1/2 h-64 lg:h-96 bg-base-300 overflow-hidden shrink-0">
          <img
            src={safeImage}
            alt={title || 'News'}
            onLoad={this.handleImageLoad}
            onError={this.handleImageError}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              showSkeleton ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </figure>

        <div
          className={`card-body lg:w-1/2 justify-between p-6 lg:p-8 min-w-0 transition-opacity duration-300 ${
            showSkeleton ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="badge badge-primary">{category}</span>
              <span className="badge badge-secondary badge-outline">NEW</span>
            </div>
            <h2 className="card-title text-2xl lg:text-3xl font-bold mb-3 line-clamp-3 wrap-break-word">
              {title}
            </h2>
            <p className="text-base text-base-content/80 leading-relaxed line-clamp-4 wrap-break-word">
              {description}
            </p>
          </div>

          <div className="card-actions justify-between items-center mt-6 pt-4 border-t border-base-300 gap-3">
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium text-base-content/70 truncate">
                Source: {source}
              </span>
              <span className="text-xs text-base-content/50 truncate">
                Published: {publishedAt}
              </span>
            </div>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary shrink-0"
            >
              Read Full Story
            </a>
          </div>
        </div>
      </div>
    )
  }
}

export default NewsItem