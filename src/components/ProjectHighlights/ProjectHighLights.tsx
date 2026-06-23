import { useLayoutEffect, useRef} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import {useState} from 'react'

import projectCard1 from "../../assets/images/proj1 (1).png";
import projectCard2 from "../../assets/images/proj1 (2).png";
import projectVideo from "../../assets/images/projVideo.mp4";

// import SmoothCursor from "../../animations/SmoothCursor";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    type: "image",
    media: projectCard1,
    title: "Boreal VR Headset",
    subtitle: "VR Headset Product Design",
    subtitle2:"Nordivision"
  },
  {
    type: "video",
    media: projectVideo,
    title: "Velocity Motors",
    subtitle: "Automative Website Revamp",
    subtitle2:"Velocity Motors Group"
  },
  {
    type: "image",
    media: projectCard2,
    title: "Stride Apex",
    subtitle: "Digital Product Design",
    subtitle2:"Stride Athelics"
  },
];

interface ProjectHighlightsProps {
  setVisitMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ProjectHighLights({
  setVisitMode,
}: ProjectHighlightsProps) {

  // const [showCursor, setShowCursor] = useState(false);
  // console.log(setVisitMode);

  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels =
        gsap.utils.toArray<HTMLElement>(".project-panel");

      // Keep first visible
      // Move others below screen
      panels.forEach((panel, index) => {
        if (index !== 0) {
          gsap.set(panel, {
            yPercent: 100,
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${window.innerHeight * (panels.length - 1)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      panels.forEach((panel, index) => {
        if (index === 0) return;

        tl.to(
          panel,
          {
            yPercent: 0,
            ease: "none",
            duration: 1,
          },
          index - 1
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
    {/* <SmoothCursor /> */}
    {/* {showCursor && <SmoothCursor visitMode />} */}
    <section
      ref={sectionRef}
      className="relative h-screen w-screen overflow-hidden bg-black"
      onMouseEnter={() => setVisitMode(true)}
      onMouseLeave={() => setVisitMode(false)}
    >
      {projects.map((project, index) => (
        <div
          key={index}
          className="project-panel absolute inset-0 h-screen w-screen overflow-hidden"
          style={{
            zIndex: index + 1,
          }}
        >
          {project.type === "image" ? (
            <img
              src={project.media}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <video
              src={project.media}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
            <div className="absolute left-8 md:left-20 top-[150px] z-10 w-[90%] text-white">

            {/* Title + Line + Client */}
            <div className="flex items-center gap-6">
                <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl whitespace-nowrap">
                {project.title}
                </h2>

                <div className="flex-1 h-px bg-white/30" />

                <span className="text-lg md:text-2xl font-medium whitespace-nowrap">
                {project.subtitle2}
                </span>
            </div>

            {/* Subtitle */}
            <p className="mt-6 text-xl md:text-3xl text-white/80">
                {project.subtitle}
            </p>

            </div>


        </div>
      ))}
    </section>
   </>
  );
  console.log("setVisitMode =", setVisitMode);
}

// export default ProjectHighLights;