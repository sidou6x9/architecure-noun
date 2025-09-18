import type React from "react"
interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="bg-gray-50 py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-gray-900 mb-4">{title}</h1>
          {description && <p className="text-xl text-gray-600 mb-8">{description}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}
