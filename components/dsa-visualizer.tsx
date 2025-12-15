"use client"

import { useState } from "react"
import { AlgorithmSelector } from "./algorithm-selector"
import { VisualizationArea } from "./visualization-area"
import { ControlPanel } from "./control-panel"
import { ThemeToggle } from "./theme-toggle"

export function DSAVisualizer() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string | null>(null)
  const [speed, setSpeed] = useState<number>(50)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [data, setData] = useState<number[]>([])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setSelectedAlgorithm(null)
    setIsRunning(false)

    // Generate new random data when category changes
    const newData = Array.from({ length: 50 }, () => Math.floor(Math.random() * 100) + 1)
    setData(newData)
  }

  const handleAlgorithmChange = (algorithm: string) => {
    setSelectedAlgorithm(algorithm)
    setIsRunning(false)

    // Generate new random data when algorithm changes
    const newData = Array.from({ length: 50 }, () => Math.floor(Math.random() * 100) + 1)
    setData(newData)
  }

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed)
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    const newData = Array.from({ length: 50 }, () => Math.floor(Math.random() * 100) + 1)
    setData(newData)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          DSA Visualizer
        </h1>
        <ThemeToggle />
      </header>

      <div className="space-y-6">
        <AlgorithmSelector
          selectedCategory={selectedCategory}
          selectedAlgorithm={selectedAlgorithm}
          onCategoryChange={handleCategoryChange}
          onAlgorithmChange={handleAlgorithmChange}
        />

        <VisualizationArea
          category={selectedCategory || ""}
          algorithm={selectedAlgorithm}
          isRunning={isRunning}
          speed={speed}
          data={data}
          setData={setData}
          onAlgorithmSelect={handleAlgorithmChange}
        />

        {selectedAlgorithm && (
          <ControlPanel
            isRunning={isRunning}
            speed={speed}
            onStart={handleStart}
            onStop={handleStop}
            onReset={handleReset}
            onSpeedChange={handleSpeedChange}
            disabled={!selectedAlgorithm}
          />
        )}
      </div>
    </div>
  )
}

