"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { blogPosts } from "@/lib/utils"
import { BlogCard } from "@/components/blog-card"
import { PageHeader } from "@/components/page-header"
import { Breadcrumb } from "@/components/breadcrumb"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function BlogClientPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("newest")

  const categories = Array.from(new Set(blogPosts.map((post) => post.category)))

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts

    // Filter by category
    if (activeCategory !== "All") {
      filtered = filtered.filter((post) => post.category === activeCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.author.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Sort posts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case "oldest":
          return new Date(a.date).getTime() - new Date(b.date).getTime()
        case "title":
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

    return filtered
  }, [activeCategory, searchTerm, sortBy])

  return (
    <>
      <main>
        <PageHeader
          title="Our Blog"
          description="Explore our insights on architecture, design trends, sustainability, and the built environment."
        >
          <Breadcrumb items={[{ label: "Blog" }]} />
        </PageHeader>

        <section className="py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-6">
            {/* Filters */}
            <div className="max-w-4xl mx-auto mb-12">
              <div className="space-y-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Category and Sort Filters */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  {/* Category Filters */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={activeCategory === "All" ? "default" : "outline"}
                      onClick={() => setActiveCategory("All")}
                      className={
                        activeCategory === "All"
                          ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                          : "border-gray-300 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300"
                      }
                    >
                      All
                    </Button>
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={activeCategory === category ? "default" : "outline"}
                        onClick={() => setActiveCategory(category)}
                        className={
                          activeCategory === category
                            ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                            : "border-gray-300 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300"
                        }
                      >
                        {category}
                      </Button>
                    ))}
                  </div>

                  {/* Sort Options */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">Sort by:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:border-emerald-500 focus:ring-emerald-500"
                    >
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                      <option value="title">Title</option>
                    </select>
                  </div>
                </div>

                {/* Results Summary */}
                <div className="text-sm text-gray-500">
                  {activeCategory !== "All" && (
                    <span>
                      Category: <span className="font-medium text-emerald-600">{activeCategory}</span>
                    </span>
                  )}
                  {searchTerm && (
                    <span className="ml-2">
                      Search: <span className="font-medium text-emerald-600">"{searchTerm}"</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="mt-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory}-${searchTerm}-${sortBy}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                    >
                      <BlogCard
                        id={post.id}
                        title={post.title}
                        excerpt={post.excerpt}
                        date={post.date}
                        category={post.category}
                        imageUrl={post.imageUrl}
                        author={post.author}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {filteredPosts.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No articles found</h3>
                    <p className="text-gray-500">
                      Try adjusting your filters or search terms to find what you're looking for.
                    </p>
                  </div>
                </motion.div>
              )}

              {filteredPosts.length > 0 && (
                <div className="mt-16 text-center">
                  <p className="text-gray-600">
                    Showing {filteredPosts.length} of {blogPosts.length} articles
                  </p>
                </div>
              )}
            </div>

            {/* Featured Categories */}
            {activeCategory === "All" && searchTerm === "" && (
              <div className="mt-20">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore by Category</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Dive deeper into specific topics that interest you most
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => {
                    const categoryPosts = blogPosts.filter((post) => post.category === category)
                    return (
                      <motion.div
                        key={category}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white border border-gray-200 rounded-lg p-6 hover:border-emerald-300 hover:shadow-lg transition-all cursor-pointer"
                        onClick={() => setActiveCategory(category)}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                          <span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded-full text-sm font-medium">
                            {categoryPosts.length}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                          {category === "Sustainability" &&
                            "Explore eco-friendly design practices and green building innovations"}
                          {category === "Urban Planning" &&
                            "Discover modern approaches to city development and community design"}
                          {category === "Design" &&
                            "Learn about the latest trends and principles in architectural design"}
                        </p>
                        <div className="flex items-center text-emerald-600 text-sm font-medium">
                          View articles
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
