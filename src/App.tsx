/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppearPeplinkSection } from './components/AppearPeplinkSection';
import { BeagleFetchSection } from './components/BeagleFetchSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HardwareSection } from './components/HardwareSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProofSection } from './components/ProofSection';
import { SolutionsSection } from './components/SolutionsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <HeroSection />
        <SolutionsSection />
        <AppearPeplinkSection />
        <BeagleFetchSection />
        <ProofSection />
        <HardwareSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
