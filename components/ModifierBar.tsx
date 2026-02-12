import React, { useState } from 'react';
import { Wand2, Layout, Type, Palette, Sparkles, Loader2 } from 'lucide-react';

interface ModifierBarProps {
  onModify: (request: string) => void;
  isGenerating: boolean;
}

const ModifierBar: React.FC<ModifierBarProps> = ({ onModify, isGenerating }) => {
  const [request, setRequest] = useState('');

  const handleAction = (action: string) => {
    if (!isGenerating) onModify(action);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (request.trim() && !isGenerating) {
      onModify(request);
      setRequest('');
    }
  };

  return (
    <div className="h-auto md:h-14 border-b border-zinc-800 bg-zinc-950 flex flex-col md:flex-row items-center px-4 py-2 md:py-0 justify-between gap-3 md:gap-4 overflow-hidden">
      {/* Quick Actions Scroll Area */}
      <div className="w-full md:w-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
        <button
          onClick={() => handleAction("Make this design look more premium with better hierarchy, spacing, and typography.")}
          className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all text-[10px] sm:text-xs font-medium"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Premium
        </button>
        <button
          onClick={() => handleAction("Add a modern FAQ section with accordion style items.")}
          className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all text-[10px] sm:text-xs font-medium"
        >
          <Type className="w-3.5 h-3.5" />
          FAQ
        </button>
        <button
          onClick={() => handleAction("Change the color scheme to a premium dark/gold theme or light/minimal theme.")}
          className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all text-[10px] sm:text-xs font-medium"
        >
          <Palette className="w-3.5 h-3.5" />
          Theme
        </button>
        <button
          onClick={() => handleAction("Refactor this code to be cleaner and more maintainable without changing the visual design.")}
          className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-all text-[10px] sm:text-xs font-medium"
        >
          <Layout className="w-3.5 h-3.5" />
          Refactor
        </button>
      </div>

      {/* Manual Modification Input - Now always visible */}
      <form onSubmit={handleSubmit} className="w-full md:flex-1 md:max-w-md relative">
        <input
          type="text"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="Edit page with AI..."
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg py-1.5 px-3 pr-10 text-xs text-white focus:outline-none focus:border-zinc-600 transition-all placeholder:text-zinc-600"
        />
        <button
          type="submit"
          disabled={isGenerating || !request.trim()}
          className="absolute right-1 top-1 bottom-1 px-2.5 text-zinc-500 hover:text-white disabled:text-zinc-700"
        >
          {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
        </button>
      </form>
    </div>
  );
};

export default ModifierBar;