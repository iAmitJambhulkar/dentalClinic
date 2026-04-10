import { useState, useCallback, memo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Phone, AlertCircle } from 'lucide-react';
import { services, openingHours } from '../mockData';

const BookingSection = memo(() => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    dentist: '',
    notes: ''
  });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    alert('Appointment request submitted! We will contact you shortly.');
  }, []);

  return (
    <section id="booking" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#008080] mb-3 sm:mb-4 px-4">
            Book Your Appointment
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Take the first step towards your perfect smile. Schedule a visit today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 items-start">
          {/* Left Side - Booking Form (takes 3 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Row 1: Name and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Row 2: Service and Preferred Dentist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Type of Appointment <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                  >
                    <option value="">Choose a service...</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="dentist" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Dentist
                  </label>
                  <select
                    id="dentist"
                    name="dentist"
                    value={formData.dentist}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                  >
                    <option value="">Any available...</option>
                    <option value="Dr. James Wilson">Dr. James Wilson</option>
                    <option value="Dr. Lisa Anderson">Dr. Lisa Anderson</option>
                    <option value="Dr. Robert Martinez">Dr. Robert Martinez</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition"
                  >
                    <option value="">Select time...</option>
                    <option value="8:00 AM">8:00 AM</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Special Requests / Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requests or Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#00B2A9] focus:border-transparent outline-none transition resize-none"
                  placeholder="Please let us know if you have any special requirements, concerns, or questions..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#00B2A9] text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-[#4ED4D4] hover:scale-105 transition-all duration-200 shadow-md text-sm sm:text-base"
              >
                Schedule Appointment
              </button>
            </form>
          </motion.div>

          {/* Right Side - Opening Hours & Emergency Contact (takes 2 columns) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Opening Hours Card */}
            <div className="bg-gradient-to-br from-[#008080] to-[#00B2A9] rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-white shadow-md">
              <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                <Clock size={20} />
                <h3 className="text-lg sm:text-xl font-bold">Opening Hours</h3>
              </div>
              <div className="space-y-2">
                {openingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-white/20 pb-2 last:border-0">
                    <span className="font-medium text-xs sm:text-sm">{schedule.day}</span>
                    <span className="text-white/90 text-xs sm:text-sm">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contact Card */}
            <div className="bg-[#E0FFFF] border-2 border-[#4ED4D4] rounded-2xl sm:rounded-3xl p-5 sm:p-6">
              <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                <AlertCircle className="text-[#008080]" size={20} />
                <h3 className="text-lg sm:text-xl font-bold text-[#008080]">Emergency Care</h3>
              </div>
              <p className="text-gray-700 text-xs sm:text-sm mb-3">
                Available 24/7 for urgent dental needs.
              </p>
              <a
                href="tel:5551234567"
                className="w-full flex items-center justify-center space-x-2 bg-[#00B2A9] text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-[#4ED4D4] transition-colors text-xs sm:text-sm"
              >
                <Phone size={18} />
                <span>Call: (555) 123-4567</span>
              </a>
            </div>

            {/* Additional Info Card */}
            <div className="bg-slate-50 rounded-2xl sm:rounded-3xl p-5 sm:p-6">
              <div className="flex items-center space-x-2 mb-2 sm:mb-3">
                <Calendar className="text-[#008080]" size={20} />
                <h3 className="text-lg sm:text-xl font-bold text-[#008080]">Why Book With Us?</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start text-xs sm:text-sm">
                  <span className="text-[#00B2A9] mr-2 font-bold">✓</span>
                  <span>Same-day appointments</span>
                </li>
                <li className="flex items-start text-xs sm:text-sm">
                  <span className="text-[#00B2A9] mr-2 font-bold">✓</span>
                  <span>Flexible scheduling</span>
                </li>
                <li className="flex items-start text-xs sm:text-sm">
                  <span className="text-[#00B2A9] mr-2 font-bold">✓</span>
                  <span>Insurance accepted</span>
                </li>
                <li className="flex items-start text-xs sm:text-sm">
                  <span className="text-[#00B2A9] mr-2 font-bold">✓</span>
                  <span>Free consultation</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

BookingSection.displayName = 'BookingSection';

export default BookingSection;
