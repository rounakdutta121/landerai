import React, { useState } from 'react';
import PromptBar from './components/PromptBar';
import ModifierBar from './components/ModifierBar';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { streamLandingPage, streamEditLandingPage } from './services/geminiService';
import { DEFAULT_HTML } from './constants';
import { GenerationState } from './types';
import { AlertCircle, X, Code, Eye } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    code: DEFAULT_HTML,
    error: null,
  });

  // Toggle between Editor and Preview on mobile
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('preview');

  const sanitizeStreamedCode = (rawCode: string): string => {
    return rawCode
      .replace(/^```html\n?/, '')
      .replace(/^```\n?/, '')
      .replace(/\n?```$/, '')
      .trim();
  };

  const handleStream = async (streamPromise: Promise<any>) => {
    setState(prev => ({ 
      ...prev, 
      isGenerating: true, 
      error: null,
    }));

    let accumulatedCode = '';

    try {
      const responseStream = await streamPromise;
      
      for await (const chunk of responseStream) {
        const textChunk = chunk.text;
        if (textChunk) {
          accumulatedCode += textChunk;
          const cleanCode = sanitizeStreamedCode(accumulatedCode);
          setState(prev => ({
            ...prev,
            code: cleanCode
          }));
        }
      }

      setState(prev => ({ ...prev, isGenerating: false }));
    } catch (error: any) {
      console.error("Stream execution error:", error);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: error.message || "An unexpected error occurred during streaming",
      }));
    }
  };

  const handleGenerate = (prompt: string) => {
    setState(prev => ({ ...prev, code: '' })); 
    handleStream(streamLandingPage(prompt));
    if (window.innerWidth < 768) setActiveTab('preview');
  };

  const handleModify = (request: string) => {
    handleStream(streamEditLandingPage(state.code, request));
  };

  const handleCodeChange = (value: string | undefined) => {
    if (value !== undefined) {
      setState(prev => ({ ...prev, code: value }));
    }
  };

  const handleDownload = () => {
    const blob = new Blob([state.code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden select-none">
      <PromptBar 
        onGenerate={handleGenerate} 
        onDownload={handleDownload}
        isGenerating={state.isGenerating} 
      />

      <ModifierBar 
        onModify={handleModify}
        isGenerating={state.isGenerating}
      />

      {state.error && (
        <div className="bg-red-500/10 border-b border-red-500/20 px-4 py-2 flex items-center justify-between animate-in fade-in slide-in-from-top-4 relative z-50">
          <div className="flex items-center gap-2 text-red-400 text-xs font-medium">
            <AlertCircle className="w-4 h-4" />
            <span className="truncate max-w-[200px] sm:max-w-none">{state.error}</span>
          </div>
          <button 
            onClick={() => setState(prev => ({ ...prev, error: null }))}
            className="text-red-400 hover:text-red-300 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden border-b border-zinc-800 bg-zinc-950 px-2 py-1.5 gap-2">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
            activeTab === 'preview' ? 'bg-zinc-800 text-white' : 'text-zinc-500'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </button>
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
            activeTab === 'editor' ? 'bg-zinc-800 text-white' : 'text-zinc-500'
          }`}
        >
          <Code className="w-3.5 h-3.5" />
          Code
        </button>
      </div>

      <main className="flex-1 flex overflow-hidden relative">
        {/* Left: Editor (Visible on MD+, or if Active on Mobile) */}
        <div className={`
          ${activeTab === 'editor' ? 'flex' : 'hidden md:flex'} 
          w-full md:w-1/2 border-r border-zinc-800 overflow-hidden flex-col
        `}>
          <Editor code={state.code} onChange={handleCodeChange} />
        </div>

        {/* Right: Preview (Visible on MD+, or if Active on Mobile) */}
        <div className={`
          ${activeTab === 'preview' ? 'flex' : 'hidden md:flex'} 
          flex-1 md:w-1/2 overflow-hidden flex-col
        `}>
          <Preview code={state.code} isGenerating={state.isGenerating} />
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="h-7 sm:h-6 bg-zinc-950 border-t border-zinc-900 flex items-center px-3 justify-between transition-all">
        <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <div className={`w-2 h-2 rounded-full ${state.isGenerating ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`} />
            <span className="text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-widest font-bold whitespace-nowrap">
              {state.isGenerating ? 'AI ARCHITECTING...' : 'OPERATIONAL'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-zinc-600">
          <span className="text-[9px] sm:text-[10px] font-medium tracking-tighter uppercase hidden xs:inline">MODIFICATION MODE</span>
          <span className="text-[10px] text-zinc-800 hidden xs:inline">|</span>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-tight uppercase whitespace-nowrap">Gemini Flash Lite</span>
        </div>
      </footer>
    </div>
  );
};

export default App;