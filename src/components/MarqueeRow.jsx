import { Children, cloneElement } from 'react'

export default function MarqueeRow({ speed, reverse, children }) {
  const items = Children.toArray(children)
  const tripled = items.flatMap((child, i) =>
    [0, 1, 2].map((copy) => cloneElement(child, { key: `${child.key}-${copy}` }))
  )

  return (
    <div className="relative w-full max-w-[1280px] overflow-hidden mb-5 sm:mb-6
                    before:content-[''] before:absolute before:inset-y-0 before:left-0 before:w-12 sm:before:w-20 before:z-10 before:pointer-events-none before:bg-gradient-to-r before:from-[#0a0a0f] before:to-transparent
                    after:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-12 sm:after:w-20 after:z-10 after:pointer-events-none after:bg-gradient-to-l after:from-[#0a0a0f] after:to-transparent">
      <div
        className="flex gap-3 sm:gap-5 md:gap-6 w-max animate-[scroll_var(--duration)_linear_infinite] hover:[animation-play-state:paused]"
        style={{
          '--duration': `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {tripled}
      </div>
    </div>
  )
}
