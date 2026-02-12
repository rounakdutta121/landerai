import React, { useState } from 'react';
import { Sparkles, Loader2, Download, Zap } from 'lucide-react';

interface PromptBarProps {
  onGenerate: (prompt: string) => void;
  onDownload: () => void;
  isGenerating: boolean;
}

const PromptBar: React.FC<PromptBarProps> = ({ onGenerate, onDownload, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="h-16 sm:h-16 border-b border-zinc-800 bg-black flex items-center px-3 sm:px-4 justify-between gap-2 sm:gap-4">
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
          <Zap className="text-black w-5 h-5 fill-current" />
        </div>
        <span className="text-white font-bold tracking-tight text-lg hidden lg:inline-block">LanderAI</span>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 max-w-2xl relative">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your idea..."
          className="w-full bg-zinc-900 border border-zinc-700 rounded-full py-2 px-4 sm:px-5 pr-10 sm:pr-12 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all placeholder:text-zinc-600"
        />
        <button
          type="submit"
          disabled={isGenerating || !prompt.trim()}
          className="absolute right-1 top-1 bottom-1 px-3 sm:px-4 bg-white text-black rounded-full text-[10px] sm:text-xs font-semibold hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 transition-colors flex items-center gap-1.5"
        >
          {isGenerating ? (
            <Loader2 className="w-3 h-3 sm:w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3 h-3 sm:w-3.5 h-3.5" />
          )}
          <span className="hidden xs:inline">{isGenerating ? '...' : 'Go'}</span>
        </button>
      </form>

      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
        <button
          onClick={onDownload}
          className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
          title="Download index.html"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>
    </div>
  );
};

export default PromptBar;