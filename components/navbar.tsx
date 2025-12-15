"use client"

import {
  Code,
  BarChart2,
  Search,
  Network,
  GitBranch,
  Layers,
  Binary,
  Sigma,
  Braces,
  TreePine,
  ArrowLeftRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavbarProps {
  selectedCategory: string | null
  onCategorySelect: (category: string) => void
  onBackToHome: () => void
}

export function Navbar({ selectedCategory, onCategorySelect, onBackToHome }: NavbarProps) {
  const categories = [
    { id: "arrays", label: "Arrays", icon: <Code className="h-5 w-5" /> },
    { id: "stack", label: "Stack", icon: <Layers className="h-5 w-5" /> },
    { id: "linkedlist", label: "LinkedList", icon: <ArrowLeftRight className="h-5 w-5" /> },
    { id: "queue", label: "Queue", icon: <Braces className="h-5 w-5" /> },
    { id: "sorting", label: "Sorting", icon: <BarChart2 className="h-5 w-5" /> },
    { id: "searching", label: "Searching", icon: <Search className="h-5 w-5" /> },
    { id: "graph", label: "Graph", icon: <Network className="h-5 w-5" /> },
    { id: "dp", label: "Dynamic Programming", icon: <GitBranch className="h-5 w-5" /> },
    { id: "greedy", label: "Greedy", icon: <Binary className="h-5 w-5" /> },
    { id: "backtracking", label: "Backtracking", icon: <GitBranch className="h-5 w-5 rotate-180" /> },
    { id: "trees", label: "Trees", icon: <TreePine className="h-5 w-5" /> },
    { id: "mathematical", label: "Mathematical", icon: <Sigma className="h-5 w-5" /> },
  ]

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16">
          <Button variant="ghost" className="font-bold text-xl mr-8" onClick={onBackToHome}>
            DSA Visualizer
          </Button>

          <div className="hidden lg:flex space-x-1 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`nav-item ${selectedCategory === category.id ? "active" : ""}`}
                onClick={() => onCategorySelect(category.id)}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            ))}
          </div>

          <div className="lg:hidden flex-1 overflow-x-auto">
            <div className="flex space-x-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`nav-item ${selectedCategory === category.id ? "active" : ""}`}
                  onClick={() => onCategorySelect(category.id)}
                >
                  {category.icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

