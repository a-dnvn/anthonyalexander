import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { designTrends } from '../data/designTrends'
import useScrollYaw from '../hooks/useScrollYaw'
import useGalleryFocusMode from '../hooks/useGalleryFocusMode'
import useGalleryEdges from '../hooks/useGalleryEdges'
import ImageModal from '../components/ImageModal'

function TrendSection({ trend, number, onSelect }) {
  const galleryRef = useScrollYaw()
  useGalleryEdges(galleryRef)
  const [activeIndex, setActiveIndex] = useState(null)
  const activeImage = trend.images[activeIndex]

  return (
    <section className="mt-6 first-of-type:mt-12" aria-labelledby={trend.id}>
      <h2 id={trend.id} className="m-0 text-2xl font-normal md:text-3xl">
        {number}. {trend.title.toUpperCase()}
      </h2>
      <p className="mt-4 mb-6 max-w-[65ch] font-serif text-xl leading-[normal]">
        {trend.description}
      </p>
      <div className="info-gallery-frame">
        <div
          ref={galleryRef}
          role="region"
          aria-label={`${trend.title} references`}
          tabIndex={0}
          className="info-gallery -mx-6 -my-2 overflow-x-auto pb-4"
        >
          <div
            className="info-gallery-track flex w-max gap-4 py-2 pl-6"
            style={{ '--gallery-shift': activeImage ? `${activeImage.width / activeImage.height * (activeIndex === 0 ? 90 : 45)}px` : '0px' }}
          >
            {trend.images.map(({ src, srcSet, alt, width, height }, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Enlarge image: ${alt}`}
                className="gallery-image-button block shrink-0 cursor-zoom-in border-0 bg-transparent p-0"
                style={{ '--image-ratio': width / height }}
                data-active={activeIndex === index}
                data-side={activeIndex === null ? 'rest' : index < activeIndex ? 'before' : 'after'}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={event => {
                  if (event.currentTarget.matches(':focus-visible')) setActiveIndex(index)
                }}
                onBlur={() => setActiveIndex(null)}
                onClick={event => {
                  const source = event.currentTarget.querySelector('img')
                  onSelect({ src, alt, source, trigger: event.currentTarget, rect: source.getBoundingClientRect() })
                }}
              >
                <img
                  src={src}
                  srcSet={srcSet}
                  sizes={srcSet ? `(min-width: 1024px) and (hover: hover) and (pointer: fine) ${Math.ceil(290 * width / height)}px, (min-width: 768px) ${Math.ceil(440 * width / height)}px, ${Math.ceil(320 * width / height)}px` : undefined}
                  alt={alt}
                  width={width}
                  height={height}
                  loading={number === 1 && index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="block h-80 w-auto md:h-[440px]"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Styles({ onHomeClick }) {
  useGalleryFocusMode()
  const [selectedImage, setSelectedImage] = useState(null)
  const dismissImage = useCallback(() => setSelectedImage(null), [])

  return (
    <main className="info-page box-border min-h-dvh bg-[#f7f7f2] p-6 text-black md:p-12">
      <Link
        to="/"
        onClick={onHomeClick}
        className="mb-6 block w-fit font-sans text-base leading-none text-black underline underline-offset-4 hover:italic"
      >
        home
      </Link>
      <h1 className="m-0 text-3xl font-normal md:text-5xl">
        POPULAR DESIGN TRENDS OF 2026
      </h1>
      {designTrends.map((trend, index) => (
        <TrendSection key={trend.id} trend={trend} number={index + 1} onSelect={setSelectedImage} />
      ))}
      {selectedImage && <ImageModal image={selectedImage} onDismiss={dismissImage} />}
    </main>
  )
}
