import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { SecurityBand } from './components/SecurityBand';
import { Footer } from './components/Footer';
import { PreviewModal } from './components/PreviewModal';

export default function App() {
  const [modalMode, setModalMode] = useState<'signin' | 'agent' | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[var(--ot-page)] text-[var(--ot-text)]">
        <Navbar onOpenSignIn={() => setModalMode('signin')} />

        <main>
          <HeroSection
            onOpenSignIn={() => setModalMode('signin')}
            onOpenAgentModal={() => setModalMode('agent')}
          />
          <HowItWorks />
          <SecurityBand />
        </main>

        <Footer onOpenSignIn={() => setModalMode('signin')} />

        <PreviewModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </MotionConfig>
  );
}
