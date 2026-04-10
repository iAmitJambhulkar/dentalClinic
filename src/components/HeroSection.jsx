import { memo } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock } from 'lucide-react';

const HeroSection = memo(() => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 sm:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/heroImage.webp" 
          alt="Dental clinic background"
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 sm:from-black/60 sm:via-black/40 sm:to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight"
          >
            Your Best Dental Experience Awaits
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 leading-relaxed"
          >
            Experience world-class dental care with cutting-edge technology and compassionate professionals dedicated to your perfect smile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href="#booking"
              className="bg-[#4ED4D4] text-[#2C3E50] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-[#E0FFFF] hover:scale-105 transition-all duration-200 shadow-xl text-center"
            >
              Schedule Appointment
            </a>
            <a
              href="#services"
              className="bg-white/10 backdrop-blur-sm text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-white/20 transition-all duration-200 border-2 border-white/30 text-center"
            >
              Our Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Quick Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="bg-white rounded-t-2xl sm:rounded-t-3xl shadow-2xl p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-[#E0FFFF] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl flex-shrink-0">
                <Phone className="text-[#008080]" size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Call Us Now</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-[#008080] truncate">(555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-[#E0FFFF] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl flex-shrink-0">
                <MapPin className="text-[#00B2A9]" size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Visit Us</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-[#008080] truncate">123 Dental Ave, City</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-[#E0FFFF] p-2.5 sm:p-3 rounded-xl sm:rounded-2xl flex-shrink-0">
                <Clock className="text-[#008080]" size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Open Hours</p>
                <p className="text-sm sm:text-base md:text-lg font-bold text-[#008080] truncate">Mon-Fri: 8AM-6PM</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
