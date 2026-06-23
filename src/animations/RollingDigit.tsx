import { useEffect, useRef } from "react";
import gsap from "gsap";

interface RollingDigitProps {
  value: number;
  duration: number;
}

export default function RollingDigit({
  value,
  duration,
}: RollingDigitProps) {
  const columnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!columnRef.current) return;

    gsap.fromTo(
      columnRef.current,
      {
        y: 0,
        opacity: 0.5,
        filter: "blur(8px)",
      },
      {
        y: -(value * 120),
        opacity: 1,
        filter: "blur(0px)",
        duration,
        ease: "expo.out",
      }
    );
  }, [value, duration]);

  return (
    <div className="overflow-hidden h-[120px] w-[45px]">
      <div ref={columnRef}>
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="
              h-[120px]
              flex
              items-center
              justify-center
              text-[5rem]
              font-medium
              text-white/80
            "
          >
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}