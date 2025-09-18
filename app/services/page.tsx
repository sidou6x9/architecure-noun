import Link from "next/link"
import { Building2, Clock, Compass, FileText, Home, Lightbulb, Ruler, Smartphone } from "lucide-react"

import { services } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { PageHeader } from "@/components/page-header"
import { ServiceCard } from "@/components/service-card"

export const metadata = {
  title: "Services | ARCHIFORM",
  description:
    "Explore our comprehensive range of architectural services including design, planning, and project management.",
}

export default function ServicesPage() {
  // Map services to include icons
  const servicesWithIcons = services.map((service, index) => {
    const icons = [Building2, Ruler, Compass, Lightbulb, FileText, Clock, Home, Smartphone]
    const Icon = icons[index % icons.length]
    return { ...service, icon: Icon }
  })

  return (
    <>
      <main className="flex-1">
        <div className="container px-4 md:px-6">
          <PageHeader
            title="Our Services"
            description="Comprehensive architectural services tailored to meet the unique needs of each client and project."
            breadcrumbItems={[{ label: "Services" }]}
            className="py-10 md:py-16"
          />
        </div>

        {/* Services Overview */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {servicesWithIcons.map((service) => (
                <ServiceCard
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Services */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Our Process</h2>
              <p className="mt-4 text-xl text-muted-foreground">
                We follow a comprehensive, collaborative process to ensure successful outcomes for every project.
              </p>
            </div>
            <div className="mt-16 space-y-16">
              {services.map((service, index) => (
                <div key={service.title} id={service.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-20">
                  <div
                    className={`grid gap-8 ${index % 2 === 0 ? "lg:grid-cols-[2fr_1fr]" : "lg:grid-cols-[1fr_2fr] lg:[&>div:first-child]:order-2 lg:[&>div:last-child]:order-1"}`}
                  >
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <p className="text-muted-foreground">{service.longDescription}</p>
                    </div>
                    <div className="aspect-video overflow-hidden rounded-lg bg-muted">
                      <div className="h-full w-full relative">
                        <img
                          src={`/placeholder.svg?height=400&width=600&query=${encodeURIComponent(service.title + " architecture service")}`}
                          alt={service.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Our Design Process</h2>
              <p className="mt-4 text-xl text-muted-foreground">
                We follow a structured yet flexible process that guides projects from initial concept to successful
                completion.
              </p>
            </div>
            <div className="mt-16">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" />
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      1
                    </div>
                    <h3 className="mt-4 text-xl font-bold">Discovery</h3>
                    <p className="mt-2 text-center text-muted-foreground">
                      We begin by understanding your goals, requirements, constraints, and aspirations through in-depth
                      consultation.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" />
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      2
                    </div>
                    <h3 className="mt-4 text-xl font-bold">Concept Design</h3>
                    <p className="mt-2 text-center text-muted-foreground">
                      We develop initial design concepts that respond to your needs, the site context, and regulatory
                      requirements.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" />
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      3
                    </div>
                    <h3 className="mt-4 text-xl font-bold">Design Development</h3>
                    <p className="mt-2 text-center text-muted-foreground">
                      We refine the selected concept, developing detailed plans, elevations, sections, and material
                      selections.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      4
                    </div>
                    <h3 className="mt-4 text-xl font-bold">Documentation & Delivery</h3>
                    <p className="mt-2 text-center text-muted-foreground">
                      We prepare comprehensive construction documents and provide oversight during the building process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Ready to Start Your Project?</h2>
              <p className="mt-4 max-w-[600px] md:text-xl">
                Contact us today to discuss how our services can help bring your architectural vision to life.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Contact Us</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
                >
                  <Link href="/portfolio">View Our Portfolio</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
