import './App.css';
import HeroSection from "./components/HeroSection/HeroSection";
import Information from "./components/Information/Information";
import ProjectHighLights from "./components/ProjectHighlights/ProjectHighLights";
import { useState } from "react";
import PageReveal from "./animations/loadingEffect";
import SmoothCursor from "./animations/SmoothCursor";
import Achievements from "./components/Achivements/Achievements";

import ServicesReveal from "./components/OurServices/OurServices";

import BenefitsSection from "./components/OurServices/PremiumPlans";

function App() {
  const [showReveal, setShowReveal] = useState(true);
  const [visitMode, setVisitMode] = useState(false);

  return (
    <>
    <SmoothCursor visitMode={visitMode} />
     {showReveal && (
        <PageReveal
          onComplete={() => setShowReveal(false)}
        />
      )}

      <HeroSection/>
      <Information/>
      <ProjectHighLights setVisitMode={setVisitMode} />
      <Achievements/>
      <ServicesReveal/>
      <BenefitsSection/>
    </>
  )
}

export default App;
