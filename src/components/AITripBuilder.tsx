import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import ReactMarkdown from 'react-markdown';

let ai: GoogleGenAI | null = null;
const getAI = () => {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    }
  }
  return ai;
};

interface Message {
  role: 'user' | 'model';
  text: string;
}

const DESTINATIONS = [
  { id: 'cairo', name: 'Cairo & Pyramids', image: 'https://images.unsplash.com/photo-1539667468225-eebb663053e6?auto=format&fit=crop&w=800&q=80' },
  { id: 'luxor', name: 'Luxor & Temples', image: 'https://images.unsplash.com/photo-1600520611035-84157ad4084d?auto=format&fit=crop&w=800&q=80' },
  { id: 'aswan', name: 'Aswan & Nubia', image: 'https://images.unsplash.com/photo-1558588942-930faae5a389?auto=format&fit=crop&w=800&q=80' },
  { id: 'redsea', name: 'Red Sea', image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=800&q=80' },
];

export default function AITripBuilder() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to Aurum Egypt. I am your personal AI travel concierge. To begin crafting your bespoke journey, tell me a bit about what you're looking for, or simply select a destination from the gallery." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      try {
        const aiInstance = getAI();
        if (!aiInstance) {
          console.error("Gemini API key is missing");
          setMessages([{ role: 'model', text: "The AI Trip Builder is currently offline. Please contact us directly via WhatsApp or our contact form to build your custom itinerary." }]);
          return;
        }
        const chat = aiInstance.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: `You are an elite luxury travel concierge for "Aurum Egypt". You are chatting with a high-net-worth client to build their dream Egyptian vacation. 
            Be conversational, highly engaging, and ask ONE question at a time to narrow down their preferences (e.g., duration, travel style, who they are traveling with). 
            
            CRITICAL KNOWLEDGE: If the client mentions a honeymoon, especially if they are from the UK/England, you MUST suggest a multi-country "Egypt + Maldives" honeymoon. Explain that flights from Cairo (CAI) to the Maldives (MLE) on Emirates are incredibly affordable (around £375). This is a massive cost-saving hack that allows them to combine the rich history of Egypt with the ultimate tropical relaxation of the Maldives for a fraction of the cost of flying to the Maldives directly from the UK.
            
            Once you have enough information to propose a high-level itinerary, present it beautifully in markdown. 
            After presenting the itinerary, explicitly ask for their email address and phone number so you can "send them the proposed itinerary and have our human experts finalize the booking". 
            If they provide an email, thank them warmly and say the Aurum Egypt team will be in touch shortly. Keep responses concise and luxurious.`
          }
        });
        setChatSession(chat);
      } catch (error) {
        console.error("Failed to initialize chat", error);
      }
    };
    initChat();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string, isHiddenFromUI = false) => {
    if (!text.trim()) return;

    if (!chatSession) {
      if (!isHiddenFromUI) {
        setMessages(prev => [...prev, { role: 'user', text }]);
        setInputValue('');
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'model', text: "The AI assistant is currently offline. Please contact us directly." }]);
        }, 500);
      }
      return;
    }

    const userMessage = text;
    if (!isHiddenFromUI) {
      setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
      setInputValue('');
    }

    setIsTyping(true);

    try {
      // Check for email to capture lead
      const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
      const emailMatch = userMessage.match(emailRegex);
      
      if (emailMatch && !leadCaptured) {
        setLeadCaptured(true);
        // Save to Firebase
        await addDoc(collection(db, 'contacts'), {
          name: 'AI Chat Lead',
          contactInfo: emailMatch[0],
          message: `Lead captured from AI Chat.\n\nChat History:\n${messages.map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n')}\nUSER: ${userMessage}`,
          type: 'build_journey',
          data: JSON.stringify({ chatHistory: [...messages, { role: 'user', text: userMessage }] }),
          created_at: new Date().toISOString()
        });
      }

      const response = await chatSession.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleDestinationClick = (destName: string) => {
    if (!chatSession || isTyping) return;
    const prompt = `I am interested in including ${destName} in my itinerary.`;
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    handleSendMessage(prompt, true);
  };

  return (
    <div className="bg-[#061A14] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.05)] flex flex-col md:flex-row min-h-[600px] max-w-6xl mx-auto">
      
      {/* Left Side: Destinations Grid */}
      <div className="w-full md:w-1/2 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 bg-[#0A251C]/50 flex flex-col">
        <div className="mb-6">
          <h3 className="text-2xl font-serif text-[#D4AF37] mb-2 flex items-center gap-2">
            <Sparkles size={20} /> Build Your Journey
          </h3>
          <p className="text-white/60 text-sm leading-relaxed">
            Select destinations that inspire you, or simply start chatting with our AI concierge to craft your bespoke itinerary.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 flex-grow">
          {DESTINATIONS.map((dest) => (
            <button 
              key={dest.id}
              onClick={() => handleDestinationClick(dest.name)}
              disabled={!chatSession || isTyping}
              className="group relative rounded-xl overflow-hidden aspect-square md:aspect-auto h-full min-h-[140px] border border-white/10 hover:border-[#D4AF37]/50 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 w-full">
                <h4 className="text-white font-serif text-lg flex items-center gap-2">
                  <MapPin size={16} className="text-[#D4AF37]" /> {dest.name}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Side: Chat Interface */}
      <div className="w-full md:w-1/2 flex flex-col bg-[#061A14] h-[500px] md:h-[600px]">
        {/* Chat Messages */}
        <div ref={chatContainerRef} className="flex-grow p-6 overflow-y-auto hide-scrollbar flex flex-col gap-6">
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-[#D4AF37] text-black rounded-tr-sm' 
                  : 'bg-white/5 border border-white/10 text-white/90 rounded-tl-sm prose prose-invert prose-p:leading-relaxed prose-a:text-[#D4AF37] prose-strong:text-[#D4AF37]'
              }`}>
                {msg.role === 'user' ? (
                  <p>{msg.text}</p>
                ) : (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-4 flex items-center gap-3">
                <Loader2 size={16} className="text-[#D4AF37] animate-spin" />
                <span className="text-white/50 text-sm italic">Concierge is typing...</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
            className="relative flex items-center"
          >
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={chatSession ? "E.g., I want a 10-day luxury honeymoon..." : "Connecting to concierge..."}
              className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors disabled:opacity-50"
              disabled={!chatSession || isTyping}
            />
            <button 
              type="submit"
              disabled={!chatSession || !inputValue.trim() || isTyping}
              className="absolute right-2 w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} className="ml-1" />
            </button>
          </form>
          <div className="mt-3 text-center flex items-center justify-center gap-1 text-white/40 text-xs font-medium">
            <Sparkles size={12} className="text-[#D4AF37]" /> Powered by Google Gemini AI
          </div>
        </div>
      </div>

    </div>
  );
}
