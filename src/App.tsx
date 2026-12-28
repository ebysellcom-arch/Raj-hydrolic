/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {ContactLocationSection} from './components/ContactLocationSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {IndustriesSection} from './components/IndustriesSection';
import {MobileActionBar} from './components/MobileActionBar';
import {ProcessSection} from './components/ProcessSection';
import {ServicesSection} from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-slate-100">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <IndustriesSection />
        <ContactLocationSection />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
}
