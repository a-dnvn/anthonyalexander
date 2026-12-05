export const spotifyPrompts = [
  {
    id: 'trimmed-rings',
    title: 'Make the trimmed concentric rings',
    image: '01-trimmed-rings.webp',
    width: 1920,
    height: 1200,
    alt: 'Four pairs of thin blue arcs above and below an empty charcoal centre.',
    prompt: `Use the attached image as a reference to build a graphic with editable SVG paths. Set the canvas to **1920 × 1200** with a solid charcoal background (\`#1E1D20\`).

Draw four slightly elliptical rings around the exact center of the canvas. Make them about 10% wider than they are tall, with vertical radii of roughly 21%, 34%, 46%, and 57% of the canvas height. Let the largest ring extend beyond the canvas.

Trim away the left and right sides of each ring. Keep one arc centered at 12 o’clock and a mirrored arc centered at 6 o’clock. Start with a span of about 75 degrees for the innermost arcs and increase it to about 92 degrees for the outermost arcs. Use a thin blue stroke (\`#6489E8\`) and leave the middle of the canvas empty.

Generate the arcs from a shared center, with radius and angular span as parameters so the same geometry can be animated later.`,
  },
  {
    id: 'thickened-arcs',
    title: 'Thicken and taper the arcs',
    image: '02-thickened-arcs.webp',
    width: 1920,
    height: 1200,
    alt: 'Solid blue crescents with thick middles and tapered tips on charcoal.',
    prompt: `Turn each thin blue arc into a filled crescent using the attached image as a reference. Keep the original curve as the centerline. Pull the two edges apart around its midpoint, then bring them together smoothly at each tip.

Make the inner crescent the slimmest. Use midpoint thicknesses of roughly 70, 105, 130, and 150 pixels from the innermost ring to the outermost. Keep the fill blue (\`#6489E8\`) and the edges sharp.

Construct each crescent as a closed path by tracing one side of the arc and returning along the other. At each point, offset both edges from the centerline by \`halfThickness × sqrt(1 − u²)\`, where \`u\` runs from −1 at one tip to +1 at the other. This gives the crescent a full middle and smoothly tapered ends.`,
  },
  {
    id: 'color-layers',
    title: 'Build the color layers',
    image: '03-color-layers.webp',
    width: 1920,
    height: 1200,
    alt: 'Sharp violet, blue, cyan and olive crescents, with more layers in the outer rings.',
    prompt: `Using the attached image as a reference, nest additional crescents along the same centerline. Vary their thickness and span so each inner band exposes a rim of the color beneath it.

Use these proportions relative to the blue crescent, in back-to-front order.

- **Violet outer band (\`#704DEA\`)** — 155% thickness and 121% span.
- **Blue body (\`#6489E8\`)** — 100% thickness and 100% span.
- **Cyan inner band (\`#8BC9E1\`)** — 78% thickness and 83% span.
- **Olive-green core (\`#628327\`)** — 62% thickness and 68% span.

Give the innermost ripple just two visible layers, violet and blue. Introduce cyan and then green as the rings get larger, building up to four main layers. Keep the green nested inside the cyan, with the cyan rim visible around the tips. Use sharp edges so the layers are easy to see.`,
  },
  {
    id: 'blur-and-grain',
    title: 'Add blur, glow, and grain',
    image: '04-blur-and-grain.webp',
    width: 1920,
    height: 1200,
    alt: 'Soft violet and blue ripples with olive centres and fine grain across the charcoal background.',
    prompt: `Use the attached image as a reference to soften the boundaries of the colored crescents. At 1920 × 1200, start with Gaussian blur values of about 25 px for violet, 20 px for blue, 17 px for cyan, and 16 px for green. The innermost ripple should read as one soft blue-violet crescent, while the larger ripples should still have distinct olive centers.

Add a wide, zero-offset glow in \`#7150EB\` behind the colored bands. Start with a blur of about 55 px so it spreads into the charcoal around the arcs. Add a pale mint highlight (\`#C0E2CC\`) at the midpoint of the outermost green core. Make it roughly 45% of the blue arc’s length and blur it softly into the green.

Add fine monochrome grain across the canvas using seeded procedural noise. Center the noise at neutral mid-gray and blend it using Overlay so the charcoal (\`#1E1D20\`) gains texture without lifting its average brightness. Keep the noise pattern fixed in place.`,
  },
  {
    id: 'purple-ripples',
    title: 'Animate the purple ripples',
    image: '05-purple-ripples-poster.webp',
    width: 800,
    height: 500,
    alt: 'A looping animation of purple, blue, cyan and olive ripples moving outward from the dark centre.',
    prompt: `Use the attached GIF as a reference to animate the finished design as a continuous outward loop. Start with the completed ripples already visible.

Form new ripples near the inner edge of the dark opening. Increase each ripple’s radius so its upper arc travels upward and its lower arc travels downward. Keep both arcs anchored to the shared center. Let the outermost ripples pass out of frame as new ones form inside.

Tie each ripple’s thickness, angular span, and layer visibility to its radius. Start with a slim violet (\`#704DEA\`) and blue (\`#6489E8\`) crescent. As it expands, gradually reveal the cyan band (\`#8BC9E1\`) and olive-green core (\`#628327\`). Let the broadest ripples pick up the pale mint highlight (\`#C0E2CC\`). Carry the violet glow (\`#7150EB\`) outward with each ripple.

Keep the camera fixed and the grain stationary over the charcoal background (\`#1E1D20\`). Match the arrangement and direction of the ripples across the loop boundary so the animation repeats seamlessly.`,
  },
]
