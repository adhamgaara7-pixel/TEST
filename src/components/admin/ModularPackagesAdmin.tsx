import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export default function ModularPackagesAdmin() {
  const [packages, setPackages] = useState<any[]>([]);
  const [editingPkg, setEditingPkg] = useState<any | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'packages'));
      const pkgs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPackages(pkgs);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  const handleSave = async (pkg: any) => {
    try {
      const id = pkg.id || `pkg-${Date.now()}`;
      await setDoc(doc(db, 'packages', id), { ...pkg, id });
      setEditingPkg(null);
      setIsAdding(false);
      fetchPackages();
    } catch (error) {
      console.error("Error saving package:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this package?')) {
      try {
        await deleteDoc(doc(db, 'packages', id));
        fetchPackages();
      } catch (error) {
        console.error("Error deleting package:", error);
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <button 
          onClick={() => { 
            setIsAdding(true); 
            setEditingPkg({ 
              id: '', title: '', category: 'classic', baseDuration: '', baseDays: 1, locations: '', groupSize: '', languages: '', tagline: '', basePrice: 0, image: '', ribbon: '', itinerary: [], inclusions: [], tiers: [], addons: [], depositPolicy: '', cancelPolicy: '' 
            }); 
          }}
          className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 rounded-lg font-medium hover:bg-white transition-colors"
        >
          <Plus size={18} /> Add New Package
        </button>
      </div>

      {(isAdding || editingPkg) && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-[#061A14] p-6 rounded-2xl border border-[#D4AF37]/30 mb-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-serif">{isAdding ? 'Add New Package' : 'Edit Package'}</h2>
            <button onClick={() => { setIsAdding(false); setEditingPkg(null); }} className="text-white/50 hover:text-white">
              <X size={24} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Title</label>
              <input 
                type="text" 
                value={editingPkg?.title || ''}
                onChange={(e) => setEditingPkg({...editingPkg, title: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Category</label>
              <select 
                value={editingPkg?.category || 'classic'}
                onChange={(e) => setEditingPkg({...editingPkg, category: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="daytrip">Day Trip</option>
                <option value="classic">Classic</option>
                <option value="grand">Grand</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Base Price ($)</label>
              <input 
                type="number" 
                value={editingPkg?.basePrice || 0}
                onChange={(e) => setEditingPkg({...editingPkg, basePrice: Number(e.target.value)})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Base Duration (e.g., 8 Days / 7 Nights)</label>
              <input 
                type="text" 
                value={editingPkg?.baseDuration || ''}
                onChange={(e) => setEditingPkg({...editingPkg, baseDuration: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Base Days (number)</label>
              <input 
                type="number" 
                value={editingPkg?.baseDays || 1}
                onChange={(e) => setEditingPkg({...editingPkg, baseDays: Number(e.target.value)})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Locations</label>
              <input 
                type="text" 
                value={editingPkg?.locations || ''}
                onChange={(e) => setEditingPkg({...editingPkg, locations: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Image URL</label>
              <input 
                type="text" 
                value={editingPkg?.image || ''}
                onChange={(e) => setEditingPkg({...editingPkg, image: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Tagline</label>
              <textarea 
                rows={2}
                value={editingPkg?.tagline || ''}
                onChange={(e) => setEditingPkg({...editingPkg, tagline: e.target.value})}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              ></textarea>
            </div>
            <div className="flex flex-col gap-6 md:col-span-2 mt-4 border-t border-white/10 pt-6">
              <h3 className="text-lg font-serif text-[#D4AF37]">Itinerary</h3>
              {editingPkg?.itinerary?.map((item: any, index: number) => (
                <div key={index} className="flex flex-col gap-3 bg-black/30 p-4 rounded-lg border border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/50 uppercase tracking-widest">Day {index + 1}</span>
                    <button onClick={() => {
                      const newItinerary = [...(editingPkg.itinerary || [])];
                      newItinerary.splice(index, 1);
                      setEditingPkg({...editingPkg, itinerary: newItinerary});
                    }} className="text-red-500 hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                  <input type="text" placeholder="Day (e.g., Day 1)" value={item.day || ''} onChange={(e) => {
                    const newItinerary = [...(editingPkg.itinerary || [])];
                    newItinerary[index].day = e.target.value;
                    setEditingPkg({...editingPkg, itinerary: newItinerary});
                  }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37]" />
                  <input type="text" placeholder="Title" value={item.title || ''} onChange={(e) => {
                    const newItinerary = [...(editingPkg.itinerary || [])];
                    newItinerary[index].title = e.target.value;
                    setEditingPkg({...editingPkg, itinerary: newItinerary});
                  }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37]" />
                  <textarea placeholder="Activities" value={item.activities || ''} onChange={(e) => {
                    const newItinerary = [...(editingPkg.itinerary || [])];
                    newItinerary[index].activities = e.target.value;
                    setEditingPkg({...editingPkg, itinerary: newItinerary});
                  }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37]" rows={2}></textarea>
                </div>
              ))}
              <button onClick={() => setEditingPkg({...editingPkg, itinerary: [...(editingPkg?.itinerary || []), { day: '', title: '', activities: '' }]})} className="self-start text-xs flex items-center gap-1 text-[#D4AF37] hover:text-white"><Plus size={14} /> Add Day</button>
            </div>

            <div className="flex flex-col gap-6 md:col-span-2 mt-4 border-t border-white/10 pt-6">
              <h3 className="text-lg font-serif text-[#D4AF37]">Hotel Tiers</h3>
              {editingPkg?.tiers?.map((tier: any, index: number) => (
                <div key={index} className="flex flex-col gap-3 bg-black/30 p-4 rounded-lg border border-white/5">
                  <div className="flex justify-between items-center">
                    <input type="text" placeholder="Tier Name (e.g., Luxury 5★)" value={tier.name || ''} onChange={(e) => {
                      const newTiers = [...(editingPkg.tiers || [])];
                      newTiers[index].name = e.target.value;
                      setEditingPkg({...editingPkg, tiers: newTiers});
                    }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] flex-1 mr-4" />
                    <button onClick={() => {
                      const newTiers = [...(editingPkg.tiers || [])];
                      newTiers.splice(index, 1);
                      setEditingPkg({...editingPkg, tiers: newTiers});
                    }} className="text-red-500 hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-white/50">Price Modifier ($):</label>
                    <input type="number" value={tier.priceModifier || 0} onChange={(e) => {
                      const newTiers = [...(editingPkg.tiers || [])];
                      newTiers[index].priceModifier = Number(e.target.value);
                      setEditingPkg({...editingPkg, tiers: newTiers});
                    }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] w-24" />
                  </div>
                  <div className="mt-2">
                    <label className="text-xs text-white/50 mb-2 block">Hotels:</label>
                    {tier.hotels?.map((hotel: any, hIndex: number) => (
                      <div key={hIndex} className="flex items-center gap-2 mb-2">
                        <input type="text" placeholder="Hotel Details" value={hotel.text || ''} onChange={(e) => {
                          const newTiers = [...(editingPkg.tiers || [])];
                          newTiers[index].hotels[hIndex].text = e.target.value;
                          setEditingPkg({...editingPkg, tiers: newTiers});
                        }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:border-[#D4AF37] flex-1" />
                        <button onClick={() => {
                          const newTiers = [...(editingPkg.tiers || [])];
                          newTiers[index].hotels.splice(hIndex, 1);
                          setEditingPkg({...editingPkg, tiers: newTiers});
                        }} className="text-red-500 hover:text-red-400"><X size={14} /></button>
                      </div>
                    ))}
                    <button onClick={() => {
                      const newTiers = [...(editingPkg.tiers || [])];
                      if (!newTiers[index].hotels) newTiers[index].hotels = [];
                      newTiers[index].hotels.push({ icon: 'Hotel', text: '' });
                      setEditingPkg({...editingPkg, tiers: newTiers});
                    }} className="text-[10px] flex items-center gap-1 text-[#D4AF37] hover:text-white"><Plus size={12} /> Add Hotel</button>
                  </div>
                </div>
              ))}
              <button onClick={() => setEditingPkg({...editingPkg, tiers: [...(editingPkg?.tiers || []), { id: `tier-${Date.now()}`, name: '', priceModifier: 0, hotels: [] }]})} className="self-start text-xs flex items-center gap-1 text-[#D4AF37] hover:text-white"><Plus size={14} /> Add Tier</button>
            </div>

            <div className="flex flex-col gap-6 md:col-span-2 mt-4 border-t border-white/10 pt-6">
              <h3 className="text-lg font-serif text-[#D4AF37]">Add-ons</h3>
              {editingPkg?.addons?.map((addon: any, index: number) => (
                <div key={index} className="flex flex-col gap-3 bg-black/30 p-4 rounded-lg border border-white/5">
                  <div className="flex justify-between items-center">
                    <input type="text" placeholder="Add-on Name" value={addon.name || ''} onChange={(e) => {
                      const newAddons = [...(editingPkg.addons || [])];
                      newAddons[index].name = e.target.value;
                      setEditingPkg({...editingPkg, addons: newAddons});
                    }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] flex-1 mr-4" />
                    <button onClick={() => {
                      const newAddons = [...(editingPkg.addons || [])];
                      newAddons.splice(index, 1);
                      setEditingPkg({...editingPkg, addons: newAddons});
                    }} className="text-red-500 hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-white/50">Price ($):</label>
                      <input type="number" value={addon.price || 0} onChange={(e) => {
                        const newAddons = [...(editingPkg.addons || [])];
                        newAddons[index].price = Number(e.target.value);
                        setEditingPkg({...editingPkg, addons: newAddons});
                      }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] w-24" />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-white/50">Extra Days:</label>
                      <input type="number" value={addon.durationModifier || 0} onChange={(e) => {
                        const newAddons = [...(editingPkg.addons || [])];
                        newAddons[index].durationModifier = Number(e.target.value);
                        setEditingPkg({...editingPkg, addons: newAddons});
                      }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] w-20" />
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => setEditingPkg({...editingPkg, addons: [...(editingPkg?.addons || []), { id: `addon-${Date.now()}`, name: '', price: 0, durationModifier: 0, icon: 'Umbrella' }]})} className="self-start text-xs flex items-center gap-1 text-[#D4AF37] hover:text-white"><Plus size={14} /> Add Add-on</button>
            </div>

            <div className="flex flex-col gap-6 md:col-span-2 mt-4 border-t border-white/10 pt-6">
              <h3 className="text-lg font-serif text-[#D4AF37]">Inclusions / Exclusions</h3>
              {editingPkg?.inclusions?.map((inc: any, index: number) => (
                <div key={index} className="flex items-center gap-3 bg-black/30 p-3 rounded-lg border border-white/5">
                  <select value={inc.included ? 'true' : 'false'} onChange={(e) => {
                    const newInc = [...(editingPkg.inclusions || [])];
                    newInc[index].included = e.target.value === 'true';
                    setEditingPkg({...editingPkg, inclusions: newInc});
                  }} className="bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white focus:border-[#D4AF37]">
                    <option value="true">Included</option>
                    <option value="false">Excluded</option>
                  </select>
                  <input type="text" placeholder="Description" value={inc.text || ''} onChange={(e) => {
                    const newInc = [...(editingPkg.inclusions || [])];
                    newInc[index].text = e.target.value;
                    setEditingPkg({...editingPkg, inclusions: newInc});
                  }} className="bg-black/50 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:border-[#D4AF37] flex-1" />
                  <button onClick={() => {
                    const newInc = [...(editingPkg.inclusions || [])];
                    newInc.splice(index, 1);
                    setEditingPkg({...editingPkg, inclusions: newInc});
                  }} className="text-red-500 hover:text-red-400"><Trash2 size={14} /></button>
                </div>
              ))}
              <button onClick={() => setEditingPkg({...editingPkg, inclusions: [...(editingPkg?.inclusions || []), { text: '', included: true }]})} className="self-start text-xs flex items-center gap-1 text-[#D4AF37] hover:text-white"><Plus size={14} /> Add Item</button>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button 
              onClick={() => handleSave(editingPkg)}
              className="flex items-center gap-2 bg-[#D4AF37] text-black px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors"
            >
              <Save size={18} /> Save Package
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="bg-[#061A14] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-6 flex-1">
              <img src={pkg.image} alt={pkg.title} className="w-24 h-16 object-cover rounded-lg" />
              <div>
                <h3 className="text-xl font-serif">{pkg.title}</h3>
                <p className="text-sm text-white/50 capitalize">{pkg.category} • {pkg.baseDuration}</p>
                <p className="text-sm text-[#D4AF37] mt-1">Base: ${pkg.basePrice}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => { setEditingPkg(pkg); setIsAdding(false); }}
                className="p-2 bg-white/5 rounded-lg hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                <Pencil size={18} />
              </button>
              <button 
                onClick={() => handleDelete(pkg.id)}
                className="p-2 bg-white/5 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
        {packages.length === 0 && !isAdding && (
          <div className="text-center py-12 text-white/50">
            No modular packages found. Click "Add New Package" to create one.
          </div>
        )}
      </div>
    </div>
  );
}
