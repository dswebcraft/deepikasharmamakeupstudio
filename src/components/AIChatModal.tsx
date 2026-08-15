import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, MessageCircle, Bot, User, RefreshCw, Calendar, Phone, Mic, MicOff, Volume2 } from 'lucide-react';
import { BUSINESS_WHATSAPP, BUSINESS_PHONE } from '../config/businessData';
import { playClickSound } from '../utils/soundEffects';

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose, initialQuery }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'Namaste! ❤️ Welcome to Deepika Makeup Studio & Academy. Main Deepika Beauty Assistant hoon. Aap kis event ke liye makeup or beauty service look dhundh rahe hain? (Bridal, Party, Engagement ya Academy Course?) ✨',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
    }
  }, []);

  const toggleVoiceInput = () => {
    playClickSound();
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      alert('Voice input is not supported in your browser. Please type your query.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'hi-IN'; // Hindi & Indian English friendly

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');

        setInput(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start voice recognition:', err);
      setIsListening(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      if (initialQuery && messages.length === 1) {
        handleSendMessage(initialQuery);
      }
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = textToSend || input;
    if (!queryText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          conversationHistory: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text
          }))
        })
      });

      const data = await response.json();
      const replyText = data.reply || "Aapke prashna ke liye dhanyawad! Kripya hamare WhatsApp number par directly contact karein.";

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const fallbackMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: "Namaste! Main Deepika Beauty Assistant hoon. Aap HD Bridal Makeup (₹15,000), Airbrush Bridal (₹22,000), ya Party Makeup (₹3,500) ke baare me pooch sakte hain. Booking ke liye WhatsApp par connect karein!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "Bridal HD & Airbrush package rates kya hain?",
    "Meri shaadi hai, kaunsa look best rahega?",
    "Party Makeup price & features batayein",
    "Academy Course fees aur batch details?"
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-neutral-950 border border-amber-500/40 w-full max-w-lg rounded-3xl shadow-2xl flex flex-col h-[85vh] sm:h-[650px] overflow-hidden">
        
        {/* Chat Header */}
        <div className="bg-neutral-900 p-4 border-b border-amber-500/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif font-bold text-amber-100 text-base">Deepika Beauty Assistant</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Online" />
              </div>
              <span className="text-[11px] text-neutral-400 font-light">
                Hindi / Hinglish / English Beauty Consultant
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-300 hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-neutral-950 text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-7 h-7 rounded-full bg-neutral-900 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xs shrink-0 mt-1">
                  ✨
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 rounded-2xl space-y-1 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold rounded-tr-none shadow-md'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-100 rounded-tl-none shadow-sm'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed text-xs sm:text-sm font-normal">
                  {msg.text}
                </p>

                <div className="flex items-center justify-end gap-1 text-[10px] opacity-70">
                  <span>{msg.time}</span>
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-500/40 flex items-center justify-center text-amber-300 text-xs shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-neutral-400 text-xs italic pl-9">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
              <span>Deepika AI soch rahi hai...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Pills */}
        <div className="px-3 py-2 bg-neutral-950 border-t border-neutral-800 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-[11px] whitespace-nowrap hover:border-amber-500/40 hover:text-amber-300 transition-all shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Active Listening Indicator */}
        {isListening && (
          <div className="px-4 py-2 bg-rose-950/60 border-t border-rose-500/40 text-rose-200 text-xs flex items-center justify-between shrink-0 animate-pulse">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
              <span className="font-semibold text-rose-100">Listening... Speak now in Hindi, Hinglish, or English 🎙️</span>
            </div>
            <button
              onClick={toggleVoiceInput}
              className="text-[11px] font-bold text-amber-300 underline hover:text-amber-200"
            >
              Stop Recording
            </button>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder={isListening ? "Listening to your voice..." : "Type or speak in Hindi, Hinglish, or English..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 px-4 py-2.5 rounded-full bg-neutral-950 border border-neutral-800 text-amber-100 text-xs sm:text-sm focus:border-amber-400 focus:outline-none transition-all"
          />

          {/* Voice Input Microphone Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`p-2.5 rounded-full transition-all shadow-md shrink-0 flex items-center justify-center ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-500/40'
                : 'bg-neutral-950 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 hover:border-amber-400'
            }`}
            title={isListening ? 'Stop Listening' : 'Voice Input (Talk to Deepika AI)'}
            aria-label="Voice Input"
          >
            {isListening ? <MicOff className="w-4 h-4 text-white" /> : <Mic className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || isLoading}
            className="p-2.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 hover:brightness-110 disabled:opacity-50 transition-all shadow-md shrink-0"
            title="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>

          <a
            href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent('Hello Deepika Makeup Studio, I chatted with Deepika AI and want to book an appointment.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-all shadow-md shrink-0"
            title="Book on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};

