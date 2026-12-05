import { useEffect, useState } from 'react'

const FEED_URL = 'https://feeds.behold.so/VyB2wRchAPkIxmq9Wq7Z'
const PROFILE_URL = 'https://www.instagram.com/truhlarstvim_za_stestim/'

type Size = { width: number; height: number; mediaUrl: string }
type Post = {
  id: string
  permalink: string
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  prunedCaption?: string
  sizes: { small: Size; medium: Size; large: Size; full: Size }
}

function IgIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function InstagramFeed() {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(FEED_URL, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { posts?: Post[] }) => setPosts(data.posts ?? []))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  return (
    <section className="m-section-x" style={{ padding: '6rem 2rem', backgroundColor: '#fafaf9' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {posts.length > 0 && (
          <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer" className="ig-head">
            <IgIcon size={28} />
            <span>
              <span className="ig-head-label">Instagram</span>
              <span className="ig-head-handle">@truhlarstvim_za_stestim</span>
            </span>
          </a>
        )}

        {posts.length > 0 && (
          <div className="ig-grid">
            {posts.map((p) => (
              <a
                key={p.id}
                href={p.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-tile"
                aria-label={p.prunedCaption?.split('\n')[0] || 'Příspěvek na Instagramu'}
              >
                <img
                  src={p.sizes.medium.mediaUrl}
                  srcSet={`${p.sizes.small.mediaUrl} 320w, ${p.sizes.medium.mediaUrl} 560w, ${p.sizes.large.mediaUrl} 800w`}
                  sizes="(max-width: 767px) 50vw, (max-width: 1280px) 33vw, 420px"
                  alt=""
                  loading="lazy"
                />
                <span className="ig-badge"><IgIcon size={20} /></span>
              </a>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="m-btn"
            style={{
              display: 'inline-block',
              padding: '0.875rem 3rem',
              backgroundColor: '#1c1917',
              color: '#fafaf9',
              textDecoration: 'none',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 500,
              borderRadius: '9999px',
            }}
          >
            Sledujte naši tvorbu
          </a>
        </div>

      </div>
    </section>
  )
}
