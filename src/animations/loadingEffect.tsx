import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PageRevealProps {
  onComplete?: () => void;
}

export default function PageReveal({
  onComplete,
}: PageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strips =
      containerRef.current?.querySelectorAll(".strip");
  
    if (!strips) return;
  
    const isMobile = window.innerWidth < 768;
  
    gsap.to(strips, {
      yPercent: isMobile ? 100 : -100,
      duration: 1.5,
      stagger: 0.05,
      ease: "power4.inOut",
      onComplete: () => onComplete?.(),
    });
  }, [onComplete]);

  const stripeCount = window.innerWidth < 768 ? 5 : 9;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex pointer-events-none"
    >
      {Array.from({ length: stripeCount }).map((_, index) => (
        <div
          key={index}
          className="strip flex-1 bg-black"
        />
      ))}
    </div>
  );
}