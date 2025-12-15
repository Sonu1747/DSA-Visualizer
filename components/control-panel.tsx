"use client"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { Play, Pause, RotateCcw, Zap } from "lucide-react"

interface ControlPanelProps {
  isRunning: boolean
  speed: number
  onStart: () => void
  onStop: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  disabled: boolean
}

export function ControlPanel({
  isRunning,
  speed,
  onStart,
  onStop,
  onReset,
  onSpeedChange,
  disabled,
}: ControlPanelProps) {
  return (
    <Card className="p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {!isRunning ? (
            <Button onClick={onStart} className="flex items-center gap-2" disabled={disabled}>
              <Play className="h-4 w-4" /> Start Visualization
            </Button>
          ) : (
            <Button onClick={onStop} variant="outline" className="flex items-center gap-2">
              <Pause className="h-4 w-4" /> Pause
            </Button>
          )}
          <Button onClick={onReset} variant="outline" className="flex items-center gap-2" disabled={disabled}>
            <RotateCcw className="h-4 w-4" /> Reset Data
          </Button>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-1/3">
          <Zap className="h-4 w-4 text-muted-foreground" />
          <Slider
            value={[speed]}
            min={1}
            max={100}
            step={1}
            onValueChange={(value) => onSpeedChange(value[0])}
            disabled={disabled}
            className="flex-1"
          />
          <span className="text-sm font-medium w-8">{speed}%</span>
        </div>
      </div>
    </Card>
  )
}

