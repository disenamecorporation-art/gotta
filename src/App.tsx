import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, frame, cancelFrame, motion } from 'framer-motion';
import { InitialLoader } from './components/InitialLoader';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { FloatingGeometry } from './components/FloatingGeometry';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { CompanyPillars3D } from './components/CompanyPillars3D';
import { WhyUs } from './components/WhyUs';
import { LuxuryCta3D } from './components/LuxuryCta3D';
import { Stats } from './components/Stats';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { VideoModal } from './components/VideoModal';
import { LegalModal } from './components/LegalModal';
import { ServicesPageView } from './components/views/ServicesPageView';
import { AboutPageView } from './components/views/AboutPageView';
import { ExperiencePageView } from './components/views/ExperiencePageView';
import { ContactPageView } from './components/views/ContactPageView';
import { SERVICE_DETAILS } from './data/detailedContent';

type PageView = 'inicio' | 'servicios' | 'nosotros' | 'experiencia' | 'contacto';

const SECTION_IDS: PageView[] = ['inicio', 'servicios', 'nosotros', 'experiencia', 'contacto'];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [activeView, setActiveView] = useState<PageView>('inicio');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICE_DETAILS[0].id);
  const [homeScrollSection, setHomeScrollSection] = useState<string>('inicio');
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [videoOpen, setVideoOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacidad' | 'terminos' | null>(null);

  // Initialize Lenis smooth scroll synchronized with Framer Motion's frame loop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    const update = ({ timestamp }: { timestamp: number }) => {
      lenis.raf(timestamp);
    };

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling when any modal overlay is open
  useEffect(() => {
    const anyModalOpen = consultationOpen || videoOpen || legalDoc !== null;
    if (anyModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [consultationOpen, videoOpen, legalDoc]);

  // Track active viewport section on Home view for navbar gold underline highlight
  useEffect(() => {
    if (activeView !== 'inicio') return;

    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.34;
      let current: string = 'inicio';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setHomeScrollSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [activeView]);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      const targetView = href.replace('#', '') as PageView;
      if (SECTION_IDS.includes(targetView)) {
        setActiveView(targetView);
        if (targetView === 'inicio') {
          setHomeScrollSection('inicio');
        }
        scrollToTop();
      }
    },
    [scrollToTop]
  );

  const handleOpenServiceDetail = useCallback(
    (serviceId: string) => {
      setActiveServiceId(serviceId);
      setActiveView('servicios');
      scrollToTop();
    },
    [scrollToTop]
  );

  const scrollToHomeServices = useCallback(() => {
    const target = document.getElementById('servicios');
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -84, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  const openConsultation = useCallback((serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setConsultationOpen(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const navbarActiveSection = activeView === 'inicio' ? homeScrollSection : activeView;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-[#3B3B3F] overflow-x-clip">
        <InitialLoader onComplete={handleLoaderComplete} />
        <ScrollProgress />
        <CustomCursor />
        <FloatingGeometry />

        <Navbar
          activeSection={navbarActiveSection}
          isHomeView={activeView === 'inicio'}
          onNavigate={handleNavigate}
          onSelectServiceId={handleOpenServiceDetail}
          onOpenConsultation={openConsultation}
          ready={heroReady}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeView === 'inicio' && (
              <motion.div
                key="view-inicio"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Hero
                  ready={heroReady}
                  onExploreServices={scrollToHomeServices}
                  onOpenVideo={() => setVideoOpen(true)}
                />

                <Services onSelectService={handleOpenServiceDetail} />

                <CompanyPillars3D
                  onSelectPillar={(serviceTitle) => openConsultation(serviceTitle)}
                />

                <WhyUs onLearnMore={() => handleNavigate('#nosotros')} />

                <LuxuryCta3D
                  onOpenConsultation={() => openConsultation()}
                  onExploreServices={() => handleNavigate('#servicios')}
                />

                <Stats />

                <CtaBanner onOpenConsultation={() => openConsultation()} />
              </motion.div>
            )}

            {activeView === 'servicios' && (
              <motion.div
                key="view-servicios"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ServicesPageView
                  activeServiceId={activeServiceId}
                  onSelectServiceTab={setActiveServiceId}
                  onOpenConsultation={(title) => openConsultation(title)}
                  onBackHome={() => handleNavigate('#inicio')}
                />
              </motion.div>
            )}

            {activeView === 'nosotros' && (
              <motion.div
                key="view-nosotros"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AboutPageView
                  onOpenConsultation={(title) => openConsultation(title)}
                  onBackHome={() => handleNavigate('#inicio')}
                />
              </motion.div>
            )}

            {activeView === 'experiencia' && (
              <motion.div
                key="view-experiencia"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ExperiencePageView
                  onOpenConsultation={(title) => openConsultation(title)}
                  onBackHome={() => handleNavigate('#inicio')}
                />
              </motion.div>
            )}

            {activeView === 'contacto' && (
              <motion.div
                key="view-contacto"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ContactPageView onBackHome={() => handleNavigate('#inicio')} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenLegal={(doc) => setLegalDoc(doc)} />

        <ConsultationModal
          open={consultationOpen}
          initialService={selectedService}
          onClose={() => setConsultationOpen(false)}
        />

        <VideoModal
          open={videoOpen}
          onClose={() => setVideoOpen(false)}
          onRequestConsultation={() => openConsultation()}
        />

        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
