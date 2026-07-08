import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import premium1 from "../../assets/images/premium1.png";
import premium2 from "../../assets/images/premium2.png";
import premium3 from "../../assets/images/premium3.png";
import premium4 from "../../assets/images/premium4.png";
import premium5 from "../../assets/images/premium5.png";
import premium6 from "../../assets/images/premium6.png";

gsap.registerPlugin(ScrollTrigger);

export default function BenefitsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".benefit-label", {
        opacity: 0,
        y: 10,
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.06,
      })
        .from(
          ".benefit-char",
          {
            opacity: 0,
            y: 16,
            duration: 0.45,
            ease: "power3.out",
            stagger: 0.025,
          },
          "-=0.12"
        )
        .from(
          ".benefit-word",
          {
            opacity: 0,
            y: 10,
            duration: 0.4,
            ease: "power3.out",
            stagger: 0.02,
          },
          "-=0.08"
        )
        .from(
          ".benefit-card",
          {
            opacity: 0,
            y: 50,
            scale: 0.98,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.07,
          },
          "-=0.02"
        )
        .from(
          ".benefit-image",
          {
            opacity: 0,
            scale: 1.04,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.04,
          },
          "<0.04"
        );

      gsap.to(".benefit-dot", {
        y: -8,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f5f5f5] px-4 py-5 md:px-8 md:py-6"
    >
      <div className="mx-auto max-w-[1800px]">
        {/* Main bento */}
        <div className="mt-8 grid gap-4 xl:grid-cols-12">
          {/* Premium Plans */}
          <article className="benefit-card relative overflow-hidden bg-[#eef1f1] xl:col-span-4 xl:row-span-2 h-[420px] xl:h-[600px]">
            <img
              src={premium1}
              alt="Premium Plans"
              className="benefit-image absolute inset-0 h-full w-full object-cover object-right-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-white/0 to-transparent" />
            <div className="relative z-10 p-6 md:p-7">
              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full border-[5px] border-orange-500" />
                <span className="text-[14px] font-semibold tracking-[-0.03em] text-[#30333b] md:text-[15px]">
                  Premium Plans
                </span>
              </div>

              <h3 className="mt-4 max-w-[360px] text-[clamp(28px,3vw,52px)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#30333b]">
                Premium Plans
              </h3>

              <p className="mt-3 max-w-[300px] text-[clamp(14px,1.2vw,18px)] leading-[1.2] text-[#5f646c]">
                Monthly comprehensive package for unlimited creative opportunities
              </p>
            </div>
          </article>

          {/* Middle stack */}
          <div className="flex flex-col gap-4 xl:col-span-4">
            {/* Vision & Creativity */}
            <article className="benefit-card relative overflow-hidden  bg-white h-[190px] xl:h-[230px]">
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-5 text-center">
                <div className="inline-flex rounded-full border border-zinc-200 bg-white px-5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#30333b] md:text-[12px]">
                  YOUR VISION — OUR CREATIVITY
                </div>

                <div className="mt-6 flex items-center gap-4 text-orange-500">
                  <span className="text-[40px] leading-none">♡</span>
                  <span className="text-[28px] leading-none text-[#30333b]">+</span>
                  <span className="text-[38px] leading-none">▣</span>
                </div>

                <p className="mt-4 max-w-[260px] text-[clamp(18px,2vw,28px)] leading-[1.05] font-medium text-[#30333b]">
                  Great ideas born on your terms
                </p>
              </div>

              <div className="benefit-dot absolute right-6 top-6 h-6 w-6 rounded-full bg-orange-500" />
            </article>

            {/* Design Dashboard */}
            <article className="benefit-card relative overflow-hidden  bg-[#ff5a00] h-[220px] xl:h-[270px]">
              <div className="relative z-10 px-6 pt-6 text-center text-white">
                <h3 className="text-[clamp(24px,2.4vw,40px)] leading-none font-semibold">
                  Design Dashboard
                </h3>

                <p className="mx-auto mt-2 max-w-[260px] text-[14px] leading-tight md:text-[16px]">
                  Monitor progress and manage requests effortlessly
                </p>
              </div>

              <img
                src={premium2}
                alt="Design Dashboard"
                className="benefit-image absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 object-contain"
              />
            </article>
          </div>

          {/* Affordable Pricing */}
          <article className="benefit-card relative overflow-hidden bg-[#f3f3f3] xl:col-span-4 xl:row-span-2 h-[420px] xl:h-[600px]">
            <img
              src={premium3}
              alt="Affordable Pricing"
              className="benefit-image absolute inset-0 h-full w-full object-cover object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-white/0 to-white/30" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
              <div className="flex items-center justify-end">
                <div className="h-4 w-4 rounded-full border-[5px] border-orange-500" />
              </div>

              <div className="max-w-[300px]">
                <h3 className="text-[clamp(28px,3vw,52px)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#30333b]">
                  Affordable Pricing
                </h3>

                <p className="mt-3 text-[clamp(14px,1.2vw,18px)] leading-[1.2] text-[#5f646c]">
                  Enjoy clear and predictable costs with consistent monthly rates
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Lower benefit row */}
        <div className="mt-4 grid gap-4 xl:grid-cols-3">
          {/* Progress Tracking */}
          <article className="benefit-card relative overflow-hidden  bg-white h-[260px] md:h-[280px]">
            <img
              src={premium6}
              alt="Progress Tracking"
              className="benefit-image absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />

            <div className="relative z-10 flex h-full flex-col justify-end p-5">
              <div className="mb-3 max-w-[240px] rounded-[16px] border border-orange-200 bg-white/80 p-3 shadow-[0_10px_24px_rgba(255,77,0,0.08)] backdrop-blur-md">
                <div className="mb-2 flex gap-2">
                  <div className="h-7 w-7 rounded-lg bg-zinc-800" />
                  <div className="h-7 w-7 rounded-lg bg-zinc-800" />
                </div>
                <p className="text-[15px] font-semibold text-[#30333b]">
                  Review &amp; Delivery
                </p>
                <p className="mt-1 text-[12px] text-[#5f646c]">
                  Perfecting every detail before launch
                </p>
              </div>

              <h3 className="text-[clamp(20px,2.2vw,30px)] leading-[0.98] font-semibold tracking-[-0.04em] text-[#30333b]">
                Real-time progress tracking
              </h3>
            </div>
          </article>

          {/* Satisfaction Rate */}
          <article className="benefit-card relative overflow-hidden bg-white h-[260px] md:h-[280px]">
            <img
              src={premium4}
              alt="Satisfaction Rate"
              className="benefit-image absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-white/15" />

            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              <div>
                <h3 className="text-[clamp(18px,2vw,26px)] font-semibold text-[#30333b]">
                  Satisfaction Rate
                </h3>

                <div className="mt-2 text-[clamp(34px,4vw,56px)] leading-none font-semibold text-orange-500">
                  98%
                </div>

                <p className="mt-1 text-[clamp(12px,1vw,15px)] text-[#30333b]">
                  From project feedback
                </p>
              </div>
            </div>
          </article>

          {/* Dedicated Assistance */}
          <article className="benefit-card relative overflow-hidden bg-[#cfd8dc] h-[260px] md:h-[280px]">
            <img
              src={premium5}
              alt="Dedicated Assistance"
              className="benefit-image absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/15" />

            <div className="relative z-10 flex h-full flex-col justify-between p-5 text-white">
              <div className="flex items-center gap-2 text-orange-500">
                <span className="text-[14px]">★★★★★</span>
              </div>

              <div>
                <h3 className="text-[clamp(20px,2.2vw,30px)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  Dedicated Assistance
                </h3>

                <div className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-[#30333b]">
                  99.9% Uptime Guarantee
                </div>

                <p className="mt-3 max-w-[240px] text-[clamp(12px,1vw,15px)] leading-[1.2]">
                    Round-the-clock expert support for uninterrupted service and reliability.
                </p>

              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}