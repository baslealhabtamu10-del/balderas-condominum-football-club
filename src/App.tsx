/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Team from './components/Team';
import About from './components/About';
import Highlights from './components/Highlights';
import Fixtures from './components/Fixtures';
import Recruitment from './components/Recruitment';
import Sponsors from './components/Sponsors';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-balderas-dark selection:bg-balderas-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Highlights />
        <Fixtures />
        <Community />
        <Recruitment />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
