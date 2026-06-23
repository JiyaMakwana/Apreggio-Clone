import RollingDigit from "./RollingDigit";

interface CounterProps {
  end: number;
  suffix?: string;
  startAnimation: boolean;
}

export default function Counter({
  end,
  suffix = "",
  startAnimation,
}: CounterProps) {

  
  const digits = end
  .toString()
  .split("")
  .map(Number);
  
  return (
      <div className="flex items-end justify-center">
      {startAnimation &&
        digits.map((digit, index) => (
          <RollingDigit
            key={index}
            value={digit}
            duration={
              Math.max(
                1.2,
                2.5 - index * 0.4
              )
            }
          />
        ))}

      {suffix && (
        <span
          className="
            text-[5rem]
            font-medium
            text-white/80
            // ml-1
          "
        >
          {suffix}
        </span>
      )}
    </div>
  );
}