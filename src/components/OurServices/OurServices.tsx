import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function ServicesReveal() {
  const services = [
    {
      number: "{01}",
      title: "Branding —",
      desc: "From strategy to execution, we create authentic brand experiences that connect with your audience and foster lasting relationships.",
      list: [
        "Brand Strategy",
        "Brand Identity",
        "Visual Identity",
        "Style Foundation",
        "Art Direction",
        "Brand Guidelines",
      ],
    },
    {
      number: "{02}",
      title: "Digital —",
      desc: "We combine strategic thinking with creative design to deliver digital solutions that enhance user experience and drive engagement.",
      list: [
        "Digital Strategy",
        "UX Design",
        "Concept Design",
        "Website & Mobile Design",
        "User Testing",
        "Motion Design",
      ],
    },
    {
      number: "{03}",
      title: "Development —",
      desc: "Using cutting-edge technology, we build robust and scalable solutions that bring your digital vision to reality.",
      list: [
        "Full Stack Development",
        "Framer Development",
        "Website Development",
        "CMS Integration",
        "SEO Optimization",
        "UI/UX Check",
      ],
    },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        panelRef.current,
        {
          clipPath: "circle(100px at 50% 100%)",
        },
        {
          clipPath: "circle(220vmax at 50% 100%)",
          ease: "none",
          duration: 0.6,
        }
      );

      tl.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
        },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
    <section ref={sectionRef} className="relative h-[100vh] bg-black">
      <div className=" top-0 h-screen overflow-hidden">
        <div
          ref={panelRef}
          className="absolute inset-0 bg-[#f5f5f5]"
          style={{ clipPath: "circle(70px at 50% 85%)" }}
        />

        <div className="relative z-10 flex h-full items-start">
          <div
            ref={headingRef}
            className="mx-auto w-full max-w-[1500px] px-8 pt-44 opacity-0 md:pt-48"
          >
            <h2 className="text-[15vw] font-black leading-[0.9] text-black">
              what we do
            </h2>

            <p className="mt-6 max-w-5xl text-xxl leading-tight text-zinc-500 md:text-5xl">
              Perfectly aligned creative and production expertise to increase digital impact.
            </p>
          </div>

        </div>
      </div>
    </section>

    {/* SERVICES CONTENT */}
    <section className="bg-[#f5f5f5] pb-32">
    <div className="mx-auto max-w-[1500px] px-8">
      {services.map((service) => (
        <div key={service.number} className="border-t border-zinc-300 py-14">
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-4 flex gap-4">
              <span className="text-orange-500 text-xl">{service.number}</span>
              <h3 className="text-3xl font-semibold text-black md:text-5xl">
                {service.title}
              </h3>
            </div>

            <div className="col-span-12 lg:col-span-4">
              <p className="text-lg leading-relaxed text-zinc-500 md:text-xl font-semibold">
                {service.desc}
              </p>
            </div>

            <div className="col-span-12 lg:col-span-4">
              <ul className="space-y-4 text-right text-lg text-zinc-700 md:text-xl">
                {service.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

    </div>
    </section>

    {/* READY TO WORK SECTION */}
    <section className="bg-[#f5f5f5] px-12 md:px-16 pb-32">

      {/* Ready To Create */}
      <div className="pt-5 flex justify-center pb-10">
        <div className="flex items-center gap-12">

          <h3
            className="
              text-[28px]
              leading-none
              font-serif
              text-[#4b4b50]
            "
          >
            Ready to create?
          </h3>

          <div className="h-10 w-px bg-[#cfcfcf]" />

          <div className="group cursor-pointer">
              <h4
                className="
                  text-[22px]
                  leading-none
                  font-semibold
                  text-[#222228]
                "
              >
                view our work
              </h4>

              <div
                className="
                  mt-2
                  h-[3px]
                  w-5
                  bg-[#ff5a00]
                  transition-all
                  duration-500
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  group-hover:w-full
                "
              />
        </div>

          <div className="group cursor-pointer">
            <h4
              className="
                text-[22px]
                leading-none
                font-semibold
                text-[#222228]
              "
            >
              explore plans
            </h4>

            <div
              className="
                mt-2
                h-[3px]
                w-5
                bg-[#ff5a00]
                transition-all
                duration-500
                ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover:w-full
              "
            />
          </div>

        </div>
      </div>



      {/* Section Label */}
      <div className="flex items-center gap-10 mt-10">

        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-full border-[5px] border-[#ff5a00]" />

          <span
            className="
              text-[30px]
              md:text-[34px]
              font-medium
              text-[#707078]
            "
          >
            Why Choose Us
          </span>
        </div>

        <div className="h-14 w-px bg-[#cfcfcf]" />

        <span
          className="
            text-[12px]
            md:text-[12px]
            text-[#444]
          "
        >
          benefits
        </span>

      </div>

      <div className="mt-8 border-t border-[#d8d8d8]" />

        {/* Main Content */}
        <div className="pt-16">

          <h2
            className="
              max-w-[1400px]
              text-[40px]
              md:text-[70px]
              leading-[0.95]
              font-bold
              tracking-[-0.04em]
              text-[#222228]
              opacity-85
            "
          >
            Partnership, Not Just Projects
          </h2>

          <p
            className="
              mt-8
              max-w-[1100px]
              text-[30px]
              md:text-[32px]
              text-[#707078]
            "
          >
            Skip the hiring maze – get an entire creative powerhouse
            at your fingertips
          </p>

        </div>

    </section>
</>
    
  );
}