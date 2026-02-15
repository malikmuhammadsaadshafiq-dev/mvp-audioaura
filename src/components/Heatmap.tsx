"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface StreamData {
  ts: string;
  ms_played: number;
}

interface HeatmapProps {
  data: StreamData[];
}

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hours = Array.from({ length: 24 }, (_, i) => i);

export function Heatmap({ data }: HeatmapProps) {
  const heatmapData = useMemo(() => {
    const grid: number[][] = Array(7)
      .fill(null)
      .map(() => Array(24).fill(0));

    data.forEach((stream) => {
      const date = new Date(stream.ts);
      const day = date.getDay();
      const hour = date.getHours();
      grid[day][hour] += stream.ms_played;
    });

    const maxValue = Math.max(...grid.flat());
    return { grid, maxValue };
  }, [data]);

  const getIntensity = (value: number) => {
    if (value === 0) return "bg-bg-hover";
    const intensity = value / heatmapData.maxValue;
    if (intensity < 0.2) return "bg-accent/20";
    if (intensity < 0.4) return "bg-accent/40";
    if (intensity < 0.6) return "bg-accent/60";
    if (intensity < 0.8) return "bg-accent/80";
    return "bg-accent";
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="flex mb-2">
          <div className="w-12" />
          <div 
            className="flex-1 grid gap-1"
            style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}
          >
            {hours.map((h) => (
              <div key={h} className="text-center text-xs text-text-tertiary">
                {h}
              </div>
            ))}
          </div>
        </div>
        {days.map((day, dayIndex) => (
          <div key={day} className="flex items-center gap-2 mb-1">
            <div className="w-12 text-xs text-text-secondary text-right pr-2">
              {day}
            </div>
            <div 
              className="flex-1 grid gap-1"
              style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}
            >
              {hours.map((hour) => (
                <div
                  key={`${day}-${hour}`}
                  className={cn(
                    "h-4 rounded-sm transition-colors duration-150",
                    getIntensity(heatmapData.grid[dayIndex][hour])
                  )}
                  title={`${day} ${hour}:00 - ${Math.round(
                    heatmapData.grid[dayIndex][hour] / 60000
                  )} min`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}