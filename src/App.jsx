import { useEffect } from 'react';
import './App.css'
import HeroSlider from './components/HeroSlider'
import HeaderSection from './components/HeaderSection'
import AbliviousSlider from './components/AbliviousSlider'
import EssentialAirSection from './components/EssentialAirSection';
import AirBreatherVideo from './components/AirBreatherVideo';
import SayHelloToMilaSection from './components/SayHelloToMilaSection';
import CleanHomeSection from './components/CleanHomeSection';
import MilaFeatureGrid from './components/MilaFeatureGrid';
import WhiteBlueFormFlow from './components/WhiteBlueFormFlow';

function App() {
  useEffect(() => {
    const revealScrollFades = () => {
      document.querySelectorAll(".scroll-fade").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("is-visible");    // Add "is-visible" class to trigger animation
        }
      });
    };

    revealScrollFades();
    window.addEventListener("scroll", revealScrollFades);
    window.addEventListener("load", revealScrollFades);

    return () => {
      window.removeEventListener("scroll", revealScrollFades);
      window.removeEventListener("load", revealScrollFades);
    };
  }, []);

  return (
    <>
      <HeaderSection/>
      <HeroSlider/>
      <AbliviousSlider />
      <EssentialAirSection/>
      <AirBreatherVideo/>
      <SayHelloToMilaSection/>
      <CleanHomeSection/>
      <MilaFeatureGrid/>
      <WhiteBlueFormFlow/>
    </>
  )
}

export default App
