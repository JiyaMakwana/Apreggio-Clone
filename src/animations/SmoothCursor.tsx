import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import '../index.css';
// import { ArrowRight } from "lucide-react";
// import theme from "../assets/colors/theme";
interface SmoothCursorProps {
    visitMode?: boolean;
  }
const SmoothCursor: React.FC<SmoothCursorProps> = ({
    visitMode = false,
}) => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
 
  // Small dot — default cursor
  const dotX = useSpring(cursorX, { stiffness: 600, damping: 60 });
  const dotY = useSpring(cursorY, { stiffness: 600, damping: 60 });
//   const dotOpacity = useSpring(1, { stiffness: 500, damping: 40 });
 
  // Large follower circle with arrow
  const followerX = useSpring(cursorX, { stiffness: 180, damping: 32 });
  const followerY = useSpring(cursorY, { stiffness: 180, damping: 32 });
//   const followerScale = useSpring(1, {
//     stiffness: 400,
//     damping: 35,
//   });
  
//   const followerOpacity = useSpring(1, {
//     stiffness: 500,
//     damping: 40,
//   });
 
//   const attachedCards = useRef<Set<Element>>(new Set());
 
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
 
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);
 

return (
    <>
      {/* Small Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-6 w-6 rounded-full bg-destructive"
        animate={{
          opacity: visitMode ? 0 : 1,
          scale: visitMode ? 0 : 1,
        }}
        transition={{
        //   duration: 0.1,
          ease: "easeInOut",
        }}
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
  
      {/* Visit Cursor */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999]
        flex items-center justify-center
        rounded-full bg-white/75 shadow-xl
        md:w-28 md:h-28 w-24 h-24"
        animate={{
          opacity: visitMode ? 1 : 0,
          scale: visitMode ? 1 : 0.5,
        }}
        transition={{
        //   duration: 0.1,
          ease: "easeInOut",
        }}
        style={{
          x: followerX,
          y: followerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <span className="text-black text-lg md:text-[1.5rem] font-medium tracking-wide">
          VISIT
        </span>
      </motion.div>
    </>
  );
};
 
export default SmoothCursor;