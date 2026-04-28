'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Play, Layout as LayoutIcon } from "lucide-react"

const LAYOUTS = [
  {
    id: 1,
    name: "Tilted Fan Grid",
    description: "A dynamic tilted grid that expands on hover, perfect for showcasing creative teams with a modern flair.",
    videoUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Placeholder
    features: ["Interactive Tilt", "Hover Expansion", "Smooth Animations"]
  },
  {
    id: 2,
    name: "Stacked Slider",
    description: "A sleek, stacked card layout that transitions smoothly between entries, ideal for focused profiles.",
    videoUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Placeholder
    features: ["Stacked Cards", "Progressive Reveal", "Responsive Slider"]
  },
  {
    id: 3,
    name: "Zig-Zag Carousel",
    description: "A playful zig-zag masonry slider that adds rhythm and energy to your video grid.",
    videoUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Placeholder
    features: ["Masonry Style", "Auto-playing Slider", "Dynamic Heights"]
  },
  {
    id: 4,
    name: "Minimal Masonry",
    description: "A clean, whitespace-friendly masonry grid with variable heights and pagination.",
    videoUrl: "https://vjs.zencdn.net/v/oceans.mp4", // Placeholder
    features: ["Clean Typography", "Variable Heights", "Paginated View"]
  }
]

interface LayoutSelectorProps {
  currentLayout?: number;
  onSelectAction: (id: number) => void;
  isUpdating?: boolean;
}

export default function LayoutSelector({ currentLayout = 1, onSelectAction, isUpdating }: LayoutSelectorProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
      {LAYOUTS.map((layout) => (
        <Card 
          key={layout.id} 
          className={`overflow-hidden transition-all duration-300 border-2 ${
            currentLayout === layout.id 
              ? 'border-primary shadow-lg ring-2 ring-primary/20' 
              : 'border-transparent hover:border-muted-foreground/20'
          }`}
          onMouseEnter={() => setHoveredId(layout.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <div className="relative aspect-video bg-muted group overflow-hidden">
            {/* Video Preview */}
            <video
              src={layout.videoUrl}
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
              autoPlay={hoveredId === layout.id}
            />
            
            {!hoveredId && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity">
                <Play className="w-12 h-12 text-white fill-white opacity-80" />
              </div>
            )}
            
            {currentLayout === layout.id && (
              <div className="absolute top-3 right-3 bg-primary text-primary-foreground p-1.5 rounded-full shadow-lg">
                <Check className="w-4 h-4" />
              </div>
            )}
            
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
               <span className="text-white font-medium flex items-center gap-2">
                 <LayoutIcon className="w-4 h-4" />
                 Layout {layout.id}
               </span>
            </div>
          </div>

          <CardHeader className="pb-2">
            <CardTitle className="text-xl">{layout.name}</CardTitle>
          </CardHeader>
          
          <CardContent className="pb-4">
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {layout.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {layout.features.map(feature => (
                <span key={feature} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-muted rounded-md text-muted-foreground">
                  {feature}
                </span>
              ))}
            </div>
          </CardContent>

          <CardFooter className="bg-muted/50 border-t pt-4">
            <Button 
              className="w-full" 
              variant={currentLayout === layout.id ? "secondary" : "default"}
              onClick={() => onSelectAction(layout.id)}
              disabled={currentLayout === layout.id || isUpdating}
            >
              {currentLayout === layout.id ? "Currently Selected" : "Select Layout"}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
