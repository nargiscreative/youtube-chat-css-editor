import { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Maximize } from 'lucide-react';

export interface ChatMessage {
  id: string;
  authorName: string;
  authorType: 'normal' | 'member' | 'moderator' | 'owner' | 'membership-alert' | 'tip-alert';
  message: string;
  timestamp: Date;
}

interface ChatPreviewProps {
  cssContent: string;
  messages: ChatMessage[];
  onRefresh?: () => void;
  className?: string;
}

export default function ChatPreview({ 
  cssContent, 
  messages, 
  onRefresh,
  className = '' 
}: ChatPreviewProps) {
  const styleRef = useRef<HTMLStyleElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Apply CSS to preview
  useEffect(() => {
    if (styleRef.current) {
      styleRef.current.textContent = cssContent;
      console.log('CSS applied to preview, length:', cssContent.length, 'lines:', cssContent.split('\n').length);
    }
  }, [cssContent]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (previewRef.current) {
      const scrollContainer = previewRef.current.querySelector('#items');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleFullscreen = () => {
    if (previewRef.current) {
      if (previewRef.current.requestFullscreen) {
        previewRef.current.requestFullscreen();
      }
    }
  };

  return (
    <Card className={`flex flex-col h-full ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 border-b">
        <h3 className="font-mono text-sm font-medium" data-testid="text-preview-title">
          YouTube Chat Preview
        </h3>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="outline" onClick={onRefresh} data-testid="button-refresh">
            <RefreshCw className="w-3 h-3" />
            Refresh
          </Button>
          <Button size="sm" variant="outline" onClick={handleFullscreen} data-testid="button-fullscreen">
            <Maximize className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Preview Container */}
      <div className="flex-1 min-h-0 bg-black relative overflow-hidden" ref={previewRef}>
        <style ref={styleRef} />
        
        {/* YouTube Chat Container */}
        <yt-live-chat-item-list-renderer 
          id="contents" 
          className="yt-live-chat-item-list-renderer"
          style={{ 
            width: '100%', 
            height: '100%',
            fontFamily: 'Marcellus SC, serif',
            fontSize: '24px',
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden'
          }}
          data-testid="container-chat"
        >
          <yt-live-chat-item-list-renderer 
            id="items" 
            className="yt-live-chat-item-list-renderer"
            style={{
              height: '100%',
              padding: '20px 30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflowY: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {messages.map((msg) => (
              <yt-live-chat-text-message-renderer
                key={msg.id}
                {...{ 'author-type': msg.authorType }}
                data-testid={`message-${msg.id}`}
                style={{ 
                  marginBottom: '8px'
                }}
              >
                <div id="content">
                  <yt-live-chat-author-chip>
                    <span id="author-name">{msg.authorName}</span>
                  </yt-live-chat-author-chip>
                  <div id="message">{msg.message}</div>
                </div>
              </yt-live-chat-text-message-renderer>
            ))}
          </yt-live-chat-item-list-renderer>
        </yt-live-chat-item-list-renderer>

        {/* CSS injection style */}
        <style>{`
          /* Hide scrollbar for Chrome, Safari and Opera */
          #items::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </Card>
  );
}