// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import infoMain from "../../assets/images/infoMain.mp4";
// import { floatingCards as cards } from "../../data/info.js";

// gsap.registerPlugin(ScrollTrigger);

// type CardItem = {
//   id: string;
//   src: string;
//   alt: string;
//   className: string;
//   xRatio: number;
//   yRatio: number;
//   rotate: number;
//   zIndex: number;
// };

// export default function Information() {
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const videoShellRef = useRef<HTMLDivElement | null>(null);
//   const titleRef = useRef<HTMLHeadingElement | null>(null);

//   useLayoutEffect(() => {
//     if (!sectionRef.current) return;

//     const ctx = gsap.context(() => {
//       const cardEls = gsap.utils.toArray<HTMLElement>("[data-floating-card]");

//       gsap.set(cardEls, {
//         opacity: 0,
//         scale: 0.92,
//         x: 0,
//         y: 0,
//         rotate: 0,
//         transformOrigin: "center center",
//       });

//       gsap.set(videoShellRef.current, {
//         scale: 1,
//         y: 0,
//         transformOrigin: "center center",
//       });

//       gsap.set(titleRef.current, {
//         scale: 1,
//         y: 0,
//         transformOrigin: "center center",
//       });

//     //   const segment = 2.9;
//     //   const moveDuration = 1.8;
//     //   const fadeDuration = 1.1;

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: () => `+=${window.innerHeight * 24}`,
//           pin: true,
//           scrub: 1,
//           anticipatePin: 1,
//           invalidateOnRefresh: true,
//         },
//         defaults: {
//           ease: "none",
//         },
//       });

//       tl.to(
//         videoShellRef.current,
//         {
//             scale: 0.42,
//             duration: 24,
//             ease: "none",
//         },
//         0
//       );

//       tl.to(
//         titleRef.current,
//         {
//             scale: 2.4,
//             duration: 24,
//             ease: "none",
//         },
//         0
//       );

//         const revealDuration = 3.4;
//         const travelDuration = 3.8;
//         const fadeDuration = 2.4;

// // Card 2 starts when Card 1 is 50% visible
// const overlap = revealDuration * 0.5;

// cards.forEach((card, index) => {
//   const start = index * overlap;

//   const finalX = window.innerWidth * card.xRatio;
//   const finalY = window.innerHeight * card.yRatio;

//   // Reveal from bottom center
//   tl.fromTo(
//     `[data-card="${card.id}"]`,
//     {
//       opacity: 0,
//       scale: 0.92,
//     //   x: -320,
//     x: window.innerWidth * card.xRatio * 2,
//       y: 850,
//       rotate: 0,
//     },
//     {
//       opacity: 1,
//       scale: 1,
//       x: 0,
//       y: 0,
//     //   rotate: card.rotate,
//       duration: revealDuration,
//       ease: "none",
//     },
//     start
//   );

//   // Travel to final position
//   tl.to(
//     `[data-card="${card.id}"]`,
//     {
//       x: finalX,
//       y: finalY,
//       duration: travelDuration,
//       ease: "none",
//     },
//     start + revealDuration * 0.5
//   );

//   // Continue upward and fade
//   tl.to(
//     `[data-card="${card.id}"]`,
//     {
//       opacity: 0,
//       x: finalX + (card.xRatio < 0 ? -150 : 150),
//       y: finalY - window.innerHeight * 0.45,
//       duration: fadeDuration,
//       ease: "none",
//     },
//     start + revealDuration + travelDuration * 0.3
//   );
// });
      
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen w-full overflow-hidden bg-black"
//     >
//       <div className="absolute inset-0 bg-black" />

//       <div className="absolute inset-0 z-10 flex items-center justify-center">
//         <h1
//           ref={titleRef}
//           className="text-center text-[clamp(2.5rem,5vw,6.25rem)] font-semibold leading-[0.92] tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
//         >
//           Design that
//           <br />
//           captivates today
//           <br />
//           &amp; inspires tomorrow
//         </h1>
//       </div>

//       <div className="absolute inset-0 z-0 flex items-center justify-center">
//         <div
//           ref={videoShellRef}
//           className="relative h-screen overflow-hidden"
//           style={{ width: "min(100vw, 177.78vh)" }}
//         >
//           <video
//             src={infoMain}
//             autoPlay
//             muted
//             loop
//             playsInline
//             preload="metadata"
//             className="h-full w-full object-cover"
//           />
//         </div>
//       </div>

//       {cards.map((card) => (
//         <div
//           key={card.id}
//           data-floating-card
//           data-card={card.id}
//         //   className={`absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${card.className}`}
//         className={`absolute left-1/2 top-1/2 z-20 ${card.className}`}
//           style={{ zIndex: card.zIndex }}
//         >
//           <div className="h-full w-full overflow-hidden rounded-none shadow-[0_30px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/5">
//             <img
//               src={card.src}
//               alt={card.alt}
//               draggable={false}
//               className="h-full w-full object-cover"
//             />
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// }

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
 
