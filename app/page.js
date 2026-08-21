'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import StatsStrip from '@/components/StatsStrip';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import BookingWidget from '@/components/BookingWidget';
import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Navbar onGetStarted={() => setBookingOpen(true)} />
      <main>
        <Hero onBookNow={() => setBookingOpen(true)} />
        <StatsStrip />
        <Services />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BookingWidget bookingOpen={bookingOpen} setBookingOpen={setBookingOpen} />
      <WhatsAppWidget />
      <ChatWidget />
    </>
  );
}
