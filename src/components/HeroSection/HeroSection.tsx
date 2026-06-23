import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImg from "../../assets/images/hero.png";
import styles from "./HeroSection.module.css";
import LightRays from "../../animations/glowingEffect";
import SplitText from "../../animations/SplitText";
import GradualBlur from '../../animations/gradualBlur';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const brandRef = useRef(null);    // the ONE real "Arpeggio" <h1> — lives in the navbar
  const heroSpotRef = useRef(null); // invisible placeholder (div, not h1) marking the big hero position/size

  useEffect(() => {
    const section = sectionRef.current;
    const brand = brandRef.current;
    // console.log(brand,"Brand .....");
    
    const heroSpot = heroSpotRef.current;
    if (!section || !brand || !heroSpot) return;

    let scrollTrigger;
    let entrance;

    const measure = () => {
      // clear any transform first so we measure the TRUE navbar resting box
      gsap.set(brand, { clearProps: 'all' });

      const navBox = brand.getBoundingClientRect();
      // console.log(navBox,"NavBox");
      
      const heroBox = heroSpot.getBoundingClientRect();
      // console.log(heroBox,"heroBox")
      const bigScale = heroBox.height / navBox.height;
      const dx = (heroBox.left + heroBox.width / 2) - (navBox.left + navBox.width / 2);
      const dy = (heroBox.top + heroBox.height / 2) - (navBox.top + navBox.height / 2);

      return { bigScale, dx, dy };
    };

    const setupScrollMorph = (dx, dy, bigScale) => {
      if (scrollTrigger) scrollTrigger.kill();
      scrollTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top', // shorten e.g. "+=600" for a snappier morph
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress; // 0 at top of hero -> 1 once scrolled fully past
          gsap.set(brand, {
            x: dx * (1 - p),
            y: dy * (1 - p),
            scale: bigScale + (1 - bigScale) * p,
          });
        },
      });
    };

    const init = () => {
      const { bigScale, dx, dy } = measure();

      // start: same h1, but transformed to visually sit over the hero
      // placeholder, scaled to 0 (invisible) for the entrance pop
      gsap.set(brand, {
        x: dx,
        y: dy,
        scale: 0,
        opacity: 0,
        transformOrigin: 'center center',
      });

      entrance = gsap.to(brand, {
        scale: bigScale,
        opacity: 1,
        duration: 1.6,
        delay: 0.2,
        ease: 'elastic.out(1, 0.6)',
        onComplete: () => setupScrollMorph(dx, dy, bigScale),
      });
    };

    init();

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (scrollTrigger) scrollTrigger.kill();
        if (entrance) entrance.kill();
        init();
      }, 200);
    };
    window.addEventListener('resize', onResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      if (entrance) entrance.kill();
      if (scrollTrigger) scrollTrigger.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat select-none [-webkit-user-drag:none] brightness-125 "
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundPosition: "center 40%",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-cyan-500/10" />

      {/* Plus Signs Grid */}
      <div className={styles.plusGrid}>
        {[...Array(4)].map((_, col) => (
          <div key={col} className={styles.plusColumn}>
            {[...Array(4)].map((_, row) => (
              <span key={row} className={styles.plus}>+</span>
            ))}
          </div>
        ))}
      </div>

      {/* Light Rays */}
      <div className="absolute inset-0 z-10">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={5}
          lightSpread={0.7}
          rayLength={0.8}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          className="custom-rays"
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 z-30 grid w-full grid-cols-3 items-center px-4 py-4 md:px-8 md:py-6">
      <div className="justify-self-start flex gap-3 text-xs font-medium uppercase tracking-wider text-destructive sm:gap-5 sm:text-sm md:gap-8 md:text-base lg:text-lg">
        <span className="pointer-events-auto cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full pb-1">WA</span>
        <span className="pointer-events-auto cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full pb-1">X</span>
        <span className="pointer-events-auto cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full pb-1">IG</span>
        <span className="pointer-events-auto cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full pb-1">LI</span>
        <span className="pointer-events-auto cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full pb-1">EMAIL</span>
  </div>

  <h1
    ref={brandRef}
    style={{ willChange: 'transform, opacity' }}
    className="justify-self-center select-none whitespace-nowrap font-['Poppins'] text-xl font-black tracking-tight text-destructive md:text-2xl"
  >
    Arpeggio
  </h1>

  <button className="justify-self-end flex flex-col gap-2">
    <span className="h-[3px] w-10 bg-destructive md:w-16"></span>
    <span className="h-[3px] w-10 bg-destructive md:w-16"></span>
  </button>
</div>

      {/* Main Content */}
      <div className="relative z-20 flex min-h-screen flex-col justify-between px-6 pt-18 pb-10 lg:px-20 lg:pt-30">
        {/* Top Content */}
        <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:justify-between">
          {/* Left Content */}
          <div className="max-w-[800px] text-center lg:text-left">

            <SplitText
                text={`One subscription,\n unlimited design iterations\n`}
                className="whitespace-pre-line font-['Poppins'] text-[2.2rem] font-medium leading-[1.05] text-white sm:text-[2.6rem] md:text-[2.8rem] lg:text-[3rem] xl:text-[3.3rem] pb-2"
                delay={110}
                duration={2.5}
                ease="bounce.out"
                tag="h2"
                splitType="lines"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0}
                rootMargin="-100px"
                textAlign="left"
              />

            <div className="mt-8 flex items-start justify-center gap-4 lg:justify-start">
              <div className="h-7 w-7 rounded-full border-[6px] border-orange-500" />

              <SplitText
                  text={`Freedom beyond the traditional,\n project scope`}
                  className="whitespace-pre-line max-w-[350px] text-[0.8rem] leading-tight text-white md:text-[0.8rem] xl:text-[1.3rem]"
                  delay={110}
                  duration={4.5}
                  ease="bounce.out"
                  tag="p"
                  splitType="lines"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.3}
                  rootMargin="-100px"
                  textAlign="left"
                />
            </div>
          </div>

          {/* Right Content */}
          <div className="text-center lg:mt-10 lg:text-right">
            <SplitText
                text={`The Creative,\n Agency—`}
                className="whitespace-pre-line font-['Cormorant_Garamond'] text-[3rem] leading-[0.9] text-white sm:text-[4rem] md:text-[4.5rem] lg:text-[3rem] xl:text-[4rem] pb-3"
                delay={20}
                duration={3.5}
                tag="h2"
                ease="power3.out"
                splitType="lines"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0}
                rootMargin="-100px"
                textAlign="center"
              />
          </div>
        </div>

        {/* Bottom Section Mobile */}
        <div className="flex items-end justify-center">
            <div
              ref={heroSpotRef}
              aria-hidden="true"
              className="relative inline-block select-none opacity-0 pointer-events-none"
            >
              <span className="font-['Poppins'] text-[4rem] font-black leading-none tracking-tight sm:text-[6rem] md:text-[10rem] lg:text-[15rem] xl:text-[20rem] 2xl:text-[21rem]">
                Arpeggio
              </span>
              
              <span className="absolute top-[8%] right-[-90px] flex h-[140px] w-[140px] items-center justify-center rounded-full border-4 border-desturctive-500 text-[3rem] font-bold text-destructive-500">
                R
              </span>

            </div>
          </div>  
          <GradualBlur
            target="page"
            position="top"
            height="8rem"
            strength={2.5}
            divCount={9}
            curve="linear"
            exponential
            opacity={0.5}
          />

      </div>
      
    </section>
  );
}