import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { services } from '../mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ServicesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Infinite scroll - go to next card
  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
  };

  // Infinite scroll - go to previous card
  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + services.length) % services.length);
  };

  // Manual navigation - pauses auto-play
  const handleManualNext = () => {
    setIsPaused(true);
    nextSlide();
  };

  const handleManualPrev = () => {
    setIsPaused(true);
    prevSlide();
  };

  const handleDotClick = (index) => {
    setIsPaused(true);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Resume auto-play after manual interaction
  useEffect(() => {
    if (isPaused) {
      const resumeTimer = setTimeout(() => {
        setIsPaused(false);
      }, 10000); // Resume after 10 seconds
      return () => clearTimeout(resumeTimer);
    }
  }, [isPaused]);

  // Auto-play carousel
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        nextSlide();
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  // Get the indices for the three visible cards
  const getVisibleCards = () => {
    const prevIndex = (currentIndex - 1 + services.length) % services.length;
    const nextIndex = (currentIndex + 1) % services.length;
    return [prevIndex, currentIndex, nextIndex];
  };

  const [prevIdx, centerIdx, nextIdx] = getVisibleCards();

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#008080] mb-3 sm:mb-4 px-4">
            Our Dental Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive dental care tailored to your needs, delivered with expertise and compassion.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-[480px] sm:h-[500px] md:h-[530px] lg:h-[550px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              {/* Left Card (Behind) - Hidden on mobile */}
              <motion.div
                key={`left-${prevIdx}`}
                custom={direction}
                initial={{ x: direction > 0 ? 1200 : -400, opacity: 0, scale: 0.88 }}
                animate={{ x: -50, opacity: 0.6, scale: 0.88 }}
                exit={{ x: direction > 0 ? -400 : 1200, opacity: 0, scale: 0.88 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.32, 0.72, 0, 1],
                  layout: { duration: 1.2 }
                }}
                className="absolute left-0 w-[200px] sm:w-[240px] md:w-[260px] lg:w-[280px] z-10 will-change-transform hidden sm:block"
              >
                <ServiceCard service={services[prevIdx]} index={prevIdx} />
              </motion.div>

              {/* Center Card (Focused) */}
              <motion.div
                key={`center-${centerIdx}`}
                custom={direction}
                initial={{ x: direction > 0 ? 1000 : -1000, opacity: 0, scale: 0.92 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: direction > 0 ? -1000 : 1000, opacity: 0, scale: 0.92 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.32, 0.72, 0, 1],
                  layout: { duration: 1.2 }
                }}
                className="relative w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] z-20 will-change-transform"
              >
                <ServiceCard service={services[centerIdx]} index={centerIdx} />
              </motion.div>

              {/* Right Card (Behind) - Hidden on mobile */}
              <motion.div
                key={`right-${nextIdx}`}
                custom={direction}
                initial={{ x: direction > 0 ? 400 : -1200, opacity: 0, scale: 0.88 }}
                animate={{ x: 50, opacity: 0.6, scale: 0.88 }}
                exit={{ x: direction > 0 ? -1200 : 400, opacity: 0, scale: 0.88 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.32, 0.72, 0, 1],
                  layout: { duration: 1.2 }
                }}
                className="absolute right-0 w-[200px] sm:w-[240px] md:w-[260px] lg:w-[280px] z-10 will-change-transform hidden sm:block"
              >
                <ServiceCard service={services[nextIdx]} index={nextIdx} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handleManualPrev}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110"
            aria-label="Previous service"
          >
            <ChevronLeft className="text-[#008080]" size={20} />
          </button>

          <button
            onClick={handleManualNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110"
            aria-label="Next service"
          >
            <ChevronRight className="text-[#008080]" size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`h-1.5 sm:h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#008080] w-6 sm:w-8'
                    : 'bg-gray-300 hover:bg-gray-400 w-1.5 sm:w-2'
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

