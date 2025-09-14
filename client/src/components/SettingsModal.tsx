import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Settings, Palette, Code, Eye } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface SettingsModalProps {
  onSettingsChange?: (settings: AppSettings) => void;
  className?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  editor: {
    fontSize: number;
    tabSize: number;
    wordWrap: boolean;
    minimap: boolean;
    lineNumbers: boolean;
  };
  preview: {
    autoRefresh: boolean;
    refreshInterval: number;
    showTimestamps: boolean;
    messageLimit: number;
  };
  general: {
    autoSave: boolean;
    confirmBeforeReset: boolean;
    showWelcomeMessage: boolean;
  };
}

const defaultSettings: AppSettings = {
  theme: 'dark',
  editor: {
    fontSize: 14,
    tabSize: 2,
    wordWrap: true,
    minimap: true,
    lineNumbers: true
  },
  preview: {
    autoRefresh: false,
    refreshInterval: 30,
    showTimestamps: false,
    messageLimit: 50
  },
  general: {
    autoSave: true,
    confirmBeforeReset: true,
    showWelcomeMessage: true
  }
};

export default function SettingsModal({ onSettingsChange, className = '' }: SettingsModalProps) {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [hasChanges, setHasChanges] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('obs-editor-settings');
    if (saved) {
      try {
        const parsedSettings = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsedSettings });
      } catch (error) {
        console.warn('Failed to parse saved settings, using defaults');
      }
    }
  }, []);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    setHasChanges(true);
    onSettingsChange?.(updatedSettings);
  };

  const updateEditorSettings = (editorSettings: Partial<AppSettings['editor']>) => {
    updateSettings({
      editor: { ...settings.editor, ...editorSettings }
    });
  };

  const updatePreviewSettings = (previewSettings: Partial<AppSettings['preview']>) => {
    updateSettings({
      preview: { ...settings.preview, ...previewSettings }
    });
  };

  const updateGeneralSettings = (generalSettings: Partial<AppSettings['general']>) => {
    updateSettings({
      general: { ...settings.general, ...generalSettings }
    });
  };

  const saveSettings = () => {
    localStorage.setItem('obs-editor-settings', JSON.stringify(settings));
    setHasChanges(false);
    console.log('Settings saved successfully');
  };

  const resetSettings = () => {
    if (settings.general.confirmBeforeReset) {
      if (!confirm('Are you sure you want to reset all settings to defaults?')) {
        return;
      }
    }
    setSettings(defaultSettings);
    setHasChanges(true);
    onSettingsChange?.(defaultSettings);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-settings" className={className}>
          <Settings className="w-3 h-3" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Settings
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="editor">Editor</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
          </TabsList>
          
          <TabsContent value="appearance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Palette className="w-4 h-4" />
                  Theme Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme-select">Color Theme</Label>
                  <Select
                    value={settings.theme}
                    onValueChange={(value: 'light' | 'dark' | 'auto') => updateSettings({ theme: value })}
                  >
                    <SelectTrigger id="theme-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto (System)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Alert>
                  <AlertDescription>
                    Theme changes apply immediately. Auto theme follows your system preference.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="editor" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Code className="w-4 h-4" />
                  Editor Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Font Size: {settings.editor.fontSize}px</Label>
                    <Slider
                      value={[settings.editor.fontSize]}
                      onValueChange={(value) => updateEditorSettings({ fontSize: value[0] })}
                      min={10}
                      max={24}
                      step={1}
                      data-testid="slider-font-size"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Tab Size: {settings.editor.tabSize}</Label>
                    <Slider
                      value={[settings.editor.tabSize]}
                      onValueChange={(value) => updateEditorSettings({ tabSize: value[0] })}
                      min={2}
                      max={8}
                      step={2}
                      data-testid="slider-tab-size"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="word-wrap">Word Wrap</Label>
                    <Switch
                      id="word-wrap"
                      checked={settings.editor.wordWrap}
                      onCheckedChange={(checked) => updateEditorSettings({ wordWrap: checked })}
                      data-testid="switch-word-wrap"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="minimap">Show Minimap</Label>
                    <Switch
                      id="minimap"
                      checked={settings.editor.minimap}
                      onCheckedChange={(checked) => updateEditorSettings({ minimap: checked })}
                      data-testid="switch-minimap"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="line-numbers">Line Numbers</Label>
                    <Switch
                      id="line-numbers"
                      checked={settings.editor.lineNumbers}
                      onCheckedChange={(checked) => updateEditorSettings({ lineNumbers: checked })}
                      data-testid="switch-line-numbers"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="preview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Eye className="w-4 h-4" />
                  Preview Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-refresh">Auto Refresh</Label>
                      <p className="text-xs text-muted-foreground">Automatically refresh preview</p>
                    </div>
                    <Switch
                      id="auto-refresh"
                      checked={settings.preview.autoRefresh}
                      onCheckedChange={(checked) => updatePreviewSettings({ autoRefresh: checked })}
                      data-testid="switch-auto-refresh"
                    />
                  </div>

                  {settings.preview.autoRefresh && (
                    <div className="space-y-2">
                      <Label>Refresh Interval: {settings.preview.refreshInterval}s</Label>
                      <Slider
                        value={[settings.preview.refreshInterval]}
                        onValueChange={(value) => updatePreviewSettings({ refreshInterval: value[0] })}
                        min={5}
                        max={120}
                        step={5}
                        data-testid="slider-refresh-interval"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <Label htmlFor="show-timestamps">Show Timestamps</Label>
                    <Switch
                      id="show-timestamps"
                      checked={settings.preview.showTimestamps}
                      onCheckedChange={(checked) => updatePreviewSettings({ showTimestamps: checked })}
                      data-testid="switch-timestamps"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Message Limit: {settings.preview.messageLimit}</Label>
                    <Slider
                      value={[settings.preview.messageLimit]}
                      onValueChange={(value) => updatePreviewSettings({ messageLimit: value[0] })}
                      min={10}
                      max={100}
                      step={10}
                      data-testid="slider-message-limit"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">General Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-save">Auto Save</Label>
                      <p className="text-xs text-muted-foreground">Save CSS changes automatically</p>
                    </div>
                    <Switch
                      id="auto-save"
                      checked={settings.general.autoSave}
                      onCheckedChange={(checked) => updateGeneralSettings({ autoSave: checked })}
                      data-testid="switch-auto-save"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="confirm-reset">Confirm Before Reset</Label>
                      <p className="text-xs text-muted-foreground">Ask before resetting settings</p>
                    </div>
                    <Switch
                      id="confirm-reset"
                      checked={settings.general.confirmBeforeReset}
                      onCheckedChange={(checked) => updateGeneralSettings({ confirmBeforeReset: checked })}
                      data-testid="switch-confirm-reset"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="welcome-message">Show Welcome Message</Label>
                      <p className="text-xs text-muted-foreground">Display tips on first visit</p>
                    </div>
                    <Switch
                      id="welcome-message"
                      checked={settings.general.showWelcomeMessage}
                      onCheckedChange={(checked) => updateGeneralSettings({ showWelcomeMessage: checked })}
                      data-testid="switch-welcome-message"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={resetSettings}
            data-testid="button-reset-settings"
          >
            Reset to Defaults
          </Button>
          
          <div className="flex gap-2">
            {hasChanges && (
              <span className="text-xs text-muted-foreground self-center">
                Unsaved changes
              </span>
            )}
            <Button
              onClick={saveSettings}
              disabled={!hasChanges}
              data-testid="button-save-settings"
            >
              Save Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}