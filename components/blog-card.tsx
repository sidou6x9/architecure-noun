import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface BlogCardProps {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  imageUrl: string
  author: {
    name: string
    imageUrl: string
  }
}

export function BlogCard({ id, title, excerpt, date, category, imageUrl, author }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="group overflow-hidden border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
      <Link href={`/blog/${id}`}>
        <div className="aspect-[16/10] relative overflow-hidden">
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
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">{excerpt}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <Image
                src={author.imageUrl || "/placeholder.svg"}
                alt={author.name}
                width={24}
                height={24}
                className="rounded-full"
              />
              <span>{author.name}</span>
            </div>
            <span>{formatDate(date)}</span>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
