import Img from './Img'

interface Props {
  eyebrow: string
  title: string
  intro?: string
  image: string
  fallback: string
}

export default function PageHero({ eyebrow, title, intro, image, fallback }: Props) {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <Img name={image} fallback={fallback} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/50" />
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
        <h1 className="max-w-3xl font-display text-5xl font-semibold text-white md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl leading-relaxed text-neutral-300">{intro}</p>}
      </div>
    </section>
  )
}
