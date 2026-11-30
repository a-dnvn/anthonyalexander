import { useCallback, useState } from 'react'
import drom from '../assets/naive/drom.jpeg'
import tiger from '../assets/naive/tiger.jpeg'
import openSet from '../assets/naive/open-set.jpeg'
import nacht from '../assets/naive/nacht.jpeg'
import kinderKultur from '../assets/naive/kinder-kultur.jpeg'
import acneStudios from '../assets/naive/acne-studios.jpeg'
import childishGrotesque from '../assets/naive/childish-grotesque.jpeg'
import useScrollYaw from '../hooks/useScrollYaw'
import useGalleryFocusMode from '../hooks/useGalleryFocusMode'
import ImageModal from '../components/ImageModal'

const images = [
  { src: drom, width: 736, height: 1054, alt: 'Dröm poster with colorful hand-drawn furniture characters' },
  { src: tiger, width: 736, height: 1015, alt: 'Tiger poster with a rough orange and black painted face' },
  { src: openSet, width: 500, height: 707, alt: 'Open Set summer school poster with blue hand-drawn lettering' },
  { src: nacht, width: 640, height: 905, alt: 'Yellow Nacht music poster with a scribbled horse' },
  { src: kinderKultur, width: 566, height: 800, alt: 'Kinder Kultur Monat poster with playful colorful creatures' },
  { src: acneStudios, width: 736, height: 921, alt: 'Acne Studios invitation with a pink pastel bow' },
  { src: childishGrotesque, width: 626, height: 886, alt: 'Childish Grotesque poster with multicolored doodles' },
]

export default function Styles() {
  useGalleryFocusMode()
  const galleryRef = useScrollYaw()
  const [selectedImage, setSelectedImage] = useState(null)
  const dismissImage = useCallback(() => setSelectedImage(null), [])

  return (
    <main className="box-border min-h-dvh bg-[#f7f7f2] p-6 text-black md:p-12">
      <a
        href="/"
        style={{ fontSizeAdjust: '0.537' }}
        className="mb-6 flex h-11 w-11 items-end font-sans text-base leading-none text-black underline underline-offset-4 hover:font-serif hover:italic"
      >
        home
      </a>
      <h1 className="m-0 text-3xl font-normal md:text-5xl">
        POPULAR DESIGN TRENDS OF 2026
      </h1>
      <section className="mt-12" aria-labelledby="naive-design">
        <h2 id="naive-design" className="m-0 text-2xl font-normal md:text-3xl">
          1. NAIVE DESIGN
        </h2>
        <p className="mt-4 mb-6 max-w-2xl font-serif text-xl leading-[normal]">
          Playful doodles, wonky lettering, and bold color. Naive design embraces
          a handmade, childlike feel, with room for imperfection.
        </p>
        <div
          ref={galleryRef}
          role="region"
          aria-label="Naive design references"
          tabIndex={0}
          className="-mx-6 -my-2 overflow-x-auto pb-4 md:-mx-12"
        >
          <div className="flex w-max gap-4 py-2 pl-6 md:pl-12">
            {images.map(({ src, alt, width, height }, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Enlarge image: ${alt}`}
                className="gallery-image-button block shrink-0 cursor-zoom-in border-0 bg-transparent p-0"
                onClick={event => {
                  const source = event.currentTarget.querySelector('img')
                  setSelectedImage({ src, alt, source, trigger: event.currentTarget, rect: source.getBoundingClientRect() })
                }}
              >
                <img
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="block h-80 w-auto md:h-[440px]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
      {selectedImage && <ImageModal image={selectedImage} onDismiss={dismissImage} />}
    </main>
  )
}
