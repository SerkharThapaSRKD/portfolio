import { Suspense } from 'react';
import ParticleField from '../components/three/ParticleField';
import Navbar from '../components/portfolio/Navbar';
import HeroSection from '../components/portfolio/HeroSection';
import AboutSection from '../components/portfolio/AboutSection';
import SkillsSection from '../components/portfolio/SkillsSection';
import Footer from '../components/portfolio/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* 3D Background */}
      <Suspense fallback={null}>
        <ParticleField />
      </Suspense>

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
