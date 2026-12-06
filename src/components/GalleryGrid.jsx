import GalleryCard from './GalleryCard.jsx'

function GalleryGrid({ images, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6" aria-live="polite">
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
