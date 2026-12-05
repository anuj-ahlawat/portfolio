"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target;
      if (target instanceof Element && target.closest("a, button, [role='button'], [data-cursor-hover]")) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{ opacity: visible ? 1 : 0 }} className="cursor-dot" />
      <div ref={ringRef} style={{ opacity: visible ? 1 : 0 }} className={`cursor-ring ${hovered ? "hovered" : ""}`} />
    </>
  );
}
