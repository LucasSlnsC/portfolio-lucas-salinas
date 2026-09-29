"use client";

import { useEffect } from "react";

export function MouseGlow() {
  useEffect(() => {
    const updatePosition = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
      document.documentElement.dataset.mouseActive = "true";
    };

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${progress}`);
    };

    const hideGlow = () => {
      document.documentElement.dataset.mouseActive = "false";
    };

    window.addEventListener("pointermove", updatePosition);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointerleave", hideGlow);
    window.addEventListener("blur", hideGlow);
    updateScroll();

    return () => {
      window.removeEventListener("pointermove", updatePosition);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointerleave", hideGlow);
      window.removeEventListener("blur", hideGlow);
    };
  }, []);

  return (
    <>
      <div className="mouse-glow" aria-hidden="true" />
      <div className="scroll-thread" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
