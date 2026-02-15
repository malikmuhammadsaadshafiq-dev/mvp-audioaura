"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface StreamData {
  master_metadata_album_artist_name?: string;
  ms_played: number;
}

interface ArtistChartProps {
  data: StreamData[];
  limit?: number;
}

export function ArtistChart({ data, limit = 10 }: ArtistChartProps) {
  const chartData = useMemo(() => {
    const artistMap = new Map<string, number>();
    
    data.forEach((stream) => {
      const artist = stream.master_metadata_album_artist_name || "Unknown Artist";
      const current = artistMap.get(artist) || 0;
      artistMap.set(artist, current + stream.ms_played);
    });

    return Array.from(artistMap.entries())
      .map(([name, ms]) => ({
        name: name.length > 20 ? name.slice(0, 20) + "..." : name,
        fullName: name,
        hours: Math.round(ms / 3600000 * 10) / 10,
      }))
      .sort((a, b) => b.hours - a.hours)
      .slice(0, limit);
  }, [data, limit]);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
          <XAxis
            type="number"
            stroke="var(--text-tertiary)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke="var(--text-secondary)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={120}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--bg-overlay)",
              border: "1px solid var(--border-default)",
              borderRadius: "6px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "var(--text-primary)" }}
            itemStyle={{ color: "var(--accent)" }}
            formatter={(value: number) => [`${value} hours`, "Listening Time"]}
          />
          <Bar dataKey="hours" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 0 ? "var(--accent)" : "var(--accent-hover)"}
                fillOpacity={1 - index * 0.08}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}