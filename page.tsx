"use client";

import { useEffect, useState } from "react";
import MemeCard from "@/components/MemeCard";
import { useInView } from "react-intersection-observer";

export default function Home() {

  const [gifs, setGifs] = useState<any[]>([]);
  const [page, setPage] = useState(0);

  const { ref, inView } = useInView();

  async function loadGifs() {

    const res = await fetch("/api/gifs");
    const data = await res.json();

    setGifs((prev) => [...prev, ...data]);
  }

  useEffect(() => {
    loadGifs();
  }, []);

  useEffect(() => {
    if (inView) {
      loadGifs();
      setPage(page + 1);
    }
  }, [inView]);

  return (
    <main className="max-w-xl mx-auto px-3 pb-24">

      {gifs.map((gif, index) => (

        <div key={gif.id}>

          <MemeCard gif={gif} />

          {/* In-feed Ad every 5 posts */}
          {(index + 1) % 5 === 0 && (
            <div className="bg-black h-[250px] flex items-center justify-center text-gray-400 mb-4 rounded-xl">
              Native Ad Slot
            </div>
          )}

        </div>

      ))}

      {/* Infinite Scroll Trigger */}
<div ref={ref} className="h-20 flex justify-center items-center">

  <div className="spinner"></div>

</div>
    </main>
  );
}
