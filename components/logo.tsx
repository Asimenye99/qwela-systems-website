import Image from "next/image"

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Image
      src={inverted ? "/brand/qwela-logo-white.png" : "/brand/qwela-logo.png"}
      alt="Qwela Systems — Ideas that connect"
      width={2100}
      height={720}
      priority={!inverted}
      className="h-10 w-auto self-start object-contain md:h-11"
    />
  )
}
