import React, { useState, useRef, useEffect } from 'react';
import { chatbotResponses } from '../data/content';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: chatbotResponses.default,
      time: new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "पासवर्ड सुरक्षा",
    "फिशिंग क्या है?",
    "UPI फ्रॉड",
    "स्कैम की पहचान",
    "रिपोर्ट कैसे करें?",
    "बच्चों की सुरक्षा",
  ];

  const getBotResponse = (userMessage) => {
    const lowerMsg = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(chatbotResponses)) {
      if (key !== 'default' && lowerMsg.includes(key.toLowerCase())) {
        return response;
      }
    }

    if (lowerMsg.includes('नमस्ते') || lowerMsg.includes('हेलो') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return "🙏 नमस्ते! साइबर कवच में आपका स्वागत है।\n\nमैं आपकी साइबर सुरक्षा से जुड़े सवालों में मदद कर सकता हूं। कृपया अपना सवाल पूछें या ऊपर दिए गए विषयों में से चुनें।";
    }

    if (lowerMsg.includes('धन्यवाद') || lowerMsg.includes('शुक्रिया') || lowerMsg.includes('thanks')) {
      return "🙏 आपका धन्यवाद! साइबर सुरक्षा के बारे में जागरूकता फैलाते रहें।\n\nअगर आपका कोई और सवाल हो तो बेझिझक पूछें।";
    }

    return "🤔 मुझे इस विषय पर विशिष्ट जानकारी नहीं मिली।\n\nकृपया इन विषयों में से किसी एक के बारे में पूछें:\n• पासवर्ड सुरक्षा\n• फिशिंग\n• UPI सुरक्षा\n• स्कैम\n• साइबर क्राइम रिपोर्ट\n• बच्चों की सुरक्षा\n• WiFi सुरक्षा\n• सोशल मीडिया";
  };

  const handleSend = (text) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg = {
      type: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: getBotResponse(messageText),
        time: new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="chatbot" className="bg-gradient-to-b from-cyber-dark to-slate-900 py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-4">
            <span>🤖</span>
            <span className="text-primary-300 text-sm font-medium">AI सहायक</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            साइबर सुरक्षा{' '}
            <span className="bg-gradient-to-r from-cyber-accent to-primary-400 bg-clip-text text-transparent">
              AI चैटबॉट
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            हिंदी में अपने साइबर सुरक्षा सवाल पूछें और तुरंत जवाब पाएं
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
              🤖
            </div>
            <div>
              <h3 className="text-white font-bold">कवच AI सहायक</h3>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-primary-100 text-xs">ऑनलाइन | हिंदी में उपलब्ध</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 md:h-[450px] overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-900/50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-[fadeIn_0.3s_ease-in]`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 ${
                    msg.type === 'user'
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-br-md'
                      : 'bg-white/10 text-gray-200 border border-white/5 rounded-bl-md'
                  }`}
                >
                  <p className="text-sm md:text-base whitespace-pre-line leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.type === 'user' ? 'text-primary-200' : 'text-gray-500'} text-right`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/5 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 md:px-6 py-3 border-t border-white/5 bg-slate-900/30">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(reply)}
                  className="text-xs bg-primary-500/10 hover:bg-primary-500/20 text-primary-300 border border-primary-500/20 hover:border-primary-500/40 rounded-full px-3 py-1.5 transition-all duration-200"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="px-4 md:px-6 py-4 border-t border-white/10 bg-slate-900/50">
            <div className="flex space-x-3">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="अपना सवाल हिंदी में लिखें..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-all text-sm"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                भेजें
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chatbot;
