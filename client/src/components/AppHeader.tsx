import { Button } from '@/components/ui/button';
import { Monitor, Github, Palette, Settings } from 'lucide-react';

interface AppHeaderProps {
  onToggleTheme?: () => void;
  className?: string;
}

export default function AppHeader({ onToggleTheme, className = '' }: AppHeaderProps) {
  const handleGitHubLink = () => {
    console.log('GitHub repository link clicked');
    // In a real app, this would open the GitHub repo
  };

  const handleOBSGuide = () => {
    console.log('OBS setup guide clicked');
    // In a real app, this would show help/documentation
  };

  const handleSettings = () => {
    console.log('Settings clicked');
    // In a real app, this would open settings modal
  };

  return (
    <header className={`flex items-center justify-between p-4 border-b bg-card ${className}`}>
      <div className="flex items-center gap-3">
        <Monitor className="w-6 h-6 text-primary" />
        <div>
          <h1 className="text-lg font-semibold" data-testid="text-app-title">
            OBS YouTube Chat CSS Editor
          </h1>
          <p className="text-xs text-muted-foreground" data-testid="text-app-subtitle">
            Real-time CSS editor for YouTube chat overlays
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button 
          size="sm" 
          variant="outline" 
          onClick={handleOBSGuide}
          data-testid="button-obs-guide"
        >
          <Monitor className="w-3 h-3 mr-1" />
          OBS Setup
        </Button>
        
        <Button 
          size="sm" 
          variant="outline" 
          onClick={handleGitHubLink}
          data-testid="button-github"
        >
          <Github className="w-3 h-3 mr-1" />
          GitHub
        </Button>
        
        <Button 
          size="sm" 
          variant="outline" 
          onClick={handleSettings}
          data-testid="button-settings"
        >
          <Settings className="w-3 h-3" />
        </Button>
        
        <Button 
          size="sm" 
          variant="outline" 
          onClick={onToggleTheme}
          data-testid="button-theme-toggle"
        >
          <Palette className="w-3 h-3" />
          Theme
        </Button>
      </div>
    </header>
  );
}