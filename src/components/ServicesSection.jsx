import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { services } from '../mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ServicesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % services.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  }, []);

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

  useEffect(() => {
    if (isPaused) {
      const timer = setTimeout(() => setIsPaused(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [isPaused]);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, nextSlide]);

  const prevIndex = (currentIndex - 1 + services.length) % services.length;
  const nextIndex = (currentIndex + 1) % services.length;

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#008080] mb-3 sm:mb-4">
            Our Dental Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive dental care tailored to your needs.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative h-[500px] flex items-center justify-center">

          <AnimatePresence mode="popLayout">

            {/* LEFT */}
            <motion.div
              key={`prev-${prevIndex}`}
              initial={{ x: -70, scale: 0.85, opacity: 0 }}
              animate={{ x: -40, scale: 0.92, opacity: 0.6 }}
              exit={{ x: 0, scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute left-20 w-[240px] hidden sm:block z-10"
            >
              <ServiceCard service={services[prevIndex]} />
            </motion.div>

            {/* CENTER (SMOOTH SLIDE - REDUCED DISTANCE) */}
            <motion.div
              key={`current-${currentIndex}`}
              initial={{ x: direction > 0 ? 70 : -70, scale: 0.95, opacity: 0 }}
              animate={{ x: 0, scale: 1, opacity: 1 }}
              exit={{ x: direction > 0 ? -70 : 70, scale: 0.95, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 20,
              }}
              className="relative w-[300px] z-20"
            >
              <ServiceCard service={services[currentIndex]} />
            </motion.div>

            {/* RIGHT */}
            <motion.div
              key={`next-${nextIndex}`}
              initial={{ x: 70, scale: 0.85, opacity: 0 }}
              animate={{ x: 40, scale: 0.92, opacity: 0.6 }}
              exit={{ x: 0, scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute right-20 w-[240px] hidden sm:block z-10"
            >
              <ServiceCard service={services[nextIndex]} />
            </motion.div>

          </AnimatePresence>

          {/* Buttons */}
          <button
            onClick={handleManualPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-white p-3 rounded-full shadow"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={handleManualNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-white p-3 rounded-full shadow"
          >
            <ChevronRight />
          </button>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;