import GalleryCard from './GalleryCard.jsx'

function GalleryGrid({ images, onSelect }) {
  return (
    <div className="gallery-grid" aria-live="polite">
      {images.map((image, index) => (
        <GalleryCard
          image={image}
          key={image.id}
          index={index}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

export default GalleryGrid
