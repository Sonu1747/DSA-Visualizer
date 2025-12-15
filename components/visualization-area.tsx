"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"

import type React from "react"
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { DataStructureDetail } from "./data-structure-detail"

interface VisualizationAreaProps {
  category: string
  algorithm: string | null
  isRunning?: boolean
  speed?: number
  data?: number[]
  setData?: React.Dispatch<React.SetStateAction<number[]>>
  onAlgorithmSelect?: (algorithm: string) => void
}

export function VisualizationArea({
  category,
  algorithm,
  isRunning = false,
  speed = 50,
  data = [],
  setData = () => {},
  onAlgorithmSelect = () => {},
}: VisualizationAreaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const animationRef = useRef<number | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  // Visualization logic
  useEffect(() => {
    if (!canvasRef.current || !algorithm) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions based on container size
    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        canvas.width = container.clientWidth
        canvas.height = 400
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw bars based on data
    const barWidth = canvas.width / data.length
    const maxValue = Math.max(...data, 1) // Avoid division by zero

    data.forEach((value, index) => {
      const barHeight = (value / maxValue) * (canvas.height - 40)

      // Create gradient for bars
      const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height)
      gradient.addColorStop(0, getComputedStyle(document.documentElement).getPropertyValue("--primary").trim())
      gradient.addColorStop(
        1,
        getComputedStyle(document.documentElement).getPropertyValue("--primary-foreground").trim(),
      )

      ctx.fillStyle = gradient
      ctx.fillRect(index * barWidth, canvas.height - barHeight - 20, barWidth - 1, barHeight)

      // Add value labels for wider bars
      if (barWidth > 20 && value > 0) {
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim()
        ctx.font = "10px sans-serif"
        ctx.textAlign = "center"
        ctx.fillText(value.toString(), index * barWidth + barWidth / 2, canvas.height - 5)
      }
    })

    // Animation logic for sorting algorithms
    if (isRunning && algorithm.includes("Sort")) {
      // Simple bubble sort animation for demonstration
      const bubbleSort = async () => {
        const tempData = [...data]
        let swapped = false

        // One pass of bubble sort
        for (let i = 0; i < tempData.length - 1 - currentStep; i++) {
          if (tempData[i] > tempData[i + 1]) {
            // Swap
            ;[tempData[i], tempData[i + 1]] = [tempData[i + 1], tempData[i]]
            swapped = true
            break
          }
        }

        if (swapped) {
          setData(tempData)
        } else {
          // Move to next step
          setCurrentStep((prev) => prev + 1)
          if (currentStep >= tempData.length - 1) {
            // Sorting complete
            setCurrentStep(0)
          }
        }

        // Control animation speed
        const delay = 1000 - speed * 9
        animationRef.current = window.setTimeout(bubbleSort, delay)
      }

      bubbleSort()
    }

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        clearTimeout(animationRef.current)
      }
    }
  }, [algorithm, data, isRunning, speed, currentStep, setData])

  // Algorithm descriptions
  const getAlgorithmDescription = () => {
    const descriptions: Record<string, string> = {
      "Bubble Sort":
        "A simple comparison-based algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
      "Quick Sort":
        "An efficient, divide-and-conquer sorting algorithm that selects a 'pivot' element and partitions the array around the pivot.",
      "Merge Sort":
        "A divide-and-conquer algorithm that divides the input array into two halves, recursively sorts them, and then merges the sorted halves.",
      "Insertion Sort":
        "Builds the final sorted array one item at a time, taking each element and inserting it into its correct position.",
      "Selection Sort":
        "Repeatedly selects the smallest element from the unsorted portion and moves it to the beginning of the array.",
      "Heap Sort":
        "Uses a binary heap data structure to sort elements by building a heap and repeatedly extracting the maximum element.",
    }

    return descriptions[algorithm || ""] || "Select an algorithm to see its description."
  }

  // Handle category click to show detailed information
  useEffect(() => {
    if (category) {
      setShowDetail(true)
    } else {
      setShowDetail(false)
    }
  }, [category])

  return (
    <div className="space-y-6">
      {category && !algorithm ? (
        <DataStructureDetail category={category} />
      ) : (
        <Card className="overflow-hidden">
          <div className="p-6 pb-2">
            {algorithm ? (
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{algorithm}</h2>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground">
                        <Info className="h-5 w-5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>{getAlgorithmDescription()}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            ) : (
              <h2 className="text-xl font-semibold">Visualization</h2>
            )}
          </div>

          <CardContent className="p-0">
            <div className="relative w-full h-[400px] bg-card">
              {algorithm ? (
                <canvas ref={canvasRef} className="w-full h-full" />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  {category ? "Select an algorithm to visualize" : "Select a data structure to learn more"}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Helper functions
function getCategoryTitle(category: string): string {
  const titles: Record<string, string> = {
    arrays: "Array Operations",
    stack: "Stack Data Structure",
    linkedlist: "Linked List Operations",
    queue: "Queue Data Structure",
    sorting: "Sorting Algorithms",
    searching: "Searching Algorithms",
    graph: "Graph Algorithms",
    dp: "Dynamic Programming",
    greedy: "Greedy Algorithms",
    backtracking: "Backtracking Algorithms",
    trees: "Tree Data Structures",
    mathematical: "Mathematical Algorithms",
  }

  return titles[category] || category
}

