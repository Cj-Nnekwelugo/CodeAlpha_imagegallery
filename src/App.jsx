import { useState } from 'react'
import { galleryImages } from './data/galleryImages.js'
import CategoryFilters from './components/CategoryFilters.jsx'
import GalleryGrid from './components/GalleryGrid.jsx'
import Lightbox from './components/Lightbox.jsx'

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeImage, setActiveImage] = useState(null)
  const [lastFocusedElement, setLastFocusedElement] = useState(null)

  const categories = ['All', ...new Set(galleryImages.map((image) => image.category))]
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((image) => image.category === activeCategory)
  const activeImageIndex = filteredImages.findIndex((image) => image.id === activeImage?.id)

  function openImage(image, trigger) {
    setLastFocusedElement(trigger)
    setActiveImage(image)
  }

  function navigateImage(direction) {
    const nextIndex = (activeImageIndex + direction + filteredImages.length) % filteredImages.length
    setActiveImage(filteredImages[nextIndex])
  }

  function changeCategory(category) {
    setActiveCategory(category)
    setActiveImage(null)
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Stillframe home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="8" />
              <circle cx="16" cy="16" r="5" />
              <circle className="brand-dot" cx="23" cy="9" r="1.5" />
            </svg>
          </span>
          <span>stillframe<span className="brand-period">.</span></span>
        </a>
        <a className="topbar-link" href="#gallery">
          The collection <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="intro" id="home" aria-labelledby="page-title">
        <div className="intro-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A collection of little things</p>
          <h1 id="page-title">Somewhere,<br /><span>in a softer light.</span></h1>
          <div className="intro-bottom">
            <p className="intro-description">
              A visual journal of places, details, and the quiet moments in between.
            </p>
            <a className="scroll-cue" href="#gallery">
              <span className="scroll-cue-icon" aria-hidden="true">↓</span>
              <span>Explore the gallery</span>
            </a>
          </div>
        </div>
        <div className="intro-art" role="img" aria-label="Sunlit mountain valley reflected in a quiet lake">
          <div className="art-caption">
            <span>FIELD NOTES&nbsp; / &nbsp;NO. 01</span>
            <span>36° 34′ N &nbsp; 118° 17′ W</span>
          </div>
          <span className="art-index" aria-hidden="true">01</span>
        </div>
      </section>

      <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> Curated moments</p>
            <h2 id="gallery-title">The collection<span className="heading-period">.</span></h2>
          </div>
          <p className="collection-note">A few things worth looking at<br />a little longer.</p>
        </div>

        <CategoryFilters
          categories={categories}
          activeCategory={activeCategory}
          onChange={changeCategory}
          imageCount={filteredImages.length}
        />
        <GalleryGrid images={filteredImages} onSelect={openImage} />
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span>stillframe<span className="brand-period">.</span></span>
        </a>
        <p>Made for the moments that stay.</p>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>

      {activeImage && activeImageIndex >= 0 && (
        <Lightbox
          image={activeImage}
          currentIndex={activeImageIndex}
          total={filteredImages.length}
          onClose={() => setActiveImage(null)}
          onPrevious={() => navigateImage(-1)}
          onNext={() => navigateImage(1)}
          returnFocusTo={lastFocusedElement}
        />
      )}
    </main>
  )
}

export default Gallery
