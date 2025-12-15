"use client"

import {
  Code,
  BarChart2,
  Search,
  Network,
  GitBranch,
  Layers,
  Binary,
  Braces,
  ArrowLeftRight,
  GitFork,
  TreePine,
  Calculator,
} from "lucide-react"
import { Card } from "@/components/ui/card"

interface CategoryGridProps {
  onCategorySelect: (category: string) => void
}

export function CategoryGrid({ onCategorySelect }: CategoryGridProps) {
  const categories = [
    {
      id: "arrays",
      label: "Arrays",
      icon: <Code className="category-icon" />,
      description: "Learn about array operations and manipulations",
    },
    {
      id: "stack",
      label: "Stack",
      icon: <Layers className="category-icon" />,
      description: "Learn about stack operations and manipulations",
    },
    {
      id: "linkedlist",
      label: "LinkedList",
      icon: <ArrowLeftRight className="category-icon" />,
      description: "Learn about LinkedList operations and manipulations",
    },
    {
      id: "queue",
      label: "Queue",
      icon: <Braces className="category-icon" />,
      description: "Queue operations and manipulations",
    },
    {
      id: "sorting",
      label: "Sorting",
      icon: <BarChart2 className="category-icon" />,
      description: "Visualize different sorting algorithms in action",
    },
    {
      id: "searching",
      label: "Searching",
      icon: <Search className="category-icon" />,
      description: "Understand linear and binary search algorithms",
    },
    {
      id: "graph",
      label: "Graph",
      icon: <Network className="category-icon" />,
      description: "Explore graph algorithms and traversals",
    },
    {
      id: "dp",
      label: "Dynamic Programming",
      icon: <GitBranch className="category-icon" />,
      description: "Learn dynamic programming techniques",
    },
    {
      id: "greedy",
      label: "Greedy",
      icon: <Binary className="category-icon" />,
      description: "Understand greedy algorithm approaches",
    },
    {
      id: "backtracking",
      label: "Backtracking",
      icon: <GitFork className="category-icon" />,
      description: "Explore backtracking algorithms and problem-solving",
    },
    {
      id: "trees",
      label: "Trees",
      icon: <TreePine className="category-icon" />,
      description: "Learn about tree data structures and operations",
    },
    {
      id: "mathematical",
      label: "Mathematical",
      icon: <Calculator className="category-icon" />,
      description: "Understand mathematical algorithms and concepts",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <Card key={category.id} className="category-card" onClick={() => onCategorySelect(category.id)}>
          {category.icon}
          <h2 className="text-xl font-semibold mb-2">{category.label}</h2>
          <p className="text-center text-muted-foreground">{category.description}</p>
        </Card>
      ))}
    </div>
  )
}

