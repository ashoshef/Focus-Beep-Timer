import React, { useEffect, useRef } from "react";
import { FocusTimer } from "./components/FocusTimer";
import DialogDemo from "./components/DialogDemo";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createRipple = (e: MouseEvent) => {
      const ripple = document.createElement("div");
      ripple.className = "ripple";

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      container.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 800);
    };

    container.addEventListener("mousemove", createRipple);

    return () => {
      container.removeEventListener("mousemove", createRipple);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gray-800 flex items-center justify-center p-4 relative overflow-hidden mouse-ripple-container"
      style={{
        background:
          "linear-gradient(135deg, #374151 0%, #4b5563 50%, #374151 100%)",
      }}
    >
      <FocusTimer />
      <DialogDemo />
    </div>
  );
}