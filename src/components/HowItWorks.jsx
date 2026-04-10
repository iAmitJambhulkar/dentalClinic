import { memo } from "react";
import { motion } from "framer-motion";
import { Calendar, MessageSquare, Stethoscope, Heart } from "lucide-react";

const HowItWorks = memo(() => {
  const steps = [
    {
      icon: Calendar,
      title: "Book Your Appointment",
      description: "Schedule your appointment online or call us directly",
    },
    {
      icon: MessageSquare,
      title: "Consultation & Examination",
      description: "Meet with our expert dentists for a thorough consultation",
    },
    {
      icon: Stethoscope,
      title: "Personalized Treatment Plan",
      description: "Receive personalized care with advanced technology",
    },
    {
      icon: Heart,
      title: "Ongoing Care & Follow-Up",
      description: "Enjoy ongoing support and follow-up care",
    },
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#008080] mb-3 sm:mb-4 px-4">
            How It Works
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Your journey to a perfect smile in four simple steps
          </p>
        </motion.div>

        <div className="relative">

          {/* Timeline line */}
          <div className="hidden lg:block absolute top-[50px] left-[12.5%] right-[12.5%] h-[2px] bg-[#00B2A9]"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center text-center px-4"
              >

                <div className="relative bg-white p-2 mb-4 sm:mb-6">
                  <div className="bg-gradient-to-br from-[#008080] to-[#00B2A9] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center">
                    <step.icon className="text-white" size={28} />
                  </div>

                  <div className="absolute -top-0 -right-1 bg-white p-1 rounded-full">
                    <div className="bg-[#4ED4D4] text-white w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm">
                      {index + 1}
                    </div>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#008080] mb-2 sm:mb-3">
                  {step.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xs">
                  {step.description}
                </p>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
});

HowItWorks.displayName = 'HowItWorks';

export default HowItWorks;