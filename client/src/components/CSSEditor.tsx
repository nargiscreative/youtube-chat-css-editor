import { useState, useRef, useEffect } from 'react';
import MonacoEditor from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Upload, RotateCcw, Save } from 'lucide-react';
import { saveAs } from 'file-saver';

interface CSSEditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function CSSEditor({ value, onChange, className = '' }: CSSEditorProps) {
  const [isValidCSS, setIsValidCSS] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditorChange = (newValue: string | undefined) => {
    if (newValue !== undefined) {
      onChange(newValue);
      // Basic CSS validation
      try {
        // Simple check for unclosed braces
        const openBraces = (newValue.match(/\{/g) || []).length;
        const closeBraces = (newValue.match(/\}/g) || []).length;
        setIsValidCSS(openBraces === closeBraces);
      } catch {
        setIsValidCSS(false);
      }
    }
  };

  const handleExportCSS = () => {
    const blob = new Blob([value], { type: 'text/css' });
    saveAs(blob, 'obs-chat-styles.css');
    console.log('CSS exported successfully');
  };

  const handleImportCSS = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/css') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onChange(content);
        console.log('CSS imported successfully');
      };
      reader.readAsText(file);
    }
  };

  const handleSaveToStorage = () => {
    localStorage.setItem('obs-chat-css', value);
    console.log('CSS saved to local storage');
  };

  const handleLoadFromStorage = () => {
    const saved = localStorage.getItem('obs-chat-css');
    if (saved) {
      onChange(saved);
      console.log('CSS loaded from local storage');
    }
  };

  const handleReset = () => {
    onChange('/* Reset CSS - Add your custom styles here */');
    console.log('CSS reset to default');
  };

  return (
    <Card className={`flex flex-col h-full ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 border-b gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <h3 className="font-mono text-sm font-medium" data-testid="text-editor-title">CSS Editor</h3>
          <div className={`w-2 h-2 rounded-full ${isValidCSS ? 'bg-green-500' : 'bg-red-500'}`} 
               data-testid={`status-${isValidCSS ? 'valid' : 'invalid'}`} />
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="outline" onClick={handleImportCSS} data-testid="button-import">
            <Upload className="w-3 h-3" />
            Import
          </Button>
          <Button size="sm" variant="outline" onClick={handleExportCSS} data-testid="button-export">
            <Download className="w-3 h-3" />
            Export
          </Button>
          <Button size="sm" variant="outline" onClick={handleSaveToStorage} data-testid="button-save">
            <Save className="w-3 h-3" />
            Save
          </Button>
          <Button size="sm" variant="outline" onClick={handleLoadFromStorage} data-testid="button-load">
            Load
          </Button>
          <Button size="sm" variant="outline" onClick={handleReset} data-testid="button-reset">
            <RotateCcw className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 min-h-0">
        <MonacoEditor
          height="100%"
          language="css"
          theme="vs-dark"
          value={value}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            folding: true,
            matchBrackets: 'always',
            autoIndent: 'advanced',
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".css,text/css"
        onChange={handleFileChange}
        className="hidden"
      />
    </Card>
  );
}