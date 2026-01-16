import React from 'react';
import ReactMarkdown from 'react-markdown';
import { User, Bot, Copy, Check } from 'lucide-react';
import { Message, Persona } from '../types';

interface MessageBubbleProps {
  message: Message;
  persona: Persona;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, persona }) => {
  const isUser = message.role === 'user';
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-slide-up mb-6`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
          isUser 
            ? 'bg-slate-700' 
            : `bg-gradient-to-br ${persona.gradient}`
        }`}>
          {isUser ? <User className="w-5 h-5 text-slate-300" /> : <Bot className="w-5 h-5 text-white" />}
        </div>

        {/* Content Bubble */}
        <div className={`relative group p-4 rounded-2xl shadow-md overflow-hidden ${
          isUser 
            ? 'bg-deep-600 text-white rounded-tr-sm' 
            : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm'
        }`}>
           {/* Copy Button (only for assistant) */}
          {!isUser && (
            <button 
              onClick={handleCopy}
              className="absolute top-2 right-2 p-1.5 rounded bg-slate-700/50 hover:bg-slate-700 text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
              title="Copy"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </button>
          )}

          <div className={`markdown-body text-sm leading-relaxed ${isUser ? 'text-white' : 'text-slate-200'}`}>
             <ReactMarkdown 
               components={{
                 code({node, className, children, ...props}) {
                   const match = /language-(\w+)/.exec(className || '')
                   return match ? (
                     <div className="my-2 rounded-md overflow-hidden border border-slate-700/50">
                        <div className="bg-slate-900/50 px-3 py-1 text-xs text-slate-500 font-mono border-b border-slate-700/50 flex justify-between">
                            <span>{match[1]}</span>
                        </div>
                        <code className={`${className} block p-3 bg-slate-950/50 overflow-x-auto`} {...props}>
                            {children}
                        </code>
                     </div>
                   ) : (
                     <code className="bg-black/20 px-1 py-0.5 rounded font-mono text-xs" {...props}>
                       {children}
                     </code>
                   )
                 }
               }}
             >
              {message.content}
             </ReactMarkdown>
          </div>
          
          <div className={`text-[10px] mt-2 opacity-50 ${isUser ? 'text-deep-100' : 'text-slate-500'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;