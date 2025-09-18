"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Users, Award, Building2, Lightbulb, CheckCircle, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import { TestimonialsCarousel } from "@/components/testimonials-carousel"

const services = [
  {
    name: "Architectural Design",
    description: "Innovative and sustainable architectural solutions for residential, commercial, and public spaces.",
    icon: Building2,
    href: "/services",
  },
  {
    name: "Interior Design",
    description: "Creating beautiful, functional interior spaces that reflect your vision and enhance daily life.",
    icon: Lightbulb,
    href: "/services",
  },
  {
    name: "Urban Planning",
    description: "Strategic planning and design for sustainable urban development and community growth.",
    icon: Users,
    href: "/services",
  },
]

const featuredProjects = [
  {
    id: "urban-renewal-center",
    title: "Urban Renewal Center",
    description: "A mixed-use development that revitalizes downtown Chicago with sustainable design principles.",
    image: "/modern-urban-building.png",
    category: "Commercial",
    year: "2023",
    location: "Chicago, IL",
  },
  {
    id: "harmony-corporate-headquarters",
    title: "Harmony Corporate Headquarters",
    description: "LEED Platinum certified office building featuring biophilic design and renewable energy systems.",
    image: "/modern-corporate-hq.png",
    category: "Commercial",
    year: "2022",
    location: "Seattle, WA",
  },
  {
    id: "azure-residential-tower",
    title: "Azure Residential Tower",
    description: "Luxury residential tower with panoramic views and sustainable living features.",
    image: "/modern-residential-tower.png",
    category: "Residential",
    year: "2022",
    location: "Miami, FL",
  },
]

const whyChooseUs = [
  {
    name: "Award-Winning Design",
    description: "Our work has been recognized with numerous prestigious architecture and design awards.",
    icon: Award,
  },
  {
    name: "Sustainable Focus",
    description:
      "We prioritize environmental responsibility in every project, creating buildings that benefit both people and planet.",
    icon: CheckCircle,
  },
  {
    name: "Innovation-Driven",
    description: "We embrace cutting-edge technology and design methodologies to deliver exceptional results.",
    icon: TrendingUp,
  },
]

const blogPosts = [
  {
    id: "sustainable-architecture-trends-2024",
    title: "Sustainable Architecture Trends for 2024",
    excerpt: "Explore the latest innovations in green building design and sustainable construction practices.",
    author: "Sarah Chen",
    date: "2024-01-15",
    readTime: "5 min read",
    image: "/sustainable-building.png",
    category: "Sustainability",
  },
  {
    id: "future-of-urban-planning",
    title: "The Future of Urban Planning",
    excerpt: "How smart cities and technology are reshaping the way we design urban environments.",
    author: "Michael Rodriguez",
    date: "2024-01-10",
    readTime: "7 min read",
    image: "/urban-planning-aerial-view.png",
    category: "Urban Planning",
  },
  {
    id: "biophilic-design-principles",
    title: "Biophilic Design Principles",
    excerpt: "Integrating nature into architectural design for improved wellbeing and environmental harmony.",
    author: "Emily Johnson",
    date: "2024-01-05",
    readTime: "6 min read",
    image: "/biophilic-design.jpg",
    category: "Design",
  },
]

