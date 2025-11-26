"use client";

import { useState } from "react";
import Image from "next/image";
import planesData from "./src/data/planes.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Plane {
  name: string;
  full: string;
  artwork: string;
  text: string;
  text_es: string;
  id: string;
}

export default function Home() {
  const [currentPlane, setCurrentPlane] = useState<Plane | null>(null);

  // Filter out any planes that might be missing an ID to satisfy TypeScript and ensure valid images
  const validPlanes = planesData.filter((plane): plane is Plane => typeof plane.id === 'string');

  const getRandomPlane = () => {
    const randomIndex = Math.floor(Math.random() * validPlanes.length);
    setCurrentPlane(validPlanes[randomIndex]);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-4 font-sans text-zinc-50">
      <main className="flex w-full max-w-7xl flex-col items-center gap-8">
        <div className="flex w-full flex-col items-center gap-4">
          <Button
            onClick={getRandomPlane}
            size="lg"
            className="text-lg font-semibold"
          >
            Load Random Plane
          </Button>
        </div>

        {currentPlane && (
          <div className="flex w-full flex-col items-center gap-6 animate-in fade-in zoom-in duration-300">
            <div className="relative w-full aspect-[16/9] max-h-[70vh] overflow-hidden rounded-xl shadow-2xl border border-zinc-800">
              <Image
                src={`/planes/${currentPlane.id}.jpg`}
                alt={currentPlane.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <Card className="w-full max-w-4xl bg-zinc-900 border-zinc-800">
              <CardContent className="p-6 text-center">
                <h2 className="mb-4 text-2xl font-bold text-zinc-100">{currentPlane.name}</h2>
                <p className="whitespace-pre-wrap text-lg text-zinc-300 leading-relaxed">
                  {currentPlane.text}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {!currentPlane && (
          <div className="text-center text-zinc-500 mt-12">
            <p className="text-xl">Click the button to travel to a random plane.</p>
          </div>
        )}
      </main>
    </div>
  );
}
