import React, { memo } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const ServiceCard = memo(({ service = {} }) => {
  const IconComponent =
    service?.icon && Icons[service.icon]
      ? Icons[service.icon]
      : Icons.Circle;

  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 h-full"
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={service?.image || "https://via.placeholder.com/400x300"}
          alt={service?.title || "Service"}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="relative -mt-10 mb-3">
          <div className="bg-white rounded-full p-1 inline-block">
  <div className="bg-gradient-to-br from-[#008080] to-[#00B2A9] w-10 h-10 rounded-full flex items-center justify-center">
    <IconComponent className="text-white" size={18} />
  </div>
</div>
        </div>

        <h3 className="text-lg font-bold text-[#008080] mb-1">
          {service?.title}
        </h3>

        <p className="text-sm text-gray-600">
          {service?.description}
        </p>
      </div>
    </motion.div>
  );
});

export default ServiceCard;