export default function HomePage() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            // Unobserve after animation to prevent re-triggering
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 py-24 sm:py-32 lg:py-40 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-architecture-emerald.png"
            alt="Modern architecture with emerald lighting"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-gray-900/40 to-emerald-900/30" />
        </div>

        {/* Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-emerald-400/5 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white/5 rotate-45 blur-lg"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl animate-slide-in-left">
              Designing the Future of Architecture
            </h1>
            <p
              className="mt-6 text-lg leading-8 text-gray-300 animate-slide-in-left opacity-0"
              style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              We create innovative, sustainable architectural solutions that transform spaces and inspire communities.
              From concept to completion, we bring your vision to life.
            </p>
            <div
              className="mt-10 flex items-center gap-x-6 animate-slide-in-left opacity-0"
              style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
            >
              <Button
                asChild
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 hover:scale-105 transition-all duration-300"
              >
                <Link href="/portfolio">View Our Work</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-white border-white hover:bg-white hover:text-gray-900 hover:scale-105 transition-all duration-300 bg-transparent"
              >
                <Link href="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative bg-gradient-to-b from-white to-gray-50/50 py-24 sm:py-32 overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-emerald-100/40 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-0 w-32 h-32 bg-emerald-200/20 rotate-12 blur-xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center animate-on-scroll">
              <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
                <span className="mr-1 text-emerald-600">✦</span> Client Testimonials
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Trusted by clients worldwide
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Our commitment to excellence has earned us recognition and trust from clients across the globe.
              </p>
            </div>
            <div className="mt-16 animate-on-scroll">
              <TestimonialsCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-gray-50 to-emerald-50/30 py-24 sm:py-32 overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-l from-emerald-100/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-emerald-50/50 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute top-1/3 left-1/3 w-24 h-24 bg-emerald-200/20 rotate-45 blur-xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <div className="lg:pr-8 lg:pt-4">
              <div className="lg:max-w-lg">
                <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
                  <span className="mr-1 text-emerald-600">✦</span> About Us
                </div>
                <h2 className="text-base font-semibold leading-7 text-emerald-600 animate-on-scroll">
                  About Noun Studio
                </h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl animate-on-scroll">
                  Creating spaces that inspire
                </p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Founded in 2009, Noun Studio has grown from a small studio to a leading architectural firm known for
                  innovative design and sustainable practices. We believe that great architecture has the power to
                  transform communities and improve lives.
                </p>
                <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                  <div className="relative pl-9 hover:translate-x-2 transition-transform duration-300">
                    <dt className="inline font-semibold text-gray-900">
                      <Award className="absolute left-1 top-1 h-5 w-5 text-emerald-500" aria-hidden="true" />
                      Award-winning designs.
                    </dt>
                    <dd className="inline">
                      {" "}
                      Our projects have received recognition from prestigious architecture organizations worldwide.
                    </dd>
                  </div>
                  <div className="relative pl-9 hover:translate-x-2 transition-transform duration-300">
                    <dt className="inline font-semibold text-gray-900">
                      <CheckCircle className="absolute left-1 top-1 h-5 w-5 text-emerald-500" aria-hidden="true" />
                      Sustainable practices.
                    </dt>
                    <dd className="inline">
                      {" "}
                      We integrate environmental responsibility into every aspect of our design process.
                    </dd>
                  </div>
                  <div className="relative pl-9 hover:translate-x-2 transition-transform duration-300">
                    <dt className="inline font-semibold text-gray-900">
                      <Users className="absolute left-1 top-1 h-5 w-5 text-emerald-500" aria-hidden="true" />
                      Collaborative approach.
                    </dt>
                    <dd className="inline">
                      {" "}
                      We work closely with clients, communities, and consultants to achieve exceptional results.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                <div className="aspect-[4/5] overflow-hidden rounded-lg group">
                  <Image
                    src="/architecture-studio-interior-workspace.jpg"
                    alt="Architecture studio workspace"
                    width={400}
                    height={500}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-lg group">
                  <Image
                    src="/architects-team-collaboration-meeting.jpg"
                    alt="Team collaboration meeting"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 sm:space-y-6 lg:space-y-8 pt-8">
                <div className="aspect-square overflow-hidden rounded-lg group">
                  <Image
                    src="/architecture-model-making-design-process.jpg"
                    alt="Architecture model making process"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-lg group">
                  <Image
                    src="/completed-modern-building-architecture-exterior.jpg"
                    alt="Completed modern building exterior"
                    width={400}
                    height={500}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative bg-gradient-to-b from-white via-white to-gray-50/30 py-24 sm:py-32 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,150,105,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(5,150,105,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>

        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-50/60 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-56 h-56 bg-emerald-100/40 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-emerald-200/20 rotate-12 blur-xl"></div>
          <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-emerald-300/10 rotate-45 blur-lg"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-on-scroll">
            <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
              <span className="mr-1 text-emerald-600">✦</span> Our Services
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Comprehensive Architectural Solutions
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We offer comprehensive architectural services from initial concept through project completion.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none animate-on-scroll">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3 relative">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className="flex flex-col group hover:scale-105 transition-all duration-300 p-6 rounded-lg border border-gray-200 shadow-sm hover:border-emerald-300 hover:shadow-lg hover:bg-white/90 hover:backdrop-blur-sm relative z-10"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-emerald-50 group-hover:from-emerald-200 group-hover:to-emerald-100 transition-all duration-300 shadow-lg">
                      <service.icon
                        className="h-6 w-6 flex-none text-emerald-600 group-hover:scale-110 transition-transform duration-300"
                        aria-hidden="true"
                      />
                    </div>
                    {service.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{service.description}</p>
                    <p className="mt-6">
                      <Link
                        href={service.href}
                        className="text-sm font-semibold leading-6 text-emerald-600 hover:text-emerald-500 inline-flex items-center group-hover:translate-x-1 transition-transform duration-300"
                      >
                        Learn more <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative bg-gradient-to-br from-gray-50 via-emerald-50/20 to-gray-50 py-24 sm:py-32 overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-gradient-to-bl from-emerald-100/40 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gradient-to-tr from-emerald-50/60 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute top-1/3 right-10 w-28 h-28 bg-emerald-200/15 rotate-45 blur-xl"></div>
          <div className="absolute bottom-1/3 left-10 w-36 h-36 bg-emerald-100/25 rounded-full blur-2xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-on-scroll">
            <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
              <span className="mr-1 text-emerald-600">✦</span> Our Work
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Featured Projects</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Explore some of our most innovative and impactful architectural projects.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Card
                key={project.id}
                className="flex flex-col overflow-hidden group hover:shadow-xl hover:scale-105 animate-on-scroll transition-all duration-500 bg-white/80 backdrop-blur-sm border border-gray-200 shadow-md hover:border-emerald-300"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge className="absolute top-4 left-4 bg-emerald-600 hover:bg-emerald-700">
                    {project.category}
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl group-hover:text-emerald-600 transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                    <span className="text-sm text-gray-500">{project.year}</span>
                  </div>
                  <CardDescription className="text-sm text-gray-500">{project.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-gray-600">{project.description}</p>
                  <div className="mt-6">
                    <Link
                      href={`/portfolio/${project.id}`}
                      className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-500 group-hover:translate-x-1 transition-transform duration-300"
                    >
                      View Project <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-emerald-200 hover:bg-emerald-50"
            >
              <Link href="/portfolio">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative bg-gradient-to-b from-white via-white to-emerald-50/20 py-24 sm:py-32 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(5,150,105,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(5,150,105,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>

        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/3 w-64 h-64 bg-emerald-50/50 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/3 w-48 h-48 bg-emerald-100/30 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-10 w-32 h-32 bg-emerald-200/15 rotate-12 blur-xl"></div>
          <div className="absolute bottom-1/4 right-10 w-24 h-24 bg-emerald-300/10 rotate-45 blur-lg"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-on-scroll">
            <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
              <span className="mr-1 text-emerald-600">✦</span> Why Choose Us
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Excellence in Every Detail</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We combine creativity, expertise, and sustainability to deliver exceptional architectural solutions.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none animate-on-scroll">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3 relative">
              {whyChooseUs.map((feature, index) => (
                <div
                  key={feature.name}
                  className="flex flex-col items-center text-center group hover:scale-105 transition-all duration-300 relative z-10"
                >
                  <dt className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-50 mb-6 group-hover:from-emerald-200 group-hover:to-emerald-100 transition-all duration-300 shadow-lg relative">
                    <feature.icon
                      className="h-8 w-8 text-emerald-600 group-hover:scale-110 transition-transform duration-300"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 rounded-full bg-emerald-200/20 animate-pulse opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                  </dt>
                  <dd className="text-base font-semibold leading-7 text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.name}
                  </dd>
                  <dd className="text-base leading-7 text-gray-600">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="relative bg-gradient-to-br from-gray-50 via-gray-50 to-emerald-50/30 py-24 sm:py-32 overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-72 h-72 bg-gradient-to-l from-emerald-100/40 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-56 h-56 bg-gradient-to-r from-emerald-50/60 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-emerald-200/20 rotate-45 blur-2xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center animate-on-scroll">
            <div className="inline-flex items-center border border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100/80 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm mb-4 transition-colors">
              <span className="mr-1 text-emerald-600">✦</span> Latest Insights
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest Insights</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Stay updated with the latest trends, insights, and innovations in architecture and design.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="flex flex-col overflow-hidden group hover:shadow-xl hover:scale-105 transition-all duration-500 bg-white/80 backdrop-blur-sm border border-gray-200 shadow-md hover:border-emerald-300"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge className="absolute top-4 left-4 bg-emerald-600 hover:bg-emerald-700">{post.category}</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl line-clamp-2 group-hover:text-emerald-600 transition-colors duration-300">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-500 group-hover:translate-x-1 transition-transform duration-300"
                    >
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border-emerald-200 hover:bg-emerald-50"
            >
              <Link href="/blog">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section with Interactive Background Ripple Effect */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-600 to-emerald-700 overflow-hidden min-h-[600px] flex items-center">
        {/* Interactive Background Ripple Effect */}
        <BackgroundRippleEffect rippleColor="rgba(255, 255, 255, 0.2)" backgroundColor="transparent" />

        <div className="relative px-6 py-24 sm:px-6 sm:py-32 lg:px-8 z-20 w-full">
          <div className="mx-auto max-w-2xl text-center animate-on-scroll">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to start your project?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-emerald-100">
              Let's discuss how we can bring your architectural vision to life. Contact us today for a consultation.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm text-emerald-200/80">
              Click anywhere on the background to create ripple effects and explore our interactive design.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button
                asChild
                size="lg"
                className="bg-white text-emerald-600 hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg relative z-10"
              >
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-white border-white/80 hover:bg-white hover:text-emerald-600 hover:scale-105 transition-all duration-300 bg-white/10 backdrop-blur-sm relative z-10"
              >
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
