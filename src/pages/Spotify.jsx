import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import ImageModal from '../components/ImageModal'
import PromptBox from '../components/PromptBox'
import RipplePreview from '../components/RipplePreview'
import { spotifyPrompts } from '../data/spotifyPrompts'
import useGalleryFocusMode from '../hooks/useGalleryFocusMode'

export default function Spotify({ onHomeClick }) {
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
      <h1 className="m-0 text-3xl font-normal md:text-5xl">SPOTIFY WRAPPED ANIMATION</h1>
      <p className="mt-4 mb-0 max-w-[65ch] font-serif text-xl leading-[normal]">
        These are the prompts I used to recreate the Spotify Wrapped 2026 animation.
        Use them in order, checking the result and making any tweaks before moving
        to the next step. Attach a reference image where it helps, using the examples
        below as a guide. The results may need a few adjustments depending on the model you use.
      </p>
      {spotifyPrompts.map((step, index) => (
        <section key={step.id} className="mt-12" aria-labelledby={step.id}>
          <h2 id={step.id} className="m-0 mb-6 text-2xl font-normal md:text-3xl">
            {index + 1}. {step.title.toUpperCase()}
          </h2>
          {index === 4 ? <RipplePreview /> : <button
            type="button"
            aria-label={`Enlarge image: ${step.alt}`}
            className="gallery-image-button mb-6 block w-full max-w-[560px] cursor-zoom-in border-0 bg-transparent p-0"
            onClick={event => {
              const source = event.currentTarget.querySelector('img')
              setSelectedImage({
                src: `/references/spotify/${step.image}`,
                alt: step.alt,
                source,
                trigger: event.currentTarget,
                rect: source.getBoundingClientRect(),
              })
            }}
          >
            <picture>
              {index === 3 && (
                <source
                  srcSet="/references/spotify/04-blur-and-grain-960.webp 960w, /references/spotify/04-blur-and-grain.webp 1920w"
                  sizes="(max-width: 767px) min(560px, calc(100vw - 48px)), 560px"
                />
              )}
              <img
                src={`/references/spotify/${step.image}`}
                alt={step.alt}
                width={step.width}
                height={step.height}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className="block h-auto w-full"
              />
            </picture>
          </button>}
          <PromptBox prompt={step.prompt} number={index + 1} />
        </section>
      ))}
      {selectedImage && <ImageModal image={selectedImage} onDismiss={dismissImage} />}
    </main>
  )
}
