import React, { useState, useEffect } from 'react';
import { X, Key, ShieldCheck, AlertCircle } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveKey: (key: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, apiKey, onSaveKey }) => {
  const [inputKey, setInputKey] = useState(apiKey);

  useEffect(() => {
    setInputKey(apiKey);
  }, [apiKey]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 m-4 transform transition-all">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Key className="w-5 h-5 text-deep-500" />
            Configuration
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              DeepSeek API Key
            </label>
            <div className="relative">
              <input
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="sk-..."
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-deep-500 transition-all placeholder:text-slate-600"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                {inputKey.length > 10 ? <ShieldCheck className="w-4 h-4 text-green-500" /> : <AlertCircle className="w-4 h-4 text-slate-600" />}
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Your key is stored locally in your browser session. 
              Get one at <a href="https://platform.deepseek.com/" target="_blank" rel="noopener noreferrer" className="text-deep-400 hover:underline">platform.deepseek.com</a>.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                onSaveKey(inputKey);
                onClose();
              }}
              className="w-full bg-deep-600 hover:bg-deep-500 text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-deep-900/50"
            >
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;