"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { projects } from "@/lib/utils"
import { ProjectCard } from "@/components/project-card"
import { PortfolioFilters } from "@/components/portfolio-filters"
import { PageHeader } from "@/components/page-header"
import { Breadcrumb } from "@/components/breadcrumb"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const categories = Array.from(new Set(projects.map((project) => project.category)))

  const filteredProjects = useMemo(() => {
    let filtered = projects

    // Filter by category
    if (activeCategory !== "All") {
      filtered = filtered.filter((project) => project.category === activeCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.category.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }, [activeCategory, searchTerm])

  return (
    <>
      <main>
        <PageHeader
          title="Our Portfolio"
          description="Explore our diverse collection of architectural projects, from residential complexes to commercial developments."
        >
          <Breadcrumb items={[{ label: "Portfolio" }]} />
        </PageHeader>

        <section className="py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <PortfolioFilters
                categories={categories}
                onFilterChange={setActiveCategory}
                onSearchChange={setSearchTerm}
                activeCategory={activeCategory}
              />
            </div>

            <div className="mt-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory}-${searchTerm}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                    >
                      <ProjectCard
                        id={project.id}
                        title={project.title}
                        description={project.description}
                        category={project.category}
                        imageUrl={project.imageUrl}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {filteredProjects.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects found</h3>
                    <p className="text-gray-500">
                      Try adjusting your filters or search terms to find what you're looking for.
                    </p>
                  </div>
                </motion.div>
              )}

              {filteredProjects.length > 0 && (
                <div className="mt-16 text-center">
                  <p className="text-gray-600">
                    Showing {filteredProjects.length} of {projects.length} projects
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
