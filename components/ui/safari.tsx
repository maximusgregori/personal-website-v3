import type { HTMLAttributes } from "react"
import { cn } from "cn"

const BAR_HEIGHT = 44

export interface SafariProps extends HTMLAttributes<HTMLDivElement> {
  /** The URL to display in the Safari address bar. */
  url: string
  imageSrc: string
  imageAlt: string
  imageClassName?: string
  /** Drawing width. Close to the rendered width keeps the address bar readable. */
  width: number
  /** Height of the screen area below the bar, in the same units as `width`. */
  screenHeight: number
}

export function Safari({
  url,
  imageSrc,
  imageAlt,
  imageClassName,
  width,
  screenHeight,
  className,
  ...props
}: SafariProps) {
  const addressX = 80
  const addressWidth = width - addressX * 2

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border bg-background",
        className
      )}
      {...props}
    >
      <svg
        viewBox={`0 0 ${width} ${BAR_HEIGHT}`}
        className="block h-auto w-full border-b"
      >
        {[20, 36, 52].map((cx) => (
          <circle key={cx} cx={cx} cy="22" r="5" className="fill-border" />
        ))}
        <rect
          x={addressX}
          y="8"
          width={addressWidth}
          height="28"
          rx="4"
          className="fill-muted"
        />
        <text
          x={width / 2}
          y="26.5"
          textAnchor="middle"
          fontSize="13"
          className="fill-muted-foreground"
        >
          {url}
        </text>
      </svg>
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: `${width}/${screenHeight}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, nothing to optimize */}
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className={cn("absolute top-0 left-0", imageClassName)}
        />
      </div>
    </div>
  )
}
