import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  t: any;
  isOpen: boolean;
  onClose: () => void;
  route?: any;
  allRoutes: any[];
}

export function BookingModal({ t, isOpen, onClose, route, allRoutes }: BookingModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    tour: route?.title || '',
    participants: '',
    message: ''
  });

  // Reset state when opened with a new route
  React.useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setFormData(prev => ({
        ...prev,
        tour: route?.title || ''
      }));
    }
  }, [isOpen, route]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to a server
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Auto close after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-[#3a3a3a] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-6 md:p-8 overflow-y-auto">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-emerald-500 mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">{t.bookingForm.success}</h3>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-white mb-6">{t.bookingForm.title}</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.name} <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          name="firstName"
                          required
                          placeholder={t.bookingForm.firstName}
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full bg-[#4a4a4a] border border-[#5a5a5a] text-white rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors placeholder:text-neutral-400"
                        />
                        <input 
                          type="text" 
                          name="lastName"
                          required
                          placeholder={t.bookingForm.lastName}
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full bg-[#4a4a4a] border border-[#5a5a5a] text-white rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors placeholder:text-neutral-400"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.email} <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#4a4a4a] border border-[#5a5a5a] text-white rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.country}
                      </label>
                      <select 
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      >
                        <option value="">{t.bookingForm.selectCountry || 'Select...'}</option>
                        <option value="Singapore">Singapore</option>
                        <option value="South Korea">South Korea</option>
                        <option value="Japan">Japan</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Australia">Australia</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Tour */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.tour}
                      </label>
                      <select 
                        name="tour"
                        value={formData.tour}
                        onChange={handleChange}
                        className="w-full bg-[#a3a3a3] border border-[#5a5a5a] text-neutral-900 rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      >
                        <option value="">Select a tour...</option>
                        {allRoutes.map((r, i) => (
                          <option key={i} value={r.title}>{r.title}</option>
                        ))}
                      </select>
                    </div>

                    {/* Number of participants */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.participants} <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="number" 
                        name="participants"
                        min="1"
                        required
                        value={formData.participants}
                        onChange={handleChange}
                        className="w-full bg-[#4a4a4a] border border-[#5a5a5a] text-white rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-white font-medium mb-2">
                        {t.bookingForm.message}
                      </label>
                      <textarea 
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-[#4a4a4a] border border-[#5a5a5a] text-white rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-y"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button 
                        type="submit"
                        className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 py-2.5 rounded-md font-medium transition-colors"
                      >
                        {t.bookingForm.send}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
