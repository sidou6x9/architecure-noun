import Image from "next/image"
import Link from "next/link"
import { Linkedin, Mail, Twitter } from "lucide-react"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface TeamMemberCardProps {
  name: string
  role: string
  bio: string
  imageUrl: string
  socialLinks?: {
    linkedin?: string
    twitter?: string
    email?: string
  }
}

export function TeamMemberCard({ name, role, bio, imageUrl, socialLinks }: TeamMemberCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md border-gray-200 hover:border-emerald-300">
      <div className="aspect-square relative">
        <Image src={imageUrl || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <CardHeader>
        <CardTitle className="text-gray-900">{name}</CardTitle>
        <CardDescription className="text-gray-600">{role}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 line-clamp-3">{bio}</p>
      </CardContent>
      <CardFooter className="flex justify-start space-x-4">
        {socialLinks?.linkedin && (
          <Link href={socialLinks.linkedin} className="text-gray-500 hover:text-emerald-600 transition-colors">
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
        )}
        {socialLinks?.twitter && (
          <Link href={socialLinks.twitter} className="text-gray-500 hover:text-emerald-600 transition-colors">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </Link>
        )}
        {socialLinks?.email && (
          <Link href={`mailto:${socialLinks.email}`} className="text-gray-500 hover:text-emerald-600 transition-colors">
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}
