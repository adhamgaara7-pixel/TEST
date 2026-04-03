import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Bitcoin, Building, CheckCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageDetails: any;
  totalPrice: number;
}

export default function CheckoutModal({ isOpen, onClose, packageDetails, totalPrice }: CheckoutModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    nationality: '',
    travelDates: '',
    specialRequests: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto' | 'bank'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationId, setReservationId] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const docRef = await addDoc(collection(db, 'reservations'), {
        ...formData,
        packageDetails,
        totalPrice,
        paymentMethod,
        status: 'pending_payment',
        createdAt: new Date().toISOString()
      });
      
      setReservationId(docRef.id);
      setStep(3); // Success/Instructions step
    } catch (error) {
      console.error("Error creating reservation:", error);
      alert("There was an error processing your reservation. Please try again or contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0c0c0c] border border-[#D4AF37]/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl"
        >
          <div className="sticky top-0 bg-[#0c0c0c] border-b border-white/10 p-6 flex justify-between items-center z-10">
            <h2 className="text-2xl font-serif text-[#D4AF37]">Secure Reservation</h2>
            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 md:p-8">
            {/* Order Summary */}
            <div className="bg-[#111] border border-white/5 p-4 rounded-lg mb-8">
              <h3 className="text-sm uppercase tracking-widest text-white/50 mb-2">Order Summary</h3>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-serif text-lg text-[#e8e4dc]">{packageDetails.title}</p>
                  <p className="text-xs text-[#777] mt-1">{packageDetails.tier} Tier • {packageDetails.addons}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-2xl text-[#D4AF37]">${totalPrice}</p>
                  <p className="text-[10px] text-[#777] uppercase tracking-wider">Total Amount</p>
                </div>
              </div>
            </div>

            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">First Name *</label>
                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Last Name *</label>
                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Email Address *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Phone Number (WhatsApp) *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Nationality *</label>
                    <input required type="text" name="nationality" value={formData.nationality} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Preferred Travel Dates *</label>
                    <input required type="text" placeholder="e.g., Oct 15 - Oct 23, 2026" name="travelDates" value={formData.travelDates} onChange={handleInputChange} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50">Special Requests / Notes</label>
                  <textarea name="specialRequests" value={formData.specialRequests} onChange={handleInputChange} rows={3} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"></textarea>
                </div>
                
                <button type="submit" className="w-full bg-[#D4AF37] text-black font-semibold uppercase tracking-widest py-4 rounded-lg hover:bg-white transition-colors">
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-sm uppercase tracking-widest text-white/50">Select Payment Method</h3>
                  
                  <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 hover:border-white/30'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="mt-1 accent-[#D4AF37]" />
                    <div>
                      <div className="flex items-center gap-2 text-[#e8e4dc] font-medium mb-1">
                        <CreditCard size={18} className="text-[#D4AF37]" /> Credit / Debit Card
                      </div>
                      <p className="text-xs text-[#777] leading-relaxed">Secure online payment via Stripe. Accepts Visa, Mastercard, Amex.</p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'crypto' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 hover:border-white/30'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'crypto'} onChange={() => setPaymentMethod('crypto')} className="mt-1 accent-[#D4AF37]" />
                    <div>
                      <div className="flex items-center gap-2 text-[#e8e4dc] font-medium mb-1">
                        <Bitcoin size={18} className="text-[#D4AF37]" /> Cryptocurrency (USDT / BTC)
                      </div>
                      <p className="text-xs text-[#777] leading-relaxed">Pay securely with crypto. Ideal for international clients facing banking restrictions.</p>
                    </div>
                  </label>

                  <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'bank' ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 hover:border-white/30'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'bank'} onChange={() => setPaymentMethod('bank')} className="mt-1 accent-[#D4AF37]" />
                    <div>
                      <div className="flex items-center gap-2 text-[#e8e4dc] font-medium mb-1">
                        <Building size={18} className="text-[#D4AF37]" /> Bank Transfer (RU / EU / US)
                      </div>
                      <p className="text-xs text-[#777] leading-relaxed">Direct wire transfer. We support transfers to Russian (RUB), European (EUR), and US (USD) accounts.</p>
                    </div>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="px-6 py-4 border border-white/20 text-white font-semibold uppercase tracking-widest rounded-lg hover:bg-white/5 transition-colors">
                    Back
                  </button>
                  <button disabled={isSubmitting} type="submit" className="flex-1 bg-[#D4AF37] text-black font-semibold uppercase tracking-widest py-4 rounded-lg hover:bg-white transition-colors disabled:opacity-50">
                    {isSubmitting ? 'Processing...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-[#D4AF37]" />
                </div>
                <h3 className="font-serif text-3xl text-[#e8e4dc]">Reservation Received</h3>
                <p className="text-[#b8b8b8] max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.firstName}. Your reservation request (ID: <span className="text-[#D4AF37]">{reservationId.slice(0, 8)}</span>) has been securely logged.
                </p>

                <div className="bg-[#111] border border-white/10 p-6 rounded-lg text-left mt-8">
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <h4 className="text-[#D4AF37] font-medium uppercase tracking-widest text-sm">Next Step: Card Payment</h4>
                      <p className="text-sm text-[#777]">Our team is reviewing your itinerary. You will receive a secure Stripe payment link via email ({formData.email}) within 24 hours to complete your deposit.</p>
                    </div>
                  )}
                  {paymentMethod === 'crypto' && (
                    <div className="space-y-4">
                      <h4 className="text-[#D4AF37] font-medium uppercase tracking-widest text-sm">Next Step: Crypto Transfer</h4>
                      <p className="text-sm text-[#777]">Please send the equivalent of <strong>${totalPrice} USD</strong> in USDT (TRC20) to the following address:</p>
                      <div className="bg-black p-4 rounded border border-white/5 font-mono text-xs text-[#e8e4dc] break-all">
                        {/* Replace with actual USDT TRC20 address */}
                        TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
                      </div>
                      <p className="text-xs text-[#777]">After sending, please reply to your confirmation email with the transaction hash.</p>
                    </div>
                  )}
                  {paymentMethod === 'bank' && (
                    <div className="space-y-4">
                      <h4 className="text-[#D4AF37] font-medium uppercase tracking-widest text-sm">Next Step: Bank Transfer</h4>
                      <p className="text-sm text-[#777]">Our concierge will contact you via WhatsApp ({formData.phone}) shortly to provide the appropriate bank details (RU/EU/US) based on your preference and location.</p>
                    </div>
                  )}
                </div>

                <button onClick={onClose} className="mt-8 px-8 py-4 border border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest rounded-lg hover:bg-[#D4AF37] hover:text-black transition-colors">
                  Close & Return to Packages
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
