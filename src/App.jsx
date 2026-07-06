import BackgroundLayers from './components/BackgroundLayers.jsx';
import DashboardSection from './components/DashboardSection.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ReferralSection from './components/ReferralSection.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060607] text-white antialiased">
      <BackgroundLayers />

      <div className="relative z-10 flex min-h-screen flex-col justify-between">
        <Header />
        <Hero />
        <Footer />

        <div aria-hidden="true" className="corner-dash pointer-events-none absolute bottom-[28px] left-[28px] sm:bottom-[42px] sm:left-[56px] lg:bottom-[54px] lg:left-[72px]">
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>

      <DashboardSection />
      <ReferralSection />
    </div>
  );
}
