"use client"

import { useState } from "react"
import { Navbar } from "./navbar"
import { CategoryGrid } from "./category-grid"
import { DataStructureDetail } from "./data-structure-detail"
import { Footer } from "./footer"

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
  }

  const handleBackToHome = () => {
    setSelectedCategory(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        onBackToHome={handleBackToHome}
      />
      <main className="flex-1 container mx-auto px-4 py-8">
        {selectedCategory ? (
          <DataStructureDetail category={selectedCategory} onBack={handleBackToHome} />
        ) : (
          <CategoryGrid onCategorySelect={handleCategorySelect} />
        )}
      </main>
      <Footer />
    </div>
  )
}

