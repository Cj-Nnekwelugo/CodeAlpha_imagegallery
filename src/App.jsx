import { useState } from 'react'
import { galleryImages } from './data/galleryImages.js'
import CategoryFilters from './components/CategoryFilters.jsx'
import GalleryGrid from './components/GalleryGrid.jsx'
import Lightbox from './components/Lightbox.jsx'

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeImage, setActiveImage] = useState(null)
  const [lastFocusedElement, setLastFocusedElement] = useState(null)

  const categories = [...new Set(galleryImages.map((image) => image.category))]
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
    setActiveCategory((current) => current === category ? 'All' : category)
    setActiveImage(null)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f6f2] text-[#20231f]">
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-14 lg:py-7">
        <a className="group inline-flex items-center gap-2.5 text-lg font-semibold tracking-[-0.06em]" href="#home" aria-label="Stillframe home">
          <span className="grid size-9 place-items-center rounded-full bg-[#242921] text-[#d8ee9a] transition-transform duration-300 group-hover:rotate-[-12deg]">
            <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5.5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
            </svg>
          </span>
          <span>stillframe<span className="text-[#82964d]">.</span></span>
        </a>
        <a className="group inline-flex items-center gap-2 rounded-full border border-[#d9d9ce] px-4 py-2.5 text-xs font-medium text-[#55594f] transition-all duration-300 hover:border-[#242921] hover:bg-[#242921] hover:text-white sm:px-5 sm:text-sm" href="#gallery">
          Explore the collection
          <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 pb-16 pt-9 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1fr_0.88fr] lg:items-center lg:gap-16 lg:px-14 lg:pb-28 lg:pt-16" id="home" aria-labelledby="page-title">
        <div className="animate-[fade-up_.7s_ease-out_both]">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#787c6e] sm:text-xs">
            <span className="h-px w-8 bg-[#a7b47c]" />
            A collection of little things
          </p>
          <h1 className="max-w-3xl text-[clamp(3.35rem,8vw,7.4rem)] leading-[0.91] font-medium tracking-[-0.085em]">
            Somewhere,
            <br />
            <span className="font-serif font-light italic text-[#78865a]">in a softer light.</span>
          </h1>
          <div className="mt-9 flex flex-col gap-6 border-t border-[#dfdfd5] pt-5 sm:mt-12 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <p className="max-w-sm text-sm leading-7 text-[#6e7168] sm:text-base">
              A visual journal of places, details, and the quiet moments in between.
            </p>
            <a className="group inline-flex w-fit items-center gap-3 text-xs font-semibold tracking-wide text-[#363a31] transition-colors hover:text-[#78865a]" href="#gallery">
              <span className="grid size-9 place-items-center rounded-full border border-[#d5d7ca] transition-all duration-300 group-hover:border-[#242921] group-hover:bg-[#242921] group-hover:text-[#d8ee9a]">↓</span>
              Scroll to explore
            </a>
          </div>
        </div>

        <a className="group relative block min-h-[330px] overflow-hidden rounded-[1.4rem] bg-[#d8d9cf] shadow-[0_24px_70px_-35px_rgba(38,42,32,0.42)] animate-[fade-up_.85s_.12s_ease-out_both] sm:min-h-[450px] lg:min-h-[560px]" href="#gallery" aria-label="Explore the Stillframe photo collection">
          <img
            className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
            src={galleryImages[0].src.replace('w=900', 'w=1600')}
            alt="Snow-covered mountains reflected in a quiet alpine lake"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          <span className="absolute left-5 top-5 rounded-full border border-white/35 bg-black/10 px-3 py-2 text-[9px] font-medium tracking-[0.2em] text-white backdrop-blur-md sm:left-7 sm:top-7 sm:text-[10px]">
            FIELD NOTES&nbsp; / &nbsp;NO. 01
          </span>
          <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white sm:bottom-7 sm:left-7 sm:right-7">
            <span>
              <span className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-white/70">Dolomites, Italy</span>
              <span className="font-serif text-2xl italic sm:text-3xl">The stillness between</span>
            </span>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/45 transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#242921]">↗</span>
          </span>
          <span className="absolute right-7 top-6 hidden font-serif text-6xl font-light text-white/50 lg:block">01</span>
        </a>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-14" id="gallery" aria-labelledby="gallery-title">
        <div className="mb-8 flex flex-col justify-between gap-5 border-t border-[#dfdfd5] pt-8 sm:mb-10 sm:flex-row sm:items-end sm:pt-10">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#787c6e] sm:text-xs">
              <span className="h-px w-8 bg-[#a7b47c]" />
              Curated moments
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.07em] sm:text-6xl" id="gallery-title">
              The collection<span className="text-[#82964d]">.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#777a71] sm:text-right">
            A few things worth looking at
            <br className="hidden sm:block" /> a little longer.
          </p>
        </div>

        <CategoryFilters
          categories={categories}
          activeCategory={activeCategory}
          onChange={changeCategory}
          imageCount={filteredImages.length}
        />
        <GalleryGrid images={filteredImages} onSelect={openImage} />
      </section>

      <footer className="border-t border-[#dfdfd5]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-7 text-xs text-[#777a71] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
          <a className="w-fit text-base font-semibold tracking-[-0.06em] text-[#20231f]" href="#home">
            stillframe<span className="text-[#82964d]">.</span>
          </a>
           <span>Made by CJ, for image lovers.</span>
          <p>Made for the moments that stay.</p>
          <a className="w-fit transition-colors hover:text-[#20231f]" href="#home">Back to top ↑</a>
        </div>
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
