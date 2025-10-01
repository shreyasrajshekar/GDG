"use client";

import { useEffect, useRef, useState } from "react";

export default function FloatingCircles() {
  const [circles, setCircles] = useState([
    { 
      x: 200, y: 200, dx: 0.3, dy: 0.2, size: 300, 
      color: `radial-gradient(circle at 30% 30%, #8AB4F8 0%, #4285F4 60%, #0F61D2 100%)` // Blue shiny
    },
    { 
      x: 100, y: 600, dx: -0.25, dy: 0.3, size: 250, 
      color: `radial-gradient(circle at 30% 30%, #FF8A80 0%, #EA4335 60%, #B71C1C 100%)` // Red shiny
    },
    { 
      x: 900, y: 150, dx: 0.2, dy: -0.25, size: 200, 
      color: `radial-gradient(circle at 30% 30%, #81C995 0%, #34A853 60%, #0B5D2D 100%)` // Green shiny
    },
    { 
      x: 1200, y: 500, dx: -0.3, dy: -0.2, size: 225, 
      color: `radial-gradient(circle at 30% 30%, #FFEB61 0%, #FBBC05 60%, #C99A03 100%)` // Yellow shiny
    }
  ]);

  const mouse = useRef({ x: 0, y: 0 });

  // Track mouse position
  useEffect(() => {
    const move = e => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Physics loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCircles(prev =>
        prev.map((c, i, arr) => {
          let { x, y, dx, dy, size } = c;

          // --- Cursor repulsion ---
          const distX = x + size / 2 - mouse.current.x;
          const distY = y + size / 2 - mouse.current.y;
          const dist = Math.sqrt(distX * distX + distY * distY);

          if (dist < 150 && dist > 0) {
            dx += (distX / dist) * 0.05;
            dy += (distY / dist) * 0.05;
          }

          // --- Circle-circle interaction ---
          arr.forEach((other, j) => {
            if (i !== j) {
              const dxBetween = (x + size / 2) - (other.x + other.size / 2);
              const dyBetween = (y + size / 2) - (other.y + other.size / 2);
              const distance = Math.sqrt(dxBetween * dxBetween + dyBetween * dyBetween);

              if (distance < (size / 2 + other.size / 2)) {
                dx += (dxBetween / distance) * 0.05;
                dy += (dyBetween / distance) * 0.05;
              }
            }
          });

          // --- Keep a base drift ---
          const baseSpeed = 0.2;
          if (Math.abs(dx) < baseSpeed) dx = dx < 0 ? -baseSpeed : baseSpeed;
          if (Math.abs(dy) < baseSpeed) dy = dy < 0 ? -baseSpeed : baseSpeed;

          // Smooth damping (prevents infinite acceleration)
          dx *= 0.99;
          dy *= 0.99;

          // Update positions
          x += dx;
          y += dy;

          // Bounce off screen edges
          if (x < 0 || x > window.innerWidth - size) dx *= -1;
          if (y < 0 || y > window.innerHeight - size) dy *= -1;

          return { ...c, x, y, dx, dy };
        })
      );
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
  {circles.map((c, i) => (
    <div
      key={i}
      className="absolute rounded-full"
      style={{
        top: c.y,
        left: c.x,
        width: c.size,
        height: c.size,
        background: c.color,
        border: "1px solid black",
      }}
    />
  ))}
</div>

  

  );
}
