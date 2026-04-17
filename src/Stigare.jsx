"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Stigare() {
  const boxesRef = useRef([]);

  useEffect(() => {
    // Animate boxes with stagger
    gsap.from(boxesRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: {
        each: 0.2,      // delay between each element
        from: "center", // start animation from center outward
      },
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-10">GSAP Stagger Demo</h1>
      <div className="grid grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            ref={(el) => (boxesRef.current[i] = el)}
            className="w-16 h-16 bg-green-500 rounded-xl shadow-lg flex items-center justify-center"
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
