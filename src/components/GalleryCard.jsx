function GalleryCard({ image, index, onSelect }) {
  return (
    <article
      className="group min-w-0 animate-[fade-up_.6s_ease-out_both]"
      style={{ animationDelay: `${Math.min(index, 9) * 55}ms` }}
    >
      <button
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78865a]"
        type="button"
        onClick={(event) => onSelect(image, event.currentTarget)}
        aria-label={`Open photo: ${image.title}. ${image.description}`}
      >
        <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-[#e6e5dc] sm:rounded-2xl">
          <img
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            src={image.src}
            alt={image.description}
            loading="lazy"
            decoding="async"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-70" />
          <span className="absolute right-3 top-3 grid size-9 translate-y-1 place-items-center rounded-full bg-white/90 text-[#242921] opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:right-4 sm:top-4">
            <svg className="size-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M7 3H3v4M3.5 3.5l5 5M13 17h4v-4m-.5 3.5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="absolute bottom-3 left-3 text-[10px] font-medium tracking-[0.16em] text-white/85 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:bottom-4 sm:left-4">
            {String(index + 1).padStart(2, '0')}
          </span>
        </span>
        <span className="flex items-start justify-between gap-3 pt-3 sm:pt-4">
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium tracking-[-0.025em] text-[#292c26] transition-colors duration-300 group-hover:text-[#78865a] sm:text-base">
              {image.title}
            </span>
            <span className="mt-1 block text-[11px] text-[#85877e] sm:text-xs">{image.location}</span>
          </span>
          <span className="mt-0.5 shrink-0 rounded-full bg-[#eeeee7] px-2.5 py-1 text-[9px] text-[#777a71] transition-colors duration-300 group-hover:bg-[#e3e9d4] group-hover:text-[#596644] sm:text-[10px]">
            {image.category}
          </span>
        </span>
      </button>
    </article>
  )
}

export default GalleryCard
