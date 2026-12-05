function GalleryCard({ image, index, onSelect }) {
  return (
    <article className="gallery-card" style={{ '--card-index': index }}>
      <button
        className="image-button"
        type="button"
        onClick={(event) => onSelect(image, event.currentTarget)}
        aria-label={`Open photo: ${image.title}. ${image.description}`}
      >
        <span className="image-wrap">
          <img
            src={image.src}
            alt={image.description}
            loading="lazy"
            decoding="async"
          />
          <span className="image-open" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M7 3H3v4M3.5 3.5l5 5M13 17h4v-4m-.5 3.5-5-5" />
            </svg>
          </span>
          <span className="photo-number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </span>
        <span className="card-caption">
          <span className="card-title">{image.title}</span>
          <span className="card-category">{image.category}</span>
        </span>
      </button>
    </article>
  )
}

export default GalleryCard
