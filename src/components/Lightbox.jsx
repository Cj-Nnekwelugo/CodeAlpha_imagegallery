import { useEffect, useRef } from 'react'

function Lightbox({ image, currentIndex, total, onClose, onPrevious, onNext, returnFocusTo }) {
  const closeButtonRef = useRef(null)
  const callbacksRef = useRef({ onClose, onPrevious, onNext })

  useEffect(() => {
    callbacksRef.current = { onClose, onPrevious, onNext }
  }, [onClose, onNext, onPrevious])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') callbacksRef.current.onClose()
      if (event.key === 'ArrowLeft') callbacksRef.current.onPrevious()
      if (event.key === 'ArrowRight') callbacksRef.current.onNext()

      if (event.key === 'Tab') {
        const controls = document.querySelectorAll('.lightbox button')
        const firstControl = controls[0]
        const lastControl = controls[controls.length - 1]

        if (event.shiftKey && document.activeElement === firstControl) {
          event.preventDefault()
          lastControl.focus()
        } else if (!event.shiftKey && document.activeElement === lastControl) {
          event.preventDefault()
          firstControl.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      returnFocusTo?.focus()
    }
  }, [returnFocusTo])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${currentIndex + 1} of ${total}: ${image.title}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="lightbox-top">
        <p className="lightbox-count">
          <span>{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="count-divider">/</span>
          {String(total).padStart(2, '0')}
        </p>
        <button
          className="lightbox-control close-control"
          type="button"
          aria-label="Close image viewer"
          onClick={onClose}
          ref={closeButtonRef}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      <div className="lightbox-content">
        <button
          className="lightbox-control nav-control previous-control"
          type="button"
          aria-label="Previous image"
          onClick={onPrevious}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <figure className="lightbox-figure">
          <img src={image.src.replace('w=900', 'w=1800')} alt={image.description} />
          <figcaption className="lightbox-caption">
            <div>
              <p className="lightbox-category">{image.category}</p>
              <h2>{image.title}</h2>
              <p>{image.description}</p>
            </div>
            <p className="lightbox-location">
              <span aria-hidden="true">⌖</span> {image.location}
            </p>
          </figcaption>
        </figure>
        <button
          className="lightbox-control nav-control next-control"
          type="button"
          aria-label="Next image"
          onClick={onNext}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <p className="lightbox-hint"><kbd>←</kbd><kbd>→</kbd> to explore <span>·</span> <kbd>esc</kbd> to close</p>
    </div>
  )
}

export default Lightbox
