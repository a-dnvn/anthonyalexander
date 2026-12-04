import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import ImageModal from '../components/ImageModal'
import useGalleryFocusMode from '../hooks/useGalleryFocusMode'

const principles = [
  {
    id: 'balance-the-weight',
    title: 'Balance the weight',
    image: '01-nintendo-switch-weight-1440.webp',
    alt: 'Nintendo Switch logo comparing equal-width controllers with the different widths of the original logo.',
    body: 'Two shapes can have identical dimensions but feel completely different in weight. A solid shape usually feels heavier than an outline. Adjust the size or stroke thickness until neither unintentionally dominates.',
  },
  {
    id: 'centre-by-eye',
    title: 'Centre by eye',
    image: '02-youtube-centring-1440.webp',
    alt: 'YouTube play icon with guides showing the triangle shifted right of the container’s centre.',
    body: 'Geometrically centred doesn’t always look centred. An asymmetric shape can concentrate its weight on one side, making equal margins feel uneven. Shift it slightly until it looks balanced inside its container.',
  },
  {
    id: 'let-curves-overshoot',
    title: 'Let curves overshoot',
    image: '03-google-overshoot-1440.webp',
    alt: 'Google wordmark with a baseline guide and an enlarged detail showing the curved e extending below the flat l.',
    body: 'Curved and pointed shapes can look shorter than flat-edged shapes of the same measured height. Extend their tops and bottoms slightly beyond the alignment lines so they appear equal.',
  },
  {
    id: 'balance-the-gaps',
    title: 'Balance the gaps',
    image: '04-volvo-spacing-1440.webp',
    alt: 'Volvo wordmark comparing its original optical spacing with an equal-gap reconstruction.',
    body: 'Equal measured gaps don’t always look equal. Curves and diagonals leave different amounts of open space around them. Adjust the spacing until the gaps feel consistent.',
  },
  {
    id: 'make-strokes-look-equally-thick',
    title: 'Make strokes look equally thick',
    image: '05-netflix-stroke-weight-1440.webp',
    alt: 'Netflix wordmark with enlarged I and X details showing the diagonal stroke slightly thicker than the vertical.',
    body: 'Horizontal strokes can look heavier than vertical strokes of identical thickness. When you want an even-looking weight, make the horizontals slightly thinner.',
  },
  {
    id: 'adjust-the-white-version',
    title: 'Adjust the white version',
    image: '06-ibm-reversed-1440.webp',
    alt: 'Black and white IBM logos with enlarged bar details showing the thinner bars in the reversed white version.',
    body: <>A white logo on black can look thicker than the identical black logo on white. If that happens, slightly thin the white version until the two feel equally weighted. This is called <strong>irradiation</strong>.</>,
  },
]

export default function Optical({ onHomeClick }) {
  useGalleryFocusMode()
  const [selectedImage, setSelectedImage] = useState(null)
  const dismissImage = useCallback(() => setSelectedImage(null), [])

  return (
    <main className="info-page box-border min-h-dvh bg-[#f7f7f2] p-6 pb-24 text-black md:p-12 md:pb-32">
      <Link
        to="/"
        onClick={onHomeClick}
        className="mb-6 block w-fit font-sans text-base leading-none text-black underline underline-offset-4 hover:italic"
      >
        home
      </Link>
      <h1 className="m-0 text-3xl font-normal md:text-5xl">
        OPTICAL ALIGNMENT
      </h1>
      {principles.map((principle, index) => (
        <section key={principle.id} className="mt-12" aria-labelledby={principle.id}>
          <h2 id={principle.id} className="m-0 text-2xl font-normal md:text-3xl">
            {index + 1}. {principle.title.toUpperCase()}
          </h2>
          <p className="mt-4 mb-6 max-w-[65ch] font-serif text-xl leading-[normal]">
            {principle.body}
          </p>
          <button
            type="button"
            aria-label={`Enlarge image: ${principle.alt}`}
            className="gallery-image-button block w-full max-w-[960px] cursor-zoom-in border-0 bg-transparent p-0"
            onClick={event => {
              const source = event.currentTarget.querySelector('img')
              setSelectedImage({
                src: source.src,
                alt: principle.alt,
                source,
                trigger: event.currentTarget,
                rect: source.getBoundingClientRect(),
              })
            }}
          >
            <img
              src={`/references/optical/${principle.image}`}
              alt={principle.alt}
              width={1440}
              height={900}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className="block h-auto w-full"
            />
          </button>
        </section>
      ))}
      {selectedImage && <ImageModal image={selectedImage} onDismiss={dismissImage} />}
    </main>
  )
}
