import { useEffect } from 'react';
import { motion } from 'motion/react';

export default function Terms() {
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
          <h1 className="font-serif text-4xl md:text-5xl text-[#D4AF37] mb-8">Terms of Service</h1>
          <div className="w-16 h-px bg-[#D4AF37] mb-12"></div>

          <div className="space-y-8 text-[#b8b8b8] leading-relaxed text-sm md:text-base">
            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing or using our services, you agree to be bound by these Terms of Service. 
                If you disagree with any part of the terms, then you may not access the service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">2. Booking and Payments</h2>
              <p className="mb-4">
                To confirm a booking, a deposit is required as specified in the package details. 
                The remaining balance must be paid according to the schedule provided.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>All prices are quoted in USD unless otherwise stated.</li>
                <li>We accept major credit cards, bank transfers, and select cryptocurrencies.</li>
                <li>Failure to pay the balance by the due date may result in cancellation of the booking.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">3. Cancellations and Refunds</h2>
              <p className="mb-4">
                Cancellation policies vary by package and are clearly stated during the booking process. 
                Generally, the following applies:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cancellations made 61+ days prior to arrival incur a 20% fee.</li>
                <li>Cancellations made 60-31 days prior to arrival incur a 35% fee.</li>
                <li>Cancellations made 30-15 days prior to arrival incur a 50% fee.</li>
                <li>Cancellations made within 14 days of arrival are non-refundable.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">4. Itinerary Changes</h2>
              <p>
                We reserve the right to modify itineraries, hotels, or services due to unforeseen circumstances, 
                weather conditions, or operational requirements. We will always strive to provide alternatives of equal or higher standard.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">5. Travel Insurance</h2>
              <p>
                We strongly recommend that all clients purchase comprehensive travel insurance covering trip cancellation, 
                medical expenses, and personal belongings. We are not liable for any loss, damage, or injury sustained during the tour.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">6. Limitation of Liability</h2>
              <p>
                Our liability is strictly limited to the cost of the tour package. We are not responsible for indirect, 
                incidental, or consequential damages arising from your use of our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-serif text-[#e8e4dc] mb-4">7. Governing Law</h2>
              <p>
                These Terms shall be governed and construed in accordance with the laws of Egypt, 
                without regard to its conflict of law provisions.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
