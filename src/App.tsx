import './App.css';
import HeroSection from "./components/HeroSection/HeroSection";
import Information from "./components/Information/Information";
import ProjectHighLights from "./components/ProjectHighlights/ProjectHighLights";
import { useState } from "react";
import PageReveal from "./animations/loadingEffect";

function App() {
  const [showReveal, setShowReveal] = useState(true);

  return (
    <>
     {showReveal && (
        <PageReveal
          onComplete={() => setShowReveal(false)}
        />
      )}

      <HeroSection/>
      <Information/>
      <ProjectHighLights/>
    </>
  )
}

export default App;
