import { useEffect } from 'react';
import { motion } from 'motion/react';

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#060606] text-[#e8e4dc] font-sans pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-8">Privacy Policy</h1>
          <div className="w-16 h-px bg-[#D4AF37] mb-12"></div>

          <div className="space-y-8 text-[#b8b8b8] leading-relaxed text-sm md:text-base">
            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">1. Introduction</h2>
              <p>
                Welcome to our Privacy Policy. Your privacy is critically important to us. 
                This policy outlines how we collect, use, communicate, disclose, and make use of personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">2. Information We Collect</h2>
              <p>
                We collect information you provide directly to us when you request a quote, book a tour, 
                subscribe to our newsletter, or communicate with us. This may include your name, email address, 
                phone number, payment information, and passport details required for travel arrangements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide, maintain, and improve our services.</li>
                <li>Process transactions and send related information, including confirmations and itineraries.</li>
                <li>Send you technical notices, updates, security alerts, and support messages.</li>
                <li>Respond to your comments, questions, and requests.</li>
                <li>Communicate with you about products, services, offers, and events.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">4. Sharing of Information</h2>
              <p>
                We may share your personal information with third-party vendors, consultants, and other service providers 
                who need access to such information to carry out work on our behalf, such as hotels, airlines, and local guides 
                necessary to fulfill your travel itinerary.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">5. Data Security</h2>
              <p>
                We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, 
                disclosure, alteration, and destruction.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at info@aurum-egypt.com.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
