import hero640 from '../assets/hero-640.webp'
import hero960 from '../assets/hero-960.webp'
import hero1280 from '../assets/hero-1280.webp'
import heroFull from '../assets/hero-1674.webp'

export default function Home() {
  return (
    <main className="relative h-dvh font-display font-light">
      <img
        src={hero1280}
        srcSet={`${hero640} 640w, ${hero960} 960w, ${hero1280} 1280w, ${heroFull} 1674w`}
        sizes="(max-width: 767px) 90vw, min(70vw, 600px)"
        width={1674}
        height={1371}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        alt="A taped paper note reading Working On Something"
        className="absolute left-1/2 top-1/3 block h-auto max-h-[70dvh] w-[90vw] -translate-x-1/2 -translate-y-1/2 object-contain md:top-[40%] md:w-[min(70vw,600px)]"
      />
      <div
        className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 flex w-[calc(100%-48px)] -translate-x-1/2 flex-col items-center gap-2 text-center text-white"
      >
        <a href="https://www.instagram.com/anthonyalxnder/" className="tracking-[0.06em] text-white no-underline">
          @ANTHONYALXNDER
        </a>
      </div>
    </main>
  )
}
