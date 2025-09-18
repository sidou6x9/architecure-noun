"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface PortfolioFiltersProps {
  categories: string[]
  onFilterChange: (category: string) => void
  onSearchChange: (search: string) => void
  activeCategory: string
}

export function PortfolioFilters({
  categories,
  onFilterChange,
  onSearchChange,
  activeCategory,
}: PortfolioFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    onSearchChange(value)
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={activeCategory === "All" ? "default" : "outline"}
          onClick={() => onFilterChange("All")}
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
            onClick={() => onFilterChange(category)}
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

      {/* Results Summary */}
      <div className="text-sm text-gray-500">
        {activeCategory !== "All" && (
          <span>
            Filtered by: <span className="font-medium text-emerald-600">{activeCategory}</span>
          </span>
        )}
        {searchTerm && (
          <span className="ml-2">
            Search: <span className="font-medium text-emerald-600">"{searchTerm}"</span>
          </span>
        )}
      </div>
    </div>
  )
}
