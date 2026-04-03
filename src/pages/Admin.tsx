import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogOut, Trash2 } from 'lucide-react';
import ModularPackagesAdmin from '../components/admin/ModularPackagesAdmin';
import ReservationsAdmin from '../components/admin/ReservationsAdmin';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

interface Contact {
  id: string;
  name: string;
  contactInfo: string;
  message: string;
  type: string;
  data: string;
  created_at: string;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  
  const [activeTab, setActiveTab] = useState<'packages' | 'reservations' | 'contacts'>('packages');
  
  const [contacts, setContacts] = useState<Contact[]>([]);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        fetchData();
      } else {
        setIsAuthenticated(false);
      }
      setIsCheckingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    try {
      const contactsSnapshot = await getDocs(collection(db, 'contacts'));
      setContacts(contactsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Contact)));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login error:", error);
      alert('Failed to login. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (confirm('Are you sure you want to delete this contact request?')) {
      try {
        await deleteDoc(doc(db, 'contacts', id));
        fetchData();
      } catch (error) {
        console.error("Error deleting contact:", error);
        alert("Failed to delete contact.");
      }
    }
  };

  if (isCheckingAuth) {
    return <div className="min-h-screen bg-[#0A251C] flex items-center justify-center text-white/50">Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A251C] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#061A14] p-8 rounded-2xl border border-white/10 w-full max-w-md text-center"
        >
          <h2 className="text-2xl font-serif text-[#D4AF37] mb-6">Admin Login</h2>
          <p className="text-white/70 mb-8 text-sm">Please sign in with your authorized Google account to access the dashboard.</p>
          <button 
            onClick={handleLogin} 
            className="w-full bg-[#D4AF37] text-black font-semibold py-3 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2"
          >
            Sign in with Google
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A251C] text-[#f5f2ed] pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-white/10 pb-6 gap-6">
          <div>
            <h1 className="text-4xl font-serif text-[#D4AF37] mb-4">Admin Dashboard</h1>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar">
              <button 
                onClick={() => setActiveTab('packages')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'packages' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'}`}
              >
                Signature Journeys
              </button>
              <button 
                onClick={() => setActiveTab('reservations')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'reservations' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'}`}
              >
                Reservations
              </button>
              <button 
                onClick={() => setActiveTab('contacts')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === 'contacts' ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'}`}
              >
                Contact Requests
              </button>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        {/* List View */}
        <div className="grid grid-cols-1 gap-4">
          {activeTab === 'packages' && <ModularPackagesAdmin />}
          {activeTab === 'reservations' && <ReservationsAdmin />}

          {activeTab === 'contacts' && contacts.map((contact) => (
            <div key={contact.id} className="bg-[#061A14] border border-white/10 rounded-xl p-6 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-serif text-[#D4AF37]">{contact.name}</h3>
                  <p className="text-white/70 text-sm">{contact.contactInfo}</p>
                  <p className="text-white/40 text-xs mt-1">{new Date(contact.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-xs uppercase tracking-widest text-white/60">
                    {contact.type === 'build_journey' ? 'Custom Journey' : 'General Contact'}
                  </span>
                  <button 
                    onClick={() => handleDeleteContact(contact.id)}
                    className="p-2 bg-white/5 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="bg-black/30 p-4 rounded-lg">
                <p className="text-white/80 font-light whitespace-pre-wrap">{contact.message || 'No message provided.'}</p>
              </div>
              {contact.data && (
                <div className="bg-black/30 p-4 rounded-lg mt-2">
                  <h4 className="text-[#D4AF37] text-sm uppercase tracking-widest mb-2">Additional Data</h4>
                  <pre className="text-white/60 text-xs overflow-x-auto">
                    {(() => {
                      try {
                        return JSON.stringify(JSON.parse(contact.data), null, 2);
                      } catch (e) {
                        return contact.data;
                      }
                    })()}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
