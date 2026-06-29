/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import WorkProcess from './components/WorkProcess';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <div className="relative min-h-screen bg-white">
      {/* Navigation Header */}
      <Header />

      {/* Hero Header Presentation */}
      <Hero />

      {/* Main Core Website Flow */}
      <main>
        {/* Why Choose Us Standard Section */}
        <WhyChooseUs />

        {/* Our Rounded Service Cards Grid */}
        <Services onSelectService={setSelectedService} />

        {/* Dynamic Project Timelines / Work Process */}
        <WorkProcess />

        {/* Responsive Booking form with logs */}
        <BookingForm
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      </main>

      {/* Footers and Support Contacts */}
      <Contact />
    </div>
  );
}
