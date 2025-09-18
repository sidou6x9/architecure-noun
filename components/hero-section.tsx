import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  title: string
  description: string
  primaryAction: {
    text: string
    href: string
  }
  secondaryAction: {
    text: string
    href: string
  }
  imageUrl: string
}

export function HeroSection({ title, description, primaryAction, secondaryAction, imageUrl }: HeroSectionProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image src={imageUrl || "/placeholder.svg"} alt="Hero background" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container px-4 md:px-6">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-lg">
            {title}
          </h1>
          <p className="max-w-[600px] text-lg md:text-xl text-white/90 drop-shadow-md">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button asChild size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg">
              <Link href={primaryAction.href}>{primaryAction.text}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm bg-transparent"
            >
              <Link href={secondaryAction.href}>{secondaryAction.text}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
