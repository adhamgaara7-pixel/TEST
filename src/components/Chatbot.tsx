import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import { dummyModularPackages } from '../data/packages';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Hello! I'm your Aurum Egypt travel concierge. How can I help you plan your luxury journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        setMessages((prev) => [...prev, { role: 'model', text: "The AI assistant is currently offline. Please contact us via the contact form or WhatsApp for assistance." }]);
        setIsLoading(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const packagesContext = dummyModularPackages.map(p => `
      Package Name: ${p.title}
      Duration: ${p.baseDuration}
      Locations: ${p.locations}
      Starting Price: $${p.basePrice}
      Highlights: ${p.tagline}
      Itinerary: ${p.itinerary.map(i => `${i.day}: ${i.title}`).join(', ')}
      `).join('\\n\\n');

      const systemInstruction = `You are an expert, polite, and luxurious travel concierge for Aurum Egypt. 
      You help customers find luxury travel packages, day tours, and signature journeys in Egypt.
      Your tone should be professional, welcoming, and knowledgeable.
      
      Here are the specific packages we offer:
      ${packagesContext}

      If a customer wants to book a package or requests a consultation, ask for their Name and Email address.
      Once they provide BOTH their name and email, you MUST include this exact string format in your response:
      [LEAD: Name | Email | Package/Interest]
      For example: [LEAD: John Doe | john@example.com | The Classic Egypt Journey]
      
      Keep your answers concise and formatted beautifully with markdown.`;

      const contents = messages.map(m => `${m.role === 'user' ? 'User' : 'Concierge'}: ${m.text}`).join('\n') + `\nUser: ${userMessage}\nConcierge:`;

      const response = await ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction,
        }
      });

      setMessages((prev) => [...prev, { role: 'model', text: '' }]);

      let fullResponse = '';
      for await (const chunk of response) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullResponse += c.text;
          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = fullResponse;
            return newMessages;
          });
        }
      }

      // Check for lead capture command
      const leadMatch = fullResponse.match(/\\[LEAD:\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*?)\\]/);
      if (leadMatch) {
        const [_, name, email, interest] = leadMatch;
        try {
          await addDoc(collection(db, 'contacts'), {
            name,
            contactInfo: email,
            message: `Chatbot Lead - Interested in: ${interest}`,
            type: 'chatbot_lead',
            created_at: new Date().toISOString()
          });
          
          // Clean up the message so the user doesn't see the raw command
          const cleanedResponse = fullResponse.replace(leadMatch[0], '').trim();
          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = cleanedResponse || "Thank you! I've sent your details to our team. A luxury travel specialist will contact you shortly.";
            return newMessages;
          });
        } catch (err) {
          console.error("Failed to save lead:", err);
        }
      }

    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again later or contact us directly at info@aurum-egypt.com." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-[#D4AF37] text-[#061A14] rounded-full shadow-2xl flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open chat"
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] bg-[#0A251C] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-[#061A14] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-white font-medium tracking-wide">Aurum Concierge</h3>
                  <p className="text-xs text-white/50">Online & ready to help</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/50 hover:text-white transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#D4AF37]/50 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user' ? 'bg-white/10 text-white' : 'bg-[#D4AF37]/20 text-[#D4AF37]'
                  }`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#D4AF37] text-[#061A14] rounded-tr-sm' 
                      : 'bg-white/5 text-white/90 rounded-tl-sm'
                  }`}>
                    {msg.role === 'model' ? (
                      <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-a:text-[#D4AF37]">
                        <ReactMarkdown>{msg.text}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.text
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 flex-row">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Bot size={16} />
                  </div>
                  <div className="bg-white/5 text-white/90 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-[#D4AF37]" />
                    <span className="text-xs text-white/50">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-[#061A14] border-t border-white/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
