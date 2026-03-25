"use client";
import { useRef, ReactNode, MouseEvent } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export default function CardTilt({ children, className = "", intensity = 5 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translateY(-4px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg)`;
    el.style.transition = "transform 0.08s ease";
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(0) rotateX(0) rotateY(0)";
    el.style.transition = "transform 0.45s ease";
  };

  return (
    <div
      ref={ref}
      className={`card-tilt ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}
