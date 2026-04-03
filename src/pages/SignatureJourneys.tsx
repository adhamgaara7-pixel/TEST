import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Users, Languages, Plane, Landmark, Utensils, UserCheck, Ticket, ChevronDown, Check, X as XIcon, Car, Ship, Calendar, Hotel, Umbrella, Gem, Home, Camera } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import CheckoutModal from '../components/CheckoutModal';
import { ModularPackage, dummyModularPackages } from '../data/packages';

const iconMap: Record<string, any> = {
  UserCheck, Ship, Ticket, Car, Hotel, Umbrella, Landmark, Plane, Gem, Utensils, Languages, MapPin, Home, Camera
};

const getIcon = (iconName: string | any) => {
  if (typeof iconName === 'string' && iconMap[iconName]) {
    return iconMap[iconName];
  }
  return iconName || Check; // fallback
};

export default function SignatureJourneys() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedPkg, setExpandedPkg] = useState<string | null>(null);
  const [packages, setPackages] = useState<ModularPackage[]>([]);
  const [checkoutPkg, setCheckoutPkg] = useState<{pkg: ModularPackage, total: number} | null>(null);
  
  // State for modular selections
  const [selectedTiers, setSelectedTiers] = useState<Record<string, string>>({});
  const [selectedAddons, setSelectedAddons] = useState<Record<string, string[]>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'packages'));
      const pkgs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ModularPackage));
      
      // If no packages in DB, use dummy data for now
      const finalPkgs = pkgs.length > 0 ? pkgs : dummyModularPackages;
      setPackages(finalPkgs);

      // Initialize default tiers
      const initialTiers: Record<string, string> = {};
      const initialAddons: Record<string, string[]> = {};
      finalPkgs.forEach(pkg => {
        if (pkg.tiers && pkg.tiers.length > 0) {
          initialTiers[pkg.id] = pkg.tiers[0].id;
        }
        initialAddons[pkg.id] = [];
      });
      setSelectedTiers(initialTiers);
      setSelectedAddons(initialAddons);
    } catch (error) {
      console.error("Error fetching packages:", error);
      // Fallback to dummy data
      setPackages(dummyModularPackages);
    }
  };

  const filteredPackages = activeFilter === 'all' 
    ? packages 
    : packages.filter(p => p.category === activeFilter);

  const toggleDetail = (id: string) => {
    setExpandedPkg(expandedPkg === id ? null : id);
  };

  const handleTierChange = (pkgId: string, tierId: string) => {
    setSelectedTiers(prev => ({ ...prev, [pkgId]: tierId }));
  };

  const toggleAddon = (pkgId: string, addonId: string) => {
    setSelectedAddons(prev => {
      const current = prev[pkgId] || [];
      if (current.includes(addonId)) {
        return { ...prev, [pkgId]: current.filter(id => id !== addonId) };
      } else {
        return { ...prev, [pkgId]: [...current, addonId] };
      }
    });
  };

  const calculateTotal = (pkg: ModularPackage) => {
    let total = pkg.basePrice;
    
    // Add tier modifier
    const selectedTierId = selectedTiers[pkg.id];
    const tier = pkg.tiers.find(t => t.id === selectedTierId);
    if (tier) total += tier.priceModifier;

    // Add addons
    const pkgAddons = selectedAddons[pkg.id] || [];
    pkgAddons.forEach(addonId => {
      const addon = pkg.addons.find(a => a.id === addonId);
      if (addon) total += addon.price;
    });

    return total;
  };

  const calculateDuration = (pkg: ModularPackage) => {
    let days = pkg.baseDays;
    const pkgAddons = selectedAddons[pkg.id] || [];
    pkgAddons.forEach(addonId => {
      const addon = pkg.addons.find(a => a.id === addonId);
      if (addon) days += addon.durationModifier;
    });
    return `${days} Days / ${days - 1} Nights`;
  };

  return (
    <div className="min-h-screen bg-[#060606] text-white font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center px-5 pt-32 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1920&auto=format&fit=crop&q=80')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-[#060606]/95"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mb-7"></div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl lg:text-[5rem] font-light text-[#e8e4dc] leading-[1.1] mb-5"
          >
            Private Egypt,<br/>
            <em className="text-[#C9A84C] not-italic italic">Exactly as You Wish</em>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[0.85rem] text-[#b8b8b8] tracking-[1.5px] leading-[1.9] mb-8"
          >
            Build your perfect journey. Select your base route, choose your hotel tier,<br/>
            and add extensions like the Red Sea or VIP access.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a 
              href="/AURUM_EGYPT_Package_Library_2026.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-transparent border border-[#C9A84C] text-[#C9A84C] font-sans text-[0.65rem] tracking-[2px] uppercase hover:bg-[#C9A84C] hover:text-[#060606] transition-colors"
            >
              <Ticket size={14} />
              Download 2026 Brochure
            </a>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <nav className="sticky top-[72px] z-40 bg-[#0c0c0c]/95 backdrop-blur-xl border-b border-white/5 flex justify-center overflow-x-auto hide-scrollbar">
        {[
          { id: 'all', label: 'All Master Journeys' },
          { id: 'classic', label: 'Classic Routes' },
          { id: 'grand', label: 'Grand Routes' },
          { id: 'luxury', label: 'Ultra Luxury' },
          { id: 'daytrip', label: 'Day Trips & Excursions' }
        ].map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-6 py-4 bg-transparent border-b-2 text-[0.68rem] tracking-[2px] uppercase whitespace-nowrap transition-colors duration-300 ${
              activeFilter === filter.id 
                ? 'text-[#C9A84C] border-[#C9A84C]' 
                : 'text-[#777] border-transparent hover:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </nav>

      <div className="pb-24 pt-12">
        <div className="px-6 md:px-12 lg:px-20 flex flex-col gap-12">
          {filteredPackages.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#777] text-sm tracking-widest uppercase">No journeys found for this category.</p>
            </div>
          ) : (
            filteredPackages.map(pkg => {
              const currentTotal = calculateTotal(pkg);
            const currentDuration = calculateDuration(pkg);
            const activeTier = pkg.tiers.find(t => t.id === selectedTiers[pkg.id]) || pkg.tiers[0];

            return (
              <div 
                key={pkg.id} 
                className={`bg-[#111] border transition-colors duration-300 overflow-hidden ${
                  pkg.ribbon ? 'border-[#C9A84C]/30' : 'border-white/5 hover:border-[#C9A84C]/35'
                }`}
              >
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] min-h-[280px]">
                  {/* Image */}
                  <div className="relative overflow-hidden min-h-[220px] lg:min-h-[100%] group">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {pkg.ribbon && (
                      <div className="absolute top-5 left-0 bg-[#C9A84C] text-[#060606] text-[0.6rem] font-bold tracking-[2px] uppercase py-1.5 pl-3 pr-4" style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%)' }}>
                        {pkg.ribbon}
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4 bg-[#060606]/85 border border-[#C9A84C]/35 px-3.5 py-1.5 text-[0.65rem] text-[#C9A84C] tracking-[1.5px] uppercase flex items-center gap-2">
                      <Calendar size={12} />
                      {currentDuration}
                    </div>
                  </div>

                  {/* Summary & Modular Controls */}
                  <div className="p-6 md:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-5 mb-3.5">
                        <span className="text-[0.65rem] text-[#777] tracking-[1.5px] uppercase flex items-center gap-1.5">
                          <MapPin size={10} className="text-[#C9A84C]" /> {pkg.locations}
                        </span>
                        <span className="text-[0.65rem] text-[#777] tracking-[1.5px] uppercase flex items-center gap-1.5">
                          <Users size={10} className="text-[#C9A84C]" /> {pkg.groupSize}
                        </span>
                      </div>
                      
                      <h3 className="font-serif text-2xl md:text-3xl lg:text-[2.4rem] font-light text-[#e8e4dc] mb-2 leading-[1.15]">
                        {pkg.title}
                      </h3>
                      <p className="text-[0.78rem] text-[#777] leading-[1.7] mb-6">
                        {pkg.tagline}
                      </p>

                      {/* Modular Builder Section */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        {/* Tiers */}
                        <div>
                          <h4 className="text-[0.6rem] text-[#C9A84C] tracking-[2px] uppercase mb-3">1. Select Hotel Tier</h4>
                          <div className="flex flex-col gap-2.5">
                            {pkg.tiers.map(tier => (
                              <label 
                                key={tier.id} 
                                onClick={() => handleTierChange(pkg.id, tier.id)}
                                className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${
                                  selectedTiers[pkg.id] === tier.id 
                                    ? 'border-[#C9A84C] bg-[#C9A84C]/5' 
                                    : 'border-white/10 hover:border-white/30'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`w-3 h-3 rounded-full border flex items-center justify-center ${
                                    selectedTiers[pkg.id] === tier.id ? 'border-[#C9A84C]' : 'border-white/30'
                                  }`}>
                                    {selectedTiers[pkg.id] === tier.id && <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full"></div>}
                                  </div>
                                  <span className="text-[0.75rem] text-[#e8e4dc]">{tier.name}</span>
                                </div>
                                <span className="text-[0.7rem] text-[#777]">
                                  {tier.priceModifier === 0 ? 'Base' : `+$${tier.priceModifier}`}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Add-ons */}
                        <div>
                          <h4 className="text-[0.6rem] text-[#C9A84C] tracking-[2px] uppercase mb-3">2. Add Extensions</h4>
                          <div className="flex flex-col gap-2.5">
                            {pkg.addons.map(addon => {
                              const isSelected = (selectedAddons[pkg.id] || []).includes(addon.id);
                              return (
                                <label 
                                  key={addon.id} 
                                  onClick={() => toggleAddon(pkg.id, addon.id)}
                                  className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${
                                    isSelected 
                                      ? 'border-[#C9A84C] bg-[#C9A84C]/5' 
                                      : 'border-white/10 hover:border-white/30'
                                  }`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 border flex items-center justify-center ${
                                      isSelected ? 'border-[#C9A84C] bg-[#C9A84C]' : 'border-white/30'
                                    }`}>
                                      {isSelected && <Check size={10} className="text-black" />}
                                    </div>
                                    <span className="text-[0.75rem] text-[#e8e4dc] flex items-center gap-2">
                                      {(() => {
                                        const IconComponent = getIcon(addon.icon);
                                        return <IconComponent size={12} className="text-[#C9A84C]" />;
                                      })()}
                                      {addon.name}
                                    </span>
                                  </div>
                                  <span className="text-[0.7rem] text-[#777]">
                                    +${addon.price}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pt-6 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[0.65rem] text-[#777] tracking-[1.5px] uppercase mb-1">Total Price</span>
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-4xl md:text-[2.8rem] text-[#C9A84C] font-medium leading-none">
                            ${currentTotal}
                          </span>
                          <span className="text-[0.7rem] text-[#777]">per person</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        <button 
                          onClick={() => toggleDetail(pkg.id)}
                          className="px-6 py-3 border border-[#C9A84C]/35 text-[#C9A84C] bg-transparent font-sans text-[0.65rem] tracking-[2px] uppercase hover:border-[#C9A84C] hover:bg-[#C9A84C]/20 transition-colors flex items-center gap-2"
                        >
                          View Details 
                          <ChevronDown size={14} className={`transition-transform duration-300 ${expandedPkg === pkg.id ? 'rotate-180' : ''}`} />
                        </button>
                        <button 
                          onClick={() => setCheckoutPkg({ pkg, total: currentTotal })}
                          className="px-8 py-3 bg-[#C9A84C] text-[#060606] font-sans text-[0.65rem] tracking-[2px] uppercase font-semibold hover:bg-[#e8e4dc] transition-colors"
                        >
                          Book & Pay Securely
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable Details */}
                <AnimatePresence>
                  {expandedPkg === pkg.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-t border-white/5 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-3">
                        {/* Itinerary */}
                        <div className="p-7 md:p-10 lg:border-r border-white/5 border-b lg:border-b-0">
                          <h4 className="font-serif text-[1.3rem] text-[#C9A84C] mb-6 tracking-[1px]">Base Itinerary</h4>
                          <div className="flex flex-col">
                            {pkg.itinerary.map((day, i) => (
                              <div key={i} className="flex gap-4 mb-0">
                                <div className="flex flex-col items-center">
                                  <div className="w-2.5 h-2.5 rounded-full bg-[#C9A84C] shrink-0 mt-1.5"></div>
                                  {i !== pkg.itinerary.length - 1 && (
                                    <div className="w-px flex-1 bg-[#C9A84C]/35 min-h-[20px] my-1"></div>
                                  )}
                                </div>
                                <div className="pb-5 flex-1">
                                  <div className="text-[0.6rem] text-[#C9A84C] tracking-[2px] uppercase mb-1">{day.day}</div>
                                  <div className="font-serif text-base text-[#e8e4dc] mb-1.5 font-medium">{day.title}</div>
                                  <div className="text-[0.75rem] text-[#777] leading-[1.8]">{day.activities}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Inclusions & Hotels */}
                        <div className="p-7 md:p-10 lg:border-r border-white/5 border-b lg:border-b-0">
                          <h4 className="font-serif text-[1.3rem] text-[#C9A84C] mb-6 tracking-[1px]">Included / Excluded</h4>
                          <ul className="flex flex-col mb-8">
                            {pkg.inclusions.map((inc, i) => (
                              <li key={i} className="flex gap-2.5 py-2 text-[0.78rem] text-[#b8b8b8] border-b border-white/5 last:border-0 leading-[1.5]">
                                {inc.included ? (
                                  <Check size={12} className="text-[#6dbf8a] shrink-0 mt-1" />
                                ) : (
                                  <XIcon size={12} className="text-[#c97070] shrink-0 mt-1" />
                                )}
                                {inc.text}
                              </li>
                            ))}
                          </ul>

                          <h4 className="font-serif text-[1.3rem] text-[#C9A84C] mb-4 tracking-[1px]">Selected Hotels</h4>
                          <div className="bg-[#141414] border border-white/10 p-5">
                            <span className="text-[0.65rem] text-[#C9A84C] tracking-[2px] uppercase mb-3 block">
                              {activeTier?.name} Tier
                            </span>
                            {activeTier?.hotels.map((hotel, i) => {
                              const IconComponent = getIcon(hotel.icon);
                              return (
                                <div key={i} className="flex gap-3 items-start py-2.5 border-b border-white/5 last:border-0 text-[0.75rem] text-[#e8e4dc]">
                                  <IconComponent size={14} className="text-[#C9A84C] shrink-0 mt-0.5" />
                                  {hotel.text}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Policies */}
                        <div className="p-7 md:p-10">
                          <h4 className="font-serif text-[1.3rem] text-[#C9A84C] mb-6 tracking-[1px]">Policies</h4>
                          
                          <div className="mb-6">
                            <h5 className="text-[0.6rem] text-[#C9A84C] tracking-[2px] uppercase mb-2.5">Payment & Deposit</h5>
                            <p className="text-[0.75rem] text-[#b8b8b8] leading-[1.8]">{pkg.depositPolicy}</p>
                          </div>
                          
                          <div>
                            <h5 className="text-[0.6rem] text-[#C9A84C] tracking-[2px] uppercase mb-2.5">Cancellation</h5>
                            <p className="text-[0.75rem] text-[#b8b8b8] leading-[1.8]">{pkg.cancelPolicy}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }))}
        </div>
      </div>

      {checkoutPkg && (
        <CheckoutModal 
          isOpen={!!checkoutPkg}
          onClose={() => setCheckoutPkg(null)}
          packageDetails={{
            title: checkoutPkg.pkg.title,
            tier: checkoutPkg.pkg.tiers.find(t => t.id === selectedTiers[checkoutPkg.pkg.id])?.name || '',
            addons: (selectedAddons[checkoutPkg.pkg.id] || []).map(id => checkoutPkg.pkg.addons.find(a => a.id === id)?.name).join(', ')
          }}
          totalPrice={checkoutPkg.total}
        />
      )}
    </div>
  );
}
