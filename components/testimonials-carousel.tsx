"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "CEO, Urban Development Corp",
    company: "Urban Development Corp",
    avatar: "/professional-woman-architect.png",
    rating: 5,
    text: "ARCHIFORM transformed our vision into reality with their innovative mixed-use development. Their attention to sustainability and community impact exceeded our expectations.",
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Property Developer",
    company: "Luxury Living LLC",
    avatar: "/professional-man-urban-planner.jpg",
    rating: 5,
    text: "The residential tower project was completed on time and within budget. The design is both beautiful and functional, creating a true landmark in our city.",
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Facilities Director",
    company: "Tech Innovations Inc",
    avatar: "/professional-interior-designer.png",
    rating: 5,
    text: "Our corporate headquarters has become a source of pride for our employees. ARCHIFORM's biophilic design approach has significantly improved workplace satisfaction.",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Resort Owner",
    company: "Wellness Resorts Group",
    avatar: "/professional-man-resort-owner.jpg",
    rating: 5,
    text: "The wellness retreat design perfectly captures our brand essence. Guests consistently praise the seamless integration with the natural environment.",
  },
  {
    id: 5,
    name: "Lisa Park",
    role: "University Dean",
    company: "Future Tech University",
    avatar: "/professional-woman-university-dean.jpg",
    rating: 5,
    text: "The innovation hub has become the heart of our campus. Students and faculty love the collaborative spaces and cutting-edge design features.",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Community Leader",
    company: "EcoLiving Developments",
    avatar: "/professional-man-community-leader.jpg",
    rating: 5,
    text: "ARCHIFORM's sustainable housing complex sets a new standard for eco-friendly living. The community response has been overwhelmingly positive.",
  },
]

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext()
    }, 4000) // Change every 4 seconds

    return () => clearInterval(interval)
  }, [currentIndex])

  const handleNext = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
      setIsTransitioning(false)
    }, 500)
  }

  const handlePrev = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
      setIsTransitioning(false)
    }, 500)
  }

  const handleIndicatorClick = (index: number) => {
    if (isTransitioning || index === currentIndex) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex(index)
      setIsTransitioning(false)
    }, 500)
  }

  // Get the three testimonials to display
  const getVisibleTestimonials = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % testimonials.length
      visible.push(testimonials[index])
    }
    return visible
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="relative  w-full max-w-7xl mx-auto px-4">
      {/* Navigation buttons */}
     

     

      {/* Main carousel container */}
      <div className="relative h-[320px] md:h-[280px] overflow-hidden">
        <div className="absolute inset-0 flex items-center">
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-6 w-full transition-all duration-500 ease-in-out ${
              isTransitioning ? "opacity-70" : "opacity-100"
            }`}
          >
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${currentIndex}-${index}`}
                className={`bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300  hover:border-emerald-300 ${
                  index === 1 ? "scale-105 z-10" : "scale-100 z-0"
                }`}
              >
                {/* Stars */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed text-sm md:text-base line-clamp-4">
                  "{testimonial.text}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate text-sm md:text-base">{testimonial.name}</div>
                    <div className="text-xs md:text-sm text-gray-600 truncate">{testimonial.role}</div>
                    <div className="text-xs md:text-sm text-emerald-600 font-medium truncate">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Indicators with animation */}
      <div className="flex justify-center mt-8 space-x-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => handleIndicatorClick(index)}
            className={`relative overflow-hidden transition-all duration-300 rounded-full ${
              index === currentIndex
                ? "bg-emerald-600 w-10 h-3 shadow-lg"
                : "bg-gray-300 hover:bg-emerald-400 w-3 h-3 hover:scale-125"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          >
            {index === currentIndex && (
              <div className="absolute inset-0 bg-emerald-400 rounded-full animate-pulse opacity-50"></div>
            )}
          </button>
        ))}
      </div>

      {/* Stats overlay with slide-up animation */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: "500+", label: "Projects Completed" },
          { value: "15+", label: "Years of Experience" },
          { value: "50+", label: "Team Members" },
          { value: "25+", label: "Awards Won" },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="text-center transform transition-all duration-500 hover:scale-110 hover:-translate-y-2"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="text-3xl font-bold text-emerald-600 mb-2 transition-colors duration-300 hover:text-emerald-700">
              {stat.value}
            </div>
            <div className="text-sm font-semibold text-gray-600 transition-colors duration-300 hover:text-gray-800">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
