import React from 'react';
import { Brain, Code, PenTool, Languages, Terminal, Stethoscope, MessageSquarePlus } from 'lucide-react';
import { PERSONAS } from '../constants';
import { Persona } from '../types';

interface SidebarProps {
  currentPersona: Persona;
  onSelectPersona: (persona: Persona) => void;
  onNewChat: () => void;
  // FIX: Removed onOpenSettings prop
  isMobileOpen: boolean;
}

const IconMap = {
  Brain, Code, PenTool, Languages, Terminal, Stethoscope
};

const Sidebar: React.FC<SidebarProps> = ({ currentPersona, onSelectPersona, onNewChat, isMobileOpen }) => {
  return (
    <div className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
            <Brain className="w-6 h-6 text-blue-400" />
            {/* FIX: Updated Title */}
            Gemini Chat
          </h1>
        </div>

        {/* Action Button */}
        <div className="p-4">
          <button
            onClick={onNewChat}
            className="w-full flex items-center justify-center gap-2 bg-deep-600 hover:bg-deep-500 text-white py-3 px-4 rounded-lg font-medium transition-all shadow-lg shadow-deep-900/50"
          >
            <MessageSquarePlus className="w-5 h-5" />
            New Chat
          </button>
        </div>

        {/* Personas List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Select Persona
          </div>
          {PERSONAS.map((persona) => {
            const Icon = IconMap[persona.iconName];
            const isActive = currentPersona.id === persona.id;
            return (
              <button
                key={persona.id}
                onClick={() => onSelectPersona(persona)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left group ${
                  isActive 
                    ? 'bg-slate-800 border border-slate-700/50 text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <div className={`p-2 rounded-lg bg-gradient-to-br ${persona.gradient} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-sm">{persona.name}</div>
                  <div className="text-xs text-slate-500 truncate max-w-[140px] opacity-80">
                    {persona.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* FIX: Removed Footer with Settings button */}
      </div>
    </div>
  );
};

export default Sidebar;