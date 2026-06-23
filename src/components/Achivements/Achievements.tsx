// import React from "react";
import "./Achievements.css";

import Counter from "../../animations/NumberScroll";
import AchieveImg from "../../assets/images/AchieveCardImg.png";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import LogoLoop from "../../animations/LogoLoop";

import slide1 from "../../assets/images/slide1.svg";
import slide2 from "../../assets/images/slide2.svg";
import slide3 from "../../assets/images/slide3.svg";
import slide4 from "../../assets/images/slide4.svg";
import slide5 from "../../assets/images/slide5.svg";
import slide6 from "../../assets/images/slide6.svg";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    {
        
      label: <>PROJECTS <br /> COMPLETED</>,
      start: 20,
      value: 90,
      suffix: "",
    },
    {
      label: <>CLIENTS SERVED <br /> WORLDWIDE</>,
      start: 20,
      value: 43,
      suffix: "+",
    },
    {
      label: <>DESIGN AWARDS <br /> & RECOGNITIONS</>,
      start: 51,
      value: 12,
      suffix: "+",
    },
    {
      label: <>CAMPAIGNS <br /> LAUNCHED</>,
      start: 99,
      value: 16,
      suffix: "+",
    },
    {
      label: <>COLOURS NOT <br /> USED IN 2025</>,
      start: 9,
      value: 3,
      suffix: "",
    },
  ];

  const logos = [
    {
      node: <img src={slide1} alt="slide1" className="h-6 opacity-60 pe-6" />,
    },
    {
      node: <img src={slide2} alt="slide2" className="h-6 opacity-60 pe-6" />,
    },
    {
      node: <img src={slide3} alt="slide3" className="h-6 opacity-60 pe-6" />,
    },
    {
      node: <img src={slide4} alt="slide4" className="h-6 opacity-60 pe-6" />,
    },
    {
      node: <img src={slide5} alt="slide5" className="h-6 opacity-60 pe-6" />,
    },
    {
      node: <img src={slide6} alt="slide6" className="h-6 opacity-60 pe-6" />,
    },
  ];

export default function AchievementSection() {

    const sectionRef = useRef<HTMLDivElement>(null);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        setStartAnimation(true);
      },
    });

    return () => trigger.kill();
  }, []);
    
  return (
    <section className="bg-black min-h-screen text-white px-6 md:px-12 lg:px-16 py-24">
      <div className="max-w-[1800px] mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-6 mb-12">
          <div className="w-4 h-4 rounded-full border-[4px] border-orange-500" />

          <h2 className="text-1xl md:text-3xl font-semibold">
            Our Achievements
          </h2>

          <div className="h-12 w-px bg-white/30" />

          <p className="text-gray-400 text-l">
            metrics & milestones
          </p>
        </div>

        <div className="w-full h-px bg-white/20 mb-20" />

        {/* Hero Text */}
        <div className="max-w-6xl mb-32">
          <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[0.95] tracking-tight">
            Behind every statistic pulses a
            <br />
             human story
          </h1>

          <p className="mt-8 text-2xl text-white/70">
            Transforming industries, pixel by perfect pixel
          </p>
        </div>

        {/* Featured Project */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">

          {/* Image */}
          <div className="xl:col-span-6 relative">

            <video
              src="https://www.youtube.com"
              poster={AchieveImg}
              className="w-full h-[500px] object-cover"
            />

            {/* Watch Reel */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

              <button
                className="
                px-10 py-6
                rounded-full
                bg-white/30
                backdrop-blur-xl
                text-white
                text-4xl
                font-semibold
                hover:text-destructive
                transition
              "
              >
                watch reel
              </button>

            </div>
          </div>

          {/* Content */}
          <div className="xl:col-span-4">

            <div className="flex items-center gap-3 text-white/80 mb-6">
              <div className="w-3 h-3 rounded-full border-[4px] border-destructive" />

              <span className="uppercase text-l">
                Best Integrated Campaign 2024
              </span>
            </div>

            <h3 className="text-4xl font-medium mb-6">
              Boreal VR Campaign
            </h3>

            <p className="text-white/70 text-l leading-relaxed max-w-xl">
              Arpeggio is thrilled to announce our triumph at
              the Canned Lynx, winning the award for our
              dynamic campaign with the renowned VR brand,
              Boreal.
            </p>

            <button className="mt-12 text-xl font-semibold group">
              view project
              <div className="h-1 w-5 bg-destructive mt-2 group-hover:w-30  duration-300" />
            </button>

          </div>

          {/* Metrics */}
          <div className="xl:col-span-2 border-l border-white/20 pl-10">

            <div className="mb-16">
              <h4 className="text-white/70 uppercase text-l">
                Customer Engagement
              </h4>

              <div className="text-5xl font-bold mt-2 text-white/70">
                35%
              </div>
            </div>

            <div>
              <h4 className="text-white/70 uppercase text-l">
                Revenue Growth
              </h4>

              <div className="text-5xl font-bold mt-2 text-white/70">
                24%
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Performance Snapshot */}
      <div ref={sectionRef} className="stats-section mb-32 mt-32">
        <p className="text-center uppercase text-lg text-white/70 tracking-wide mb-16">
            Performance Snapshot
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 items-stretch">
            {stats.map((item, index) => (
            <div
                key={index}
                className={`
                min-h-[200px]
                px-8 py-4
                flex flex-col justify-between items-center
                ${
                    index !== stats.length - 1
                    ? "xl:border-r border-white/20"
                    : ""
                }
                `}
            >
                <h4
                className="
                    min-h-[20px]
                    text-l
                    uppercase
                    leading-tight
                    text-white/70
                    max-w-[180px]
                    text-center
                "
                >
                {item.label}
                </h4>

                <div className="mt-auto">
                <Counter
                    end={item.value}
                    suffix={item.suffix}
                    startAnimation={startAnimation}
                />
                </div>
            </div>
            ))}
        </div>
        </div>

        {/* Technology Partners */}
        <div className="relative flex items-center overflow-hidden py-20">

            {/* Pacman */}
            <div className="absolute left-0 z-20">
                <div className="pacman">
                    <div className="pacman-top" />
                    <div className="pacman-bottom" />
                </div>
            </div>

        <div className=" pl-[10px] w-full bg-danger">
            <LogoLoop
                logos={logos}
                speed={120}
                direction="left"
                pauseOnHover={false}
                hoverSpeed={undefined}
                fadeOut={false}
                />
            </div>

            </div>

    </section>
  );
}