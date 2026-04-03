import { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';

export default function ReservationsAdmin() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'reservations'));
      const res = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by newest first
      res.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setReservations(res);
    } catch (error) {
      console.error("Error fetching reservations:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'reservations', id), { status });
      fetchReservations();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this reservation?')) {
      try {
        await deleteDoc(doc(db, 'reservations', id));
        fetchReservations();
      } catch (error) {
        console.error("Error deleting reservation:", error);
      }
    }
  };

  if (loading) {
    return <div className="text-white/50 p-8 text-center">Loading reservations...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4">
        {reservations.map((res) => (
          <div key={res.id} className="bg-[#061A14] border border-white/10 rounded-xl p-6 flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-serif text-[#D4AF37]">{res.firstName} {res.lastName}</h3>
                  <p className="text-sm text-white/50">{res.email} • {res.phone}</p>
                  <p className="text-xs text-white/40 mt-1">ID: {res.id} • {new Date(res.createdAt).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-2xl text-white">${res.totalPrice}</p>
                  <p className="text-xs text-[#D4AF37] uppercase tracking-widest">{res.paymentMethod}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm bg-black/30 p-4 rounded-lg border border-white/5">
                <div>
                  <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Package</p>
                  <p className="text-white">{res.packageDetails?.title}</p>
                  <p className="text-white/70 text-xs">{res.packageDetails?.tier}</p>
                </div>
                <div>
                  <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Travel Dates</p>
                  <p className="text-white">{res.travelDates}</p>
                  <p className="text-white/70 text-xs">{res.nationality}</p>
                </div>
                {res.packageDetails?.addons && (
                  <div className="col-span-2">
                    <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Add-ons</p>
                    <p className="text-white/70 text-xs">{res.packageDetails.addons}</p>
                  </div>
                )}
                {res.specialRequests && (
                  <div className="col-span-2">
                    <p className="text-white/40 uppercase text-[10px] tracking-widest mb-1">Special Requests</p>
                    <p className="text-white/70 text-xs italic">"{res.specialRequests}"</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between items-end min-w-[140px] border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
              <div className="w-full space-y-2">
                <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Status</p>
                
                <button 
                  onClick={() => updateStatus(res.id, 'pending_payment')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded text-xs font-medium transition-colors ${res.status === 'pending_payment' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                >
                  <Clock size={14} /> Pending
                </button>
                
                <button 
                  onClick={() => updateStatus(res.id, 'paid')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded text-xs font-medium transition-colors ${res.status === 'paid' ? 'bg-green-500/20 text-green-500 border border-green-500/50' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                >
                  <CheckCircle size={14} /> Paid
                </button>
                
                <button 
                  onClick={() => updateStatus(res.id, 'cancelled')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded text-xs font-medium transition-colors ${res.status === 'cancelled' ? 'bg-red-500/20 text-red-500 border border-red-500/50' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                >
                  <XCircle size={14} /> Cancelled
                </button>
              </div>

              <button 
                onClick={() => handleDelete(res.id)}
                className="mt-6 p-2 bg-white/5 rounded-lg hover:bg-red-500 hover:text-white transition-colors self-end"
                title="Delete Reservation"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {reservations.length === 0 && (
          <div className="text-center py-12 text-white/50">
            No reservations found.
          </div>
        )}
      </div>
    </div>
  );
}
