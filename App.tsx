import React, { useState, useEffect, useRef } from 'react';
import { Send, Menu, Loader2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import MessageBubble from './components/MessageBubble';
import { Message, Persona } from './types';
import { PERSONAS } from './constants';
import { streamCompletion } from './services/deepseekService';

const App: React.FC = () => {
  // State
  // FIX: Removed manual API key management (import.meta.env error fix and GenAI guidelines compliance)
  
  const [currentPersona, setCurrentPersona] = useState<Persona>(PERSONAS[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle auto-resize of textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [inputValue]);

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'init',
        role: 'assistant',
        content: `Hello! I'm your ${currentPersona.name}. ${currentPersona.description} How can I help you today?`,
        timestamp: Date.now()
      }]);
    }
  }, [currentPersona, messages.length]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    // FIX: Removed API key check as it's handled by environment variable

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    setIsLoading(true);

    // Placeholder for assistant message
    const assistantMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      content: '', // Start empty
      timestamp: Date.now()
    }]);

    // FIX: Call streamCompletion without apiKey argument
    await streamCompletion(
      [...messages, userMsg], // Send history
      currentPersona.systemPrompt,
      {
        onChunk: (chunk) => {
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMsgId 
              ? { ...msg, content: msg.content + chunk }
              : msg
          ));
        },
        onComplete: () => {
          setIsLoading(false);
        },
        onError: (error) => {
          console.error(error);
          setIsLoading(false);
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMsgId 
              ? { ...msg, content: msg.content + "\n\n*[Error: " + error.message + "]*", isError: true }
              : msg
          ));
        }
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        currentPersona={currentPersona}
        onSelectPersona={(p) => {
          setCurrentPersona(p);
          handleNewChat();
        }}
        onNewChat={handleNewChat}
        // FIX: Removed onOpenSettings prop
        isMobileOpen={isSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
        
        {/* Top Bar */}
        <header className="h-16 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${currentPersona.gradient}`} />
              <h2 className="font-semibold text-lg">{currentPersona.name}</h2>
            </div>
          </div>
          
          {/* FIX: Removed API Key settings button */}
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-3xl mx-auto min-h-full flex flex-col">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} persona={currentPersona} />
            ))}
            
            {/* Loading Indicator */}
            {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
              <div className="flex gap-2 items-center text-slate-500 ml-12 mb-4 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} className="h-4" />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/90 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto relative">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Message ${currentPersona.name}...`}
              disabled={isLoading}
              rows={1}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-5 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-deep-500/50 focus:border-deep-500 transition-all resize-none text-slate-200 placeholder:text-slate-500 disabled:opacity-50 disabled:cursor-not-allowed max-h-[150px] shadow-lg"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="absolute right-2 bottom-2.5 p-2 bg-deep-600 hover:bg-deep-500 text-white rounded-xl disabled:bg-slate-800 disabled:text-slate-600 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-deep-900/20"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-center mt-2">
             <p className="text-[10px] text-slate-600">Gemini AI can make mistakes. Verify important information.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;