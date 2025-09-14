import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Youtube, ExternalLink, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface YouTubeSetupProps {
  onStreamConnect?: (streamId: string) => void;
  className?: string;
}

export default function YouTubeSetup({ onStreamConnect, className = '' }: YouTubeSetupProps) {
  const [streamUrl, setStreamUrl] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');

  const extractStreamId = (url: string): string | null => {
    // Extract stream ID from various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]+)/,
      /(?:youtu\.be\/)([a-zA-Z0-9_-]+)/,
      /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]+)/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleConnect = () => {
    setError('');
    
    if (!streamUrl.trim()) {
      setError('Please enter a YouTube stream URL');
      return;
    }

    const streamId = extractStreamId(streamUrl);
    if (!streamId) {
      setError('Invalid YouTube URL format. Please enter a valid YouTube stream or video URL.');
      return;
    }

    // In a real implementation, you would validate the stream exists and is live
    setIsConnected(true);
    onStreamConnect?.(streamId);
    console.log('Connected to stream:', streamId);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setStreamUrl('');
    setError('');
    console.log('Disconnected from stream');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-youtube-setup">
          <Youtube className="w-3 h-3 mr-1" />
          {isConnected ? 'Connected' : 'YouTube Setup'}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Youtube className="w-5 h-5 text-red-600" />
            YouTube Stream Setup
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {!isConnected ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="stream-url">YouTube Stream URL</Label>
                <Input
                  id="stream-url"
                  name="stream-url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  onInput={(e) => setStreamUrl((e.target as HTMLInputElement).value)}
                  data-testid="input-stream-url"
                />
              </div>
              
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Note:</strong> This is a CSS preview tool. For live chat integration in OBS, 
                  you'll need to use YouTube's actual chat URL in your browser source.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Accepted formats:</p>
                <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                  <li>• https://www.youtube.com/watch?v=VIDEO_ID</li>
                  <li>• https://youtu.be/VIDEO_ID</li>
                  <li>• https://www.youtube.com/live/VIDEO_ID</li>
                </ul>
              </div>

              <Button onClick={handleConnect} className="w-full" data-testid="button-connect">
                Connect to Stream
              </Button>
            </>
          ) : (
            <>
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center text-green-600">
                  <Youtube className="w-8 h-8 mr-2" />
                  <span className="font-medium">Connected!</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Stream URL: {streamUrl}
                </p>
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  For OBS integration, use YouTube's chat URL: <br />
                  <code className="text-xs bg-muted px-1 py-0.5 rounded">
                    https://www.youtube.com/live_chat?v={extractStreamId(streamUrl)}&embed_domain=localhost
                  </code>
                </AlertDescription>
              </Alert>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => window.open(`https://www.youtube.com/live_chat?v=${extractStreamId(streamUrl)}`, '_blank')}
                  className="flex-1"
                  data-testid="button-open-chat"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Open Chat
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleDisconnect}
                  className="flex-1"
                  data-testid="button-disconnect"
                >
                  Disconnect
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}