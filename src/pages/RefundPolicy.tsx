import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function RefundPolicy() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#0A251C] text-[#f5f2ed] pt-32 pb-20"
    >
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-[#D4AF37] mb-12 uppercase tracking-widest">
          Refund & Returns Policy
        </h1>

        <div className="space-y-8 text-white/80 font-light leading-relaxed">
          <section>
            <h2 className="text-2xl font-serif text-white mb-4">1. Cancellation by the Client</h2>
            <p className="mb-4">
              If you need to cancel your booking, you must notify us in writing via email. The cancellation will take effect from the day we receive your written notification.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>61 days or more before arrival:</strong> 20% of the total tour price will be charged as a cancellation fee.</li>
              <li><strong>60 to 31 days before arrival:</strong> 35% of the total tour price will be charged as a cancellation fee.</li>
              <li><strong>30 to 15 days before arrival:</strong> 50% of the total tour price will be charged as a cancellation fee.</li>
              <li><strong>14 to 1 days before arrival:</strong> 100% of the total tour price will be charged as a cancellation fee.</li>
            </ul>
            <p className="mt-4 text-sm opacity-70">
              * Note: Domestic flights are subject to the airline's cancellation policy and are generally non-refundable once issued.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">2. Cancellation by Aurum Egypt</h2>
            <p>
              We reserve the right to cancel any trip due to unusual or unforeseeable circumstances outside our control (force majeure). In such cases, we will offer an alternative tour of a similar standard or a full refund of all monies paid to us. We are not responsible for any incidental expenses you may have incurred as a result of your booking (e.g., non-refundable international flights, visas, vaccinations).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">3. Refunds</h2>
            <p>
              Refunds will be processed within 14-21 business days from the date of cancellation confirmation. The refund will be made to the original payment method used during booking. Bank charges or transaction fees incurred during the refund process will be deducted from the refunded amount.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">4. Unused Services</h2>
            <p>
              No refunds will be made for any unused services, including but not limited to missed transfers, meals, tours, or hotel accommodations, whether due to early departure, late arrival, or personal choice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">5. Changes to Bookings</h2>
            <p>
              If you wish to change your booking after confirmation, we will do our best to accommodate your request, subject to availability. An administrative fee may apply, in addition to any costs incurred by our suppliers (hotels, airlines, etc.) due to the change.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-white mb-4">6. Contact Us</h2>
            <p>
              If you have any questions about our Refund & Returns Policy, please contact us at:
              <br />
              <a href="mailto:info@aurum-egypt.com" className="text-[#D4AF37] hover:underline mt-2 inline-block">info@aurum-egypt.com</a>
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
