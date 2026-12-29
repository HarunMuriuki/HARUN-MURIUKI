# porto-studio

Engineering portfolio for Harun Njihia Muriuki. Next.js 14 App Router, React 18, Tailwind CSS 3 and Framer Motion for the hero drag interactions.

## Direction

Dark, immersive hero built on the original interactive graph canvas, with a large serif name, typewriter roles and draggable profile card and technology stickers. Below it, a restrained editorial structure on solid near-black: hairline borders, no gradients or glow, case-study-led projects with accessible popups, factual experience and contact sections.

## Run

```bash
npm install
npm run dev
```

## Structure

- `components/GraphField.tsx` is the fixed canvas node graph that reacts to the pointer.
- `components/Hero.tsx` contains the name, typewriter roles, draggable profile card and stickers.
- `components/Projects.tsx` contains the even project grid and case-study popups.
- `components/SystemDiagram.tsx` is the SVG architecture diagram for the AML case study.
- `components/CopyEmail.tsx` copies the email address with a mailto fallback.
- `app/page.tsx` contains about, expertise, featured AML case study, experience and contact content.
