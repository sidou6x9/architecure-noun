import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar } from "lucide-react"

import { blogPosts, formatDate } from "@/lib/utils"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { ShareButtons } from "@/components/share-buttons"

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const post = blogPosts.find((p) => p.id === params.id)

  if (!post) {
    return {
      title: "Post Not Found | ARCHIFORM",
    }
  }

  return {
    title: `${post.title} | ARCHIFORM Blog`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts.find((p) => p.id === params.id)

  if (!post) {
    return (
      <>
        <main className="flex-1">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <h1 className="text-3xl font-bold">Post Not Found</h1>
            <p className="mt-4 text-gray-600">The blog post you're looking for doesn't exist or has been removed.</p>
            <Button asChild className="mt-8 bg-orange-500 hover:bg-orange-600 text-white">
              <Link href="/blog">Back to Blog</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="container px-4 md:px-6">
          <div className="py-8">
            <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50 bg-transparent"
              >
                <Link href="/blog" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back to Blog
                </Link>
              </Button>
              <ShareButtons url={`/blog/${post.id}`} title={post.title} description={post.excerpt} />
            </div>
          </div>
        </div>

        <article className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gray-900">{post.title}</h1>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">
                    {post.author.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <span className="font-medium text-gray-900">{post.author.name}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-500">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
            </div>

            <div className="mt-8 aspect-video relative overflow-hidden rounded-lg">
              <Image
                src={post.imageUrl || "/placeholder.svg"}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="prose prose-gray mx-auto mt-8 max-w-none">
              <p className="text-xl text-gray-600 leading-relaxed">{post.excerpt}</p>

              <p className="text-gray-600 leading-relaxed">
                The architectural landscape is constantly evolving, shaped by technological innovations, changing social
                needs, and environmental imperatives. As we navigate the complexities of contemporary practice, it's
                essential to stay informed about emerging trends and approaches that can enhance our work and its
                impact.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Understanding the Context</h2>

              <p className="text-gray-600 leading-relaxed">
                Architecture never exists in isolation—it responds to and shapes its context. Today's architectural
                challenges require a nuanced understanding of multiple factors: environmental conditions, cultural
                heritage, social dynamics, economic constraints, and technological possibilities. By deeply engaging
                with these contextual elements, we can create designs that are not only aesthetically compelling but
                also meaningful and sustainable.
              </p>

              <p className="text-gray-600 leading-relaxed">
                This contextual approach is particularly relevant in urban environments, where the interplay between
                buildings, public spaces, and infrastructure creates complex systems that affect quality of life.
                Thoughtful architectural interventions can enhance urban vitality, promote social interaction, and
                contribute to more resilient communities.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Innovative Approaches</h2>

              <p className="text-gray-600 leading-relaxed">
                Innovation in architecture isn't limited to formal experimentation or technological novelty. It
                encompasses new ways of thinking about program, materiality, construction methods, and the very process
                of design itself. Collaborative, interdisciplinary approaches that bring together diverse expertise can
                lead to solutions that address complex challenges more effectively.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Digital tools have expanded our capabilities for analysis, visualization, and fabrication, enabling more
                informed design decisions and greater precision in execution. However, these tools are most valuable
                when they complement rather than replace the fundamental human aspects of architectural thinking:
                empathy, creativity, and judgment.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Looking Forward</h2>

              <p className="text-gray-600 leading-relaxed">
                As we look to the future, several key considerations will shape architectural practice:
              </p>

              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>
                  <strong>Climate Resilience:</strong> Designing for a changing climate requires both mitigation
                  strategies to reduce carbon emissions and adaptation measures to address increasing environmental
                  stresses.
                </li>
                <li>
                  <strong>Social Equity:</strong> Architecture has a role to play in creating more inclusive
                  environments that serve diverse populations and address historical inequities.
                </li>
                <li>
                  <strong>Technological Integration:</strong> The thoughtful incorporation of digital technologies can
                  enhance design processes and outcomes.
                </li>
              </ul>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
