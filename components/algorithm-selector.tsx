"use client"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  ChevronDown,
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
import { Card } from "@/components/ui/card"

interface AlgorithmSelectorProps {
  selectedCategory: string | null
  selectedAlgorithm: string | null
  onCategoryChange: (category: string) => void
  onAlgorithmChange: (algorithm: string) => void
}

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

const algorithms = {
  sorting: ["Bubble Sort", "Quick Sort", "Merge Sort", "Insertion Sort", "Selection Sort", "Heap Sort"],
  searching: ["Linear Search", "Binary Search", "Jump Search", "Interpolation Search"],
  arrays: ["Traversal", "Insertion", "Deletion", "Search", "Update"],
  stack: ["Push", "Pop", "Peek", "Applications"],
  linkedlist: ["Insertion", "Deletion", "Traversal", "Search"],
  queue: ["Enqueue", "Dequeue", "Front", "Applications"],
  graph: ["BFS", "DFS", "Dijkstra", "Bellman-Ford", "Kruskal", "Prim"],
  dp: ["Fibonacci", "Knapsack", "Longest Common Subsequence", "Matrix Chain Multiplication"],
  greedy: ["Activity Selection", "Huffman Coding", "Fractional Knapsack", "Minimum Spanning Tree"],
  backtracking: ["N-Queens", "Sudoku Solver", "Rat in a Maze", "Graph Coloring"],
  trees: ["Binary Tree", "BST", "AVL Tree", "Red-Black Tree", "Traversals"],
  mathematical: ["Prime Numbers", "GCD/LCM", "Factorial", "Permutations", "Combinations"],
}

export function AlgorithmSelector({
  selectedCategory,
  selectedAlgorithm,
  onCategoryChange,
  onAlgorithmChange,
}: AlgorithmSelectorProps) {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Select Data Structure or Algorithm</h2>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className="flex-1 sm:flex-none"
            >
              {category.icon}
              <span className="ml-2 hidden md:inline">{category.label}</span>
            </Button>
          ))}
        </div>

        {selectedCategory && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">
                {selectedAlgorithm || "Select Algorithm"} <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {algorithms[selectedCategory as keyof typeof algorithms]?.map((algo) => (
                <DropdownMenuItem key={algo} onClick={() => onAlgorithmChange(algo)}>
                  {algo}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </Card>
  )
}

