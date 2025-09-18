import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface ProjectCardProps {
  id: string
  title: string
  description: string
  category: string
  imageUrl: string
}

export function ProjectCard({ id, title, description, category, imageUrl }: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
      <Link href={`/portfolio/${id}`}>
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">{category}</Badge>
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-600 leading-relaxed">{description}</p>
        </CardContent>
      </Link>
    </Card>
  )
}
