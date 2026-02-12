import React, { useState, useEffect } from 'react';
import { Monitor, Smartphone, Tablet, Maximize2, X, Sparkles, Brain } from 'lucide-react';

interface PreviewProps {
  code: string;
  isGenerating: boolean;
}

const MESSAGES = [
  "Reticulating splines...",
  "Contemplating the existential dread of a <div> without a parent...",
  "Teaching Tailwind how to do the salsa...",
  "Consulting the pixels on their preferred hex codes...",
  "Brewing a fresh pot of digital espresso...",
  "Aligning buttons with the galactic center...",
  "Padding the sections with pure imagination...",
  "Asking the CSS Grid if it's okay to be this flexible...",
  "Injecting 200% more 'premium' into your gradients...",
  "Refactoring the universe, one tag at a time...",
  "Convincing the footer not to be shy...",
  "Whispering sweet nothings to the DOM tree...",
  "Polishing the whitespace until it sparkles...",
  "Calculating the optimal level of minimalism...",
  "Adding a pinch of magic and a dash of salt..."
];

const LoadingAnimation = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-zinc-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-zinc-400/5 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      
      <div className="relative z-10 space-y-8 max-w-sm">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-zinc-800 to-black border border-zinc-700 flex items-center justify-center relative z-10 shadow-2xl">
              <Brain className="w-10 h-10 text-white animate-bounce" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-white text-base sm:text-lg font-medium tracking-tight h-12 flex items-center justify-center italic">
            "{MESSAGES[messageIndex]}"
          </h2>
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-zinc-600 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1 h-1 rounded-full bg-zinc-500 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1 h-1 rounded-full bg-zinc-400 animate-bounce" />
          </div>
        </div>

        <div className="pt-8">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-bold">
            The AI is architecting your vision
          </p>
        </div>
      </div>
    </div>
  );
};

const Preview: React.FC<PreviewProps> = ({ code, isGenerating }) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFullScreen, setIsFullScreen] = useState(false);

  const containerWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  const DeviceSwitcher = () => (
    <div className="flex items-center bg-zinc-800/40 border border-zinc-700/50 rounded-md p-0.5 shadow-inner">
      <button 
        onClick={() => setDevice('desktop')}
        className={`p-1 rounded transition-all ${device === 'desktop' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
        title="Desktop view"
      >
        <Monitor className="w-3.5 h-3.5" />
      </button>
      <button 
        onClick={() => setDevice('tablet')}
        className={`p-1 rounded transition-all ${device === 'tablet' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
        title="Tablet view"
      >
        <Tablet className="w-3.5 h-3.5" />
      </button>
      <button 
        onClick={() => setDevice('mobile')}
        className={`p-1 rounded transition-all ${device === 'mobile' ? 'bg-white text-black shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
        title="Mobile view"
      >
        <Smartphone className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  return (
    <div className={`flex flex-col h-full transition-all duration-300 ${isFullScreen ? 'fixed inset-0 z-[9999] bg-zinc-950' : 'bg-zinc-900'}`}>
      {/* Top Bar */}
      <div className={`h-10 border-b border-zinc-800 flex items-center px-4 justify-between backdrop-blur-md z-10 ${isFullScreen ? 'bg-black/90' : 'bg-black/80'}`}>
        <div className="flex items-center gap-4">
          {!isFullScreen && (
            <div className="hidden xs:flex items-center gap-1.5 mr-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
          )}
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-zinc-500 whitespace-nowrap">
            {isFullScreen ? 'Immersive Preview' : 'Preview'}
          </span>
          {isGenerating && (
            <div className="flex items-center gap-2 px-2 py-0.5 bg-zinc-800/50 rounded border border-zinc-700 animate-pulse">
              <Sparkles className="w-3 h-3 text-zinc-400" />
              <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-tighter hidden sm:inline">Streaming</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <DeviceSwitcher />
          
          <div className="w-px h-4 bg-zinc-800 mx-1" />

          {isFullScreen ? (
            <button 
              onClick={() => setIsFullScreen(false)}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-all flex items-center gap-2 text-xs font-medium"
              title="Close Full Screen"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          ) : (
            <button 
              onClick={() => setIsFullScreen(true)}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-all"
              title="Full Screen Mode"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Preview Area */}
      {isGenerating ? (
        <LoadingAnimation />
      ) : (
        <div className={`flex-1 p-2 sm:p-4 md:p-8 bg-zinc-950/50 overflow-auto flex items-start justify-center transition-all duration-700 animate-in fade-in slide-in-from-bottom-2`}>
          <div 
            className="h-full bg-white shadow-[0_0_80px_-15px_rgba(0,0,0,0.7)] transition-all duration-500 ease-in-out relative flex flex-col rounded-lg overflow-hidden border border-zinc-800/50 max-w-full"
            style={{ width: containerWidths[device] }}
          >
            <div className="flex-1 w-full h-full bg-white relative">
              <iframe
                key={device + isFullScreen + (isGenerating ? 'gen' : 'static')} 
                title="landing-page-preview"
                srcDoc={code}
                className="w-full h-full border-none absolute inset-0"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Preview;