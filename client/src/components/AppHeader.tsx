import { Button } from '@/components/ui/button';
import { Monitor, Github, Palette, Settings } from 'lucide-react';
import OBSGuide from './OBSGuide';
import SettingsModal from './SettingsModal';

interface AppHeaderProps {
  onToggleTheme?: () => void;
  className?: string;
}

export default function AppHeader({ onToggleTheme, className = '' }: AppHeaderProps) {
  const handleGitHubLink = () => {
    console.log('GitHub repository link clicked');
    // In a real app, this would open the GitHub repo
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
        <OBSGuide />
        
        <Button 
          size="sm" 
          variant="outline" 
          onClick={handleGitHubLink}
          data-testid="button-github"
        >
          <Github className="w-3 h-3 mr-1" />
          GitHub
        </Button>
        
        <SettingsModal />
        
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