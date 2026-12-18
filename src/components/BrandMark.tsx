import Image from 'next/image'

export default function BrandMark({ size = 42 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-[22%] bg-[#2f80f6]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src="/levervantage-mark.webp"
        alt=""
        width={size * 2}
        height={size * 2}
        className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  )
}
