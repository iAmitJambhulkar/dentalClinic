
import { useEffect, useRef, useState, memo } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Users, Award, Heart, Clock } from 'lucide-react';

const AnimatedCounter = memo(({ value, suffix = '', duration = 2 }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      const roundedValue = Math.floor(latest);
      setDisplayValue(Math.min(roundedValue, value));
    });

    return () => unsubscribe();
  }, [springValue, value]);

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  );
});

AnimatedCounter.displayName = 'AnimatedCounter';

const StatCard = memo(({ icon: Icon, value, suffix, label, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center space-x-4">
        <div className="bg-gradient-to-br from-[#008080] to-[#00B2A9] p-3 rounded-2xl">
          <Icon className="text-white" size={28} />
        </div>
        <div>
          <div className="text-3xl font-bold text-[#008080]">
            <AnimatedCounter value={value} suffix={suffix} />
          </div>
          <p className="text-gray-600 font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  );
});

StatCard.displayName = 'StatCard';

const WhyChooseUs = () => {
  const stats = [
    { icon: Users, value: 10, suffix: '+', label: 'Expert Doctors', delay: 0.1 },
    { icon: Award, value: 99, suffix: '%', label: 'Satisfaction Rate', delay: 0.2 },
    { icon: Heart, value: 20, suffix: 'k+', label: 'Happy Patients', delay: 0.3 },
    { icon: Clock, value: 15, suffix: '+', label: 'Years Experience', delay: 0.4 }
  ];

  return (
    <section id="why-us" className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#008080] mb-3 sm:mb-4">
            Why Choose Bright Smile?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            We combine expertise, technology, and compassion to deliver exceptional dental care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative px-4 sm:px-0"
          >
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/whychooseuse.webp"
                alt="Professional dentist"
                className="w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 bg-[#00B2A9] text-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">15+</p>
              <p className="text-sm sm:text-base font-semibold">Years of Excellence</p>
            </div>
          </motion.div>

          {/* Right Side - Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          <div className="text-center px-4">
            <div className="bg-[#E0FFFF] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Award className="text-[#008080]" size={28} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#008080] mb-2">Award Winning</h3>
            <p className="text-sm sm:text-base text-gray-600">Recognized for excellence in dental care and patient satisfaction.</p>
          </div>

          <div className="text-center px-4">
            <div className="bg-[#E0FFFF] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Heart className="text-[#00B2A9]" size={28} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#008080] mb-2">Patient-Centered</h3>
            <p className="text-sm sm:text-base text-gray-600">Your comfort and care are our top priorities in every visit.</p>
          </div>

          <div className="text-center px-4">
            <div className="bg-[#E0FFFF] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Clock className="text-[#008080]" size={28} />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#008080] mb-2">Flexible Hours</h3>
            <p className="text-sm sm:text-base text-gray-600">Extended hours and weekend appointments to fit your schedule.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