import infoMain from "../../assets/images/infoMain.mp4";
import { floatingCards as cards } from "../../data/info.js";
 
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
 
export default function Information() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoShellRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
 
  useLayoutEffect(() => {
    if (!sectionRef.current) return;
 
    // gsap.context scopes every tween/ScrollTrigger we create so cleanup is automatic.
    const ctx = gsap.context(() => {}, sectionRef);
 
    const build = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
 
      // ---------- TUNABLES ----------
      const TOTAL = 3;                 // total timeline length (matches video/title)
      const revealDur = 2;            // bottom-center -> emerge at center (fade in)
      const travelDur = 1.6;             // emerge -> peel to side -> exit off top
      const fadeDur = 1.2;              // fade-out length near the top
      const stagger = revealDur * 0.5;  // next card starts at 50% of the reveal
      const curviness = 1;            // 0 = angular, higher = rounder fountain curve
      // ------------------------------
 
      // reset hero elements
      gsap.set([videoShellRef.current, titleRef.current], {
        scale: 1,
        y: 0,
        transformOrigin: "center center",
      });
 
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${vh * TOTAL}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });
 
      // video shrinks + title scales (unchanged)
      tl.to(videoShellRef.current, { scale: 0.62, duration: TOTAL }, 0);
      tl.to(titleRef.current, { scale: 1.9, duration: TOTAL }, 0);
 
      cards.forEach((card: { id: string }, index: number) => {
        const el = `[data-card="${card.id}"]`;
        // odd cards (1,3,5 -> index 0,2,4) go LEFT; even cards go RIGHT
        const side = index % 2 === 0 ? -1 : 1;
        const start = index * stagger;
 
        // Path points are OFFSETS from screen center (card is centered via -translate-1/2).
        // x:0,y:0 == dead center. Negative y == up, positive y == down.
        // const path = [
        // //   { x: 0, y: vh * 0.62 },             // 0: bottom-center, below the screen
        // {
        //     x: side * vw * 0.12,
        //     y: vh * 0.62
        //   },
        // //   { x: 0, y: 0 },                     // 1: emerge at center
        //   { x: side * vw * 0.1, y: -vh * 0.06 }, // 2: lift + start peeling to the side
        //   { x: side * vw * 0.27, y: -vh * 0.24 }, // 3: out to the side, rising
        //   { x: side * vw * 0.3, y: -vh * 0.55 },  // 4: travelling up the side
        //   { x: side * vw * 0.27, y: -vh * 0.95 }, // 5: exit off the top
        // ];

        const path = [
            {
              x: side * vw * 0.18,
              y: vh * 1.05,
            },
          
            {
              x: side * vw * 0.35,
              y: vh * 0.15,
            },
          
            {
              x: side * vw * 0.37,
              y: -vh * 0.05,
            },
          
            {
              x: side * vw * 0.37,
              y: -vh * 0.25,
            },
          
            {
              x: side * vw * 0.37,
              y: -vh * 1.2,
            },
          ];
 
        // start hidden, parked at the first path point
        gsap.set(el, {
          opacity: 1,
          scale: 0.92,
          x: path[0].x,
          y: path[0].y,
          transformOrigin: "center center",
        });
 
        // fade in + scale up while it rises from bottom to center
        tl.to(el, { opacity: 1, scale: 1, duration: revealDur }, start);
 
        // glide along the curved path (reveal rise + peel + up to the top)
        tl.to(
          el,
          {
            motionPath: { path, curviness, autoRotate: false },
            duration: revealDur + travelDur,
            ease: "none",
          },
          start
        );
 
        // fade out as it nears the top, before it leaves the frame
        tl.to(
          el,
          { opacity: 0, duration: fadeDur },
          start + revealDur + travelDur * 0.58
        );
      });
    };
 
    ctx.add(build);
 
    // rebuild on resize so the path matches the new viewport
    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ctx.revert();
        ctx.add(build);
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", onResize);
 
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      ctx.revert();
    };
  }, []);
 
  return (
<section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black"
>
<div className="absolute inset-0 bg-black" />
 
      <div className="absolute inset-0 z-10 flex items-center justify-center">
<h1
          ref={titleRef}
          className="text-center text-[clamp(2.5rem,5vw,5.25rem)] font-semibold leading-[0.92] tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
>
          Design that
<br />
          captivates today
<br />
&amp; inspires <br/>tomorrow
</h1>
</div>
 
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div
                ref={videoShellRef}
                className="relative h-screen overflow-hidden "
                style={{ width: "min(85vw, 151vh)" }}
        >
                <video
                    src={infoMain}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                />
        </div>
    </div>
 
      {cards.map((card) => (
    <div
          key={card.id}
          data-floating-card
          data-card={card.id}
          className={`absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${card.className}`}
          style={{ zIndex: card.zIndex }}
        >

        <div className="h-full w-full overflow-hidden rounded-none shadow-[0_30px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/5">
        <img
              src={card.src}
              alt={card.alt}
              draggable={false}
              className="h-full w-full object-cover"
            />
        </div>
        </div>
      ))}
</section>
  );
}