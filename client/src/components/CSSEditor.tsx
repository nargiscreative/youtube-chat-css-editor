import { useState, useRef, useEffect } from 'react';
import MonacoEditor from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Download, Upload, RotateCcw, Save, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { saveAs } from 'file-saver';
import TemplateSelector from './TemplateSelector';

interface CSSError {
  line: number;
  message: string;
  type: 'error' | 'warning';
  suggestion?: string;
}

interface CSSValidationResult {
  isValid: boolean;
  errors: CSSError[];
  warnings: CSSError[];
}

interface CSSEditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function CSSEditor({ value, onChange, className = '' }: CSSEditorProps) {
  const [validationResult, setValidationResult] = useState<CSSValidationResult>({
    isValid: true,
    errors: [],
    warnings: []
  });
  const [showValidation, setShowValidation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const validateCSS = (cssContent: string): CSSValidationResult => {
    const errors: CSSError[] = [];
    const warnings: CSSError[] = [];
    
    const lines = cssContent.split('\n');
    
    // Track braces
    let braceCount = 0;
    let inComment = false;
    
    lines.forEach((line, lineIndex) => {
      const lineNum = lineIndex + 1;
      const trimmedLine = line.trim();
      
      // Skip empty lines
      if (!trimmedLine) return;
      
      // Handle comments
      if (trimmedLine.includes('/*')) {
        inComment = true;
      }
      if (trimmedLine.includes('*/')) {
        inComment = false;
        return;
      }
      if (inComment) return;
      
      // Count braces
      const openBraces = (line.match(/\{/g) || []).length;
      const closeBraces = (line.match(/\}/g) || []).length;
      braceCount += openBraces - closeBraces;
      
      // Check for common CSS errors
      
      // Missing semicolon (basic check)
      if (trimmedLine.includes(':') && !trimmedLine.endsWith(';') && 
          !trimmedLine.endsWith('{') && !trimmedLine.endsWith('}') &&
          !trimmedLine.startsWith('@') && !trimmedLine.includes('/*')) {
        warnings.push({
          line: lineNum,
          message: 'Missing semicolon at end of declaration',
          type: 'warning',
          suggestion: `Add a semicolon at the end: ${trimmedLine};`
        });
      }
      
      // Invalid property format
      if (trimmedLine.includes(':') && !trimmedLine.startsWith('@')) {
        const parts = trimmedLine.split(':');
        if (parts.length >= 2) {
          const property = parts[0].trim();
          const value = parts.slice(1).join(':').trim();
          
          // Check for invalid characters in property names
          if (property && !/^[a-zA-Z-]+$/.test(property.replace(/^-+/, ''))) {
            errors.push({
              line: lineNum,
              message: `Invalid property name: ${property}`,
              type: 'error',
              suggestion: 'Property names should only contain letters and hyphens'
            });
          }
          
          // Check for empty values
          if (!value.replace(/[;}]/g, '').trim()) {
            warnings.push({
              line: lineNum,
              message: 'Empty property value',
              type: 'warning'
            });
          }
        }
      }
      
      // Check for unclosed strings
      const quotes = (line.match(/"/g) || []).length;
      const singleQuotes = (line.match(/'/g) || []).length;
      if (quotes % 2 !== 0 || singleQuotes % 2 !== 0) {
        errors.push({
          line: lineNum,
          message: 'Unclosed string literal',
          type: 'error',
          suggestion: 'Make sure all quotes are properly closed'
        });
      }
      
      // Check for invalid selectors
      if (trimmedLine.endsWith('{') && !trimmedLine.startsWith('@')) {
        const selector = trimmedLine.slice(0, -1).trim();
        if (selector && selector.includes('..')) {
          warnings.push({
            line: lineNum,
            message: 'Double dots in selector might be unintentional',
            type: 'warning',
            suggestion: 'Check if you meant to use a single dot for class selectors'
          });
        }
      }
    });
    
    // Check for unmatched braces
    if (braceCount !== 0) {
      errors.push({
        line: lines.length,
        message: `Unmatched braces: ${braceCount > 0 ? 'missing closing brace(s)' : 'extra closing brace(s)'}`,
        type: 'error',
        suggestion: braceCount > 0 ? 'Add missing closing braces }' : 'Remove extra closing braces'
      });
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  };

  const handleEditorChange = (newValue: string | undefined) => {
    if (newValue !== undefined) {
      onChange(newValue);
      const result = validateCSS(newValue);
      setValidationResult(result);
      setShowValidation(result.errors.length > 0 || result.warnings.length > 0);
      console.log('CSS content updated, lines:', newValue.split('\n').length);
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
        // Update validation immediately
        const result = validateCSS(content);
        setValidationResult(result);
        setShowValidation(result.errors.length > 0 || result.warnings.length > 0);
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
      // Update validation immediately
      const result = validateCSS(saved);
      setValidationResult(result);
      setShowValidation(result.errors.length > 0 || result.warnings.length > 0);
      console.log('CSS loaded from local storage');
    }
  };

  const handleReset = () => {
    const resetCSS = `/* OBS YouTube Chat - Minimal Base Styles */
/* Add your custom styles here */

:root {
  --white: #FFFFFF;
  --text-color: #FFFFFF;
  --bg-color: rgba(0, 0, 0, 0.1);
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Arial', sans-serif;
  font-size: 18px;
  color: var(--text-color);
  width: 100%;
  height: 100%;
  overflow: hidden;
}

#items.yt-live-chat-item-list-renderer {
  height: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

yt-live-chat-text-message-renderer {
  margin-bottom: 8px;
}

yt-live-chat-text-message-renderer #content {
  background: var(--bg-color) !important;
  padding: 8px 12px;
  border-radius: 4px;
  margin: 4px 0;
}

yt-live-chat-text-message-renderer #author-name {
  color: var(--text-color);
  font-weight: bold;
  margin-right: 8px;
}

#message {
  color: var(--text-color);
}

/* Role-specific styles */
yt-live-chat-text-message-renderer[author-type="member"] #author-name {
  color: #00FF00;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #author-name {
  color: #5E84F1;
}

yt-live-chat-text-message-renderer[author-type="owner"] #author-name {
  color: #FFD700;
}`;
    onChange(resetCSS);
    // Clear validation immediately
    const result = validateCSS(resetCSS);
    setValidationResult(result);
    setShowValidation(result.errors.length > 0 || result.warnings.length > 0);
    console.log('CSS reset to minimal working styles');
  };

  return (
    <Card className={`flex flex-col h-full ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 border-b gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <h3 className="font-mono text-sm font-medium" data-testid="text-editor-title">CSS Editor</h3>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              validationResult.isValid 
                ? 'bg-green-500' 
                : validationResult.errors.length > 0 
                ? 'bg-red-500' 
                : 'bg-yellow-500'
            }`} data-testid={`status-${validationResult.isValid ? 'valid' : 'invalid'}`} />
            {validationResult.errors.length > 0 && (
              <Badge variant="destructive" className="text-xs">
                {validationResult.errors.length} error{validationResult.errors.length !== 1 ? 's' : ''}
              </Badge>
            )}
            {validationResult.warnings.length > 0 && (
              <Badge variant="outline" className="text-xs border-yellow-500 text-yellow-600">
                {validationResult.warnings.length} warning{validationResult.warnings.length !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <TemplateSelector onTemplateApply={onChange} />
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
      
      {/* Validation Results */}
      {showValidation && (validationResult.errors.length > 0 || validationResult.warnings.length > 0) && (
        <div className="border-b max-h-32 overflow-y-auto">
          <div className="p-2 space-y-2">
            {validationResult.errors.map((error, index) => (
              <Alert key={`error-${index}`} variant="destructive" className="py-2">
                <AlertCircle className="h-3 w-3" />
                <AlertDescription className="text-xs">
                  <strong>Line {error.line}:</strong> {error.message}
                  {error.suggestion && (
                    <div className="text-muted-foreground mt-1">💡 {error.suggestion}</div>
                  )}
                </AlertDescription>
              </Alert>
            ))}
            {validationResult.warnings.map((warning, index) => (
              <Alert key={`warning-${index}`} className="py-2 border-yellow-500">
                <AlertTriangle className="h-3 w-3 text-yellow-600" />
                <AlertDescription className="text-xs">
                  <strong>Line {warning.line}:</strong> {warning.message}
                  {warning.suggestion && (
                    <div className="text-muted-foreground mt-1">💡 {warning.suggestion}</div>
                  )}
                </AlertDescription>
              </Alert>
            ))}
            <div className="flex justify-end">
              <Button 
                size="sm" 
                variant="ghost" 
                onClick={() => setShowValidation(false)}
                className="text-xs"
                data-testid="button-hide-validation"
              >
                Hide
              </Button>
            </div>
          </div>
        </div>
      )}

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
            scrollBeyondLastLine: false,
            renderValidationDecorations: 'on',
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