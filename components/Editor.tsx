
import React from 'react';
import MonacoEditor from '@monaco-editor/react';
import { FileCode } from 'lucide-react';

interface EditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
}

const Editor: React.FC<EditorProps> = ({ code, onChange }) => {
  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      <div className="h-9 border-b border-zinc-800 flex items-center px-4 gap-2 bg-black/50">
        <FileCode className="w-4 h-4 text-zinc-500" />
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">index.html</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language="html"
          theme="vs-dark"
          value={code}
          onChange={onChange}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineHeight: 1.6,
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16 },
            fontFamily: 'Menlo, Monaco, "Courier New", monospace',
          }}
        />
      </div>
    </div>
  );
};

export default Editor;
