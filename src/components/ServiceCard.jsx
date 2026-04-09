import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service, index }) => {
  const IconComponent = Icons[service.icon] || Icons.Circle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 h-full"
    >
      {/* Service Image */}
      <div className="relative h-36 sm:h-40 md:h-44 lg:h-48 overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Service Content */}
      <div className="p-4 sm:p-5 md:p-6">
        {/* Icon with white border - positioned at the start above heading */}
        <div className="relative -mt-12 sm:-mt-13 md:-mt-14 mb-3 sm:mb-4">
          <div className="bg-white rounded-full p-1.5 inline-block">
            <div className="bg-gradient-to-br from-[#008080] to-[#00B2A9] w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center">
              <IconComponent className="text-white" size={20} />
            </div>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#008080] mb-2 sm:mb-3">
          {service.title}
        </h3>
        
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4">
          {service.description}
        </p>
        
        <a
          href="#booking"
          className="text-sm sm:text-base text-[#00B2A9] font-semibold hover:text-[#4ED4D4] transition-colors inline-flex items-center group"
        >
          Learn More
          <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
