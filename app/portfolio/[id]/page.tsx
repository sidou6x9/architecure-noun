import Link from "next/link"
import { ArrowLeft, Calendar, MapPin, Users, Ruler } from "lucide-react"

import { projects } from "@/lib/utils"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { ProjectCard } from "@/components/project-card"
import { ImageGallery } from "@/components/image-gallery"
import { ShareButtons } from "@/components/share-buttons"
import { Separator } from "@/components/ui/separator"

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return {
      title: "Project Not Found | ARCHIFORM",
    }
  }

  return {
    title: `${project.title} | ARCHIFORM Portfolio`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return (
      <>
        <main className="flex-1">
          <div className="container px-4 py-16 md:px-6 md:py-24">
            <h1 className="text-3xl font-bold">Project Not Found</h1>
            <p className="mt-4 text-muted-foreground">
              The project you're looking for doesn't exist or has been removed.
            </p>
            <Button asChild className="mt-8">
              <Link href="/portfolio">Back to Portfolio</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  // Get related projects (same category, excluding current)
  const relatedProjects = projects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 3)

  // Mock gallery images
  const galleryImages = [
    {
      url: project.imageUrl || "/placeholder.svg",
      alt: `${project.title} exterior view`,
      caption: "Main exterior view showcasing the building's distinctive facade",
    },
    {
      url: `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(project.title + " interior lobby")}`,
      alt: `${project.title} interior lobby`,
      caption: "Spacious interior lobby with natural lighting",
    },
    {
      url: `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(project.title + " architectural detail")}`,
      alt: `${project.title} architectural detail`,
      caption: "Detailed view of the innovative structural elements",
    },
    {
      url: `/placeholder.svg?height=800&width=1200&query=${encodeURIComponent(project.title + " night view")}`,
      alt: `${project.title} night view`,
      caption: "Illuminated facade creating a striking nighttime presence",
    },
  ]

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="container px-4 md:px-6">
          <div className="py-8">
            <Breadcrumb items={[{ label: "Portfolio", href: "/portfolio" }, { label: project.title }]} />
          </div>
        </div>

        {/* Project Header */}
        <section className="container px-4 md:px-6 mb-12">
          <div className="max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
              <div className="flex gap-2">
                <ShareButtons
                  url={`/portfolio/${project.id}`}
                  title={project.title}
                  description={project.description}
                />
                <Button asChild variant="outline" size="sm">
                  <Link href="/portfolio" className="gap-2">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Link>
                </Button>
              </div>
            </div>
            <p className="text-xl text-muted-foreground">{project.description}</p>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="container px-4 md:px-6 mb-12">
          <ImageGallery images={galleryImages} />
        </section>

        {/* Project Details */}
        <section className="container px-4 md:px-6 mb-16">
          <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{project.fullDescription}</p>
              </div>

              <Separator />

              <div>
                <h3 className="text-2xl font-bold mb-4">Design Approach</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our design approach for this project focused on creating a harmonious relationship between the
                  building and its context, while meeting the functional requirements and aspirations of the client. We
                  employed sustainable design strategies including passive solar design, energy-efficient systems, and
                  locally sourced materials to minimize environmental impact.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The architectural language draws inspiration from the local vernacular while incorporating
                  contemporary elements that speak to the building's forward-thinking purpose. Every detail has been
                  carefully considered to create spaces that are not only beautiful but also highly functional and
                  adaptable to changing needs over time.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="text-2xl font-bold mb-4">Sustainability Features</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      LEED Platinum certification achieved through comprehensive sustainable design strategies
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Solar panel array providing 40% of the building's energy needs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Rainwater harvesting system for irrigation and greywater recycling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>High-performance building envelope reducing energy consumption by 35%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Use of locally sourced and recycled materials throughout construction</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Project Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">{project.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Completion</p>
                      <p className="text-muted-foreground">{project.year}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Client</p>
                      <p className="text-muted-foreground">{project.client}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Ruler className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Size</p>
                      <p className="text-muted-foreground">45,000 sq ft</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Services Provided</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Architectural Design</li>
                  <li>• Interior Design</li>
                  <li>• Sustainable Design Consulting</li>
                  <li>• Construction Administration</li>
                  <li>• 3D Visualization</li>
                </ul>
              </div>

              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h3 className="text-xl font-bold mb-4">Awards & Recognition</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• AIA Design Excellence Award 2023</li>
                  <li>• LEED Platinum Certification</li>
                  <li>• Best Public Building - Architecture Magazine</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="bg-muted/30 py-16">
            <div className="container px-4 md:px-6">
              <h2 className="text-3xl font-bold mb-8">Related Projects</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((relatedProject) => (
                  <ProjectCard
                    key={relatedProject.id}
                    id={relatedProject.id}
                    title={relatedProject.title}
                    description={relatedProject.description}
                    category={relatedProject.category}
                    imageUrl={relatedProject.imageUrl}
                    location={relatedProject.location}
                    year={relatedProject.year}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  )
}
