import React, { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet'
import './Privacy.css'

export default function LegalPage({ sections, title, art, summary, jump, label }) {
  const [active, setActive] = useState(sections[0].id)
  const article = useRef(null)
  const menu = useRef(null)

  useEffect(() => {
    const entries = Array.from(article.current.children).reverse()
    const update = () => {
      const current = entries.find(entry => entry.getBoundingClientRect().top <= 185)
      const atEnd = article.current.getBoundingClientRect().bottom <= window.innerHeight
      setActive(atEnd ? entries[0].id : current?.id || sections[0].id)
    }
    const frame = requestAnimationFrame(() => {
      entries.find(entry => '#' + entry.id === window.location.hash)?.scrollIntoView()
      update()
    })
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  const contents = sections.map(({ id, title }) => (
    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
       onClick={() => { menu.current.open = false }}>{title}</a>
  ))

  return (
    <main className="privacy-page" id="policy-top" tabIndex={-1}>
      <Helmet><title>{title + " | ParcelX"}</title></Helmet>
      <div className="policy-hero">
        <div>
          <span>ParcelX Legal</span>
          <h1><em>{title}</em></h1>
          <p>{summary}</p>
          <a href={`#${jump}`}>{label} ↓</a>
          <a href="#contact">Contact us ↓</a>
        </div>
        <img src={art} alt="" width="800" height="800" />
      </div>
      <div className="policy-layout">
        <nav aria-label={title + " contents"}>
          <div className="policy-index">
            <strong>On this page</strong>
            <div className="policy-links">{contents}</div>
          </div>
          <details ref={menu}>
            <summary>On this page</summary>
            <div className="policy-links">{contents}</div>
          </details>
          <a className="policy-top" href="#policy-top" onClick={() => { menu.current.open = false }}>
            Back to top
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </nav>
        <article ref={article}>
          {sections.map(({ id, title, body }, index) => (
            <section id={id} key={id} tabIndex={-1} aria-labelledby={id + '-title'}>
              <h2 id={id + '-title'}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
