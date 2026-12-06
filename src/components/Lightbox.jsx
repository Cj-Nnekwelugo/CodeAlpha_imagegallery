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
      className="lightbox fixed inset-0 z-50 flex flex-col bg-[#171914]/95 p-4 text-white backdrop-blur-md sm:p-6 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${currentIndex + 1} of ${total}: ${image.title}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs tracking-[0.14em] text-white/60 tabular-nums">
          <span className="text-white">{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="mx-2 text-white/30">/</span>
          {String(total).padStart(2, '0')}
        </p>
        <button
          className="grid size-11 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:rotate-90 hover:border-white hover:bg-white hover:text-[#171914]"
          type="button"
          aria-label="Close image viewer"
          onClick={onClose}
          ref={closeButtonRef}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center gap-2 py-4 sm:gap-6">
        <button
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-white hover:bg-white hover:text-[#171914] sm:size-12"
          type="button"
          aria-label="Previous image"
          onClick={onPrevious}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <figure className="flex max-h-full min-w-0 max-w-5xl flex-col items-center">
          <img className="max-h-[calc(100dvh-190px)] max-w-full rounded-lg object-contain shadow-2xl sm:rounded-xl" src={image.src.replace('w=900', 'w=1800')} alt={image.description} />
          <figcaption className="mt-4 flex w-full flex-col justify-between gap-3 text-center sm:mt-5 sm:flex-row sm:items-end sm:text-left">
            <div className="min-w-0">
              <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#c4d997]">{image.category}</p>
              <h2 className="font-serif text-xl italic sm:text-2xl">{image.title}</h2>
              <p className="mt-1 text-xs text-white/55">{image.description}</p>
            </div>
            <p className="shrink-0 text-xs text-white/55">
              <span aria-hidden="true">⌖</span>&nbsp; {image.location}
            </p>
          </figcaption>
        </figure>
        <button
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-white hover:bg-white hover:text-[#171914] sm:size-12"
          type="button"
          aria-label="Next image"
          onClick={onNext}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="text-center text-[10px] tracking-wide text-white/40"><kbd className="mr-1 rounded border border-white/20 px-1.5 py-0.5">←</kbd><kbd className="mr-2 rounded border border-white/20 px-1.5 py-0.5">→</kbd>to explore <span className="mx-1">·</span> <kbd className="rounded border border-white/20 px-1.5 py-0.5">esc</kbd> to close</p>
    </div>
  )
}

export default Lightbox
