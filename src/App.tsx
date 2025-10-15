import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Hero } from './components/Hero';
import { CriticalSituations } from './components/CriticalSituations';
import { MentorshipProgram } from './components/MentorshipProgram';
import { AboutDr } from './components/AboutDr';
import { Transformation } from './components/Transformation';
import { Testimonials } from './components/Testimonials';
import { IdealProfile } from './components/IdealProfile';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LeadCaptureModal } from './components/LeadCaptureModal';
import { LeadCaptureProvider } from './hooks/useLeadCapture';
import { useEngagementTracking } from './hooks/useEngagementTracking';
import { trackPageVisit } from './lib/supabase';
import { generateSessionId } from './lib/utils';
import { trackViewContent, trackScrollDepth, trackTimeOnPage } from './lib/facebook-pixel';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfUse } from './components/TermsOfUse';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function HomePage() {
  useEngagementTracking();

  const [scrollTracked, setScrollTracked] = useState({
    '25': false,
    '50': false,
    '75': false,
    '100': false,
  });

  useEffect(() => {
    const sessionId = generateSessionId();
    trackPageVisit(sessionId);
    trackViewContent('Mentoria Emergências Pediátricas');

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = Math.round((scrollTop / (documentHeight - windowHeight)) * 100);

      if (scrollPercent >= 25 && !scrollTracked['25']) {
        trackScrollDepth(25);
        setScrollTracked(prev => ({ ...prev, '25': true }));
      }
      if (scrollPercent >= 50 && !scrollTracked['50']) {
        trackScrollDepth(50);
        setScrollTracked(prev => ({ ...prev, '50': true }));
      }
      if (scrollPercent >= 75 && !scrollTracked['75']) {
        trackScrollDepth(75);
        setScrollTracked(prev => ({ ...prev, '75': true }));
      }
      if (scrollPercent >= 95 && !scrollTracked['100']) {
        trackScrollDepth(100);
        setScrollTracked(prev => ({ ...prev, '100': true }));
      }
    };

    window.addEventListener('scroll', handleScroll);

    const timeIntervals = [30, 60, 120, 300];
    const timers = timeIntervals.map(seconds =>
      setTimeout(() => trackTimeOnPage(seconds), seconds * 1000)
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [scrollTracked]);

  return (
    <>
      <Hero />
      <CriticalSituations />
      <MentorshipProgram />
      <AboutDr />
      <Transformation />
      <Testimonials />
      <IdealProfile />
      <FAQ />

      <LeadCaptureModal />
    </>
  );
}

function App() {
  return (
    <LeadCaptureProvider>
      <ScrollToTop />
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos-de-uso" element={<TermsOfUse />} />
        </Routes>

        <Footer />

        <WhatsAppButton
          location="floating-button"
          message="Olá Dr. Leonardo, vim através do site e gostaria de saber mais sobre a mentoria"
          variant="floating"
        />
      </div>
    </LeadCaptureProvider>
  );
}

export default App;
