import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/AppHeader';
import SplitLayout from '@/components/SplitLayout';
import CSSEditor from '@/components/CSSEditor';
import ChatPreview from '@/components/ChatPreview';
import { generateMockMessages, getRandomMessage } from '@/data/mockChatData';
import type { ChatMessage } from '@/components/ChatPreview';

// Default CSS from the user's uploaded file
const DEFAULT_CSS = `/*
All rights reserved.
Do not redistribute or edit without obtaining explicit permission
Last updated 23 MAY 2025
*/

@import url('https://fonts.googleapis.com/css2?family=Marcellus+SC&display=swap');

:root {
  --white: #FFFFFF;
  --black: #14122A;
  --gold: #EFD276;
  --gold-gradient: linear-gradient(to right, #E2A65E, #FBEB8B, #E2A65E);
  --purple: #9894E8;
  --purple-gradient: linear-gradient(to bottom, #AFADFF, #6E6BBA);
  --darkblue-gradient: linear-gradient(to right, #0E1C69, #3362D4);
  --blue: #B3C4F2;
  --blue-gradient: linear-gradient(to right, #8CA5D8, #B5C5EF, #8CA5D8);
  --alert-gradient: linear-gradient(to right, #7E93CE, #D7E3F7, #7E93CE);
  --emotesize: 2em;
  --alignment: column;
  --font: Marcellus SC;
  --widgetWidth: 100px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

img {
  vertical-align: middle;
  background-repeat: no-repeat;
  background-size: contain;
  object-fit: contain;
}

#contents.yt-live-chat-item-list-renderer {
  font-family: var(--font) !important;
  font-size: 24px !important;
  line-height: 1em;
  color: var(--white) !important;
  font-weight: 400;
  word-wrap: break-word;
  word-break: break-word;
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: block;
}

#items.yt-live-chat-item-list-renderer {
  height: 100%;
  padding: 20px 30px !important;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

yt-live-chat-text-message-renderer {
  margin-top: -25px;
  margin-bottom: -10px;
}

/* --- M E S S A G E S --- */

yt-live-chat-text-message-renderer #content {
  position: relative;
  padding: 25px 50px 15px 50px;
  margin: 45px 35px 20px 35px;
  contain: unset;
  border-radius: 0 0 22px 22px;
  background: var(--darkblue-gradient);
  border: 2px solid var(--blue);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  font-weight: 700 !important;
  font-size: 19px !important;
  line-height: 1em;
  width: calc(100% - 188px * 2);
  display: flex !important;
  justify-content: center;
  align-items: center;
  margin: 0 !important;
  background: var(--blue-gradient);
  margin: 0 189px !important;
  height: 22px !important;
  padding: 0 20px !important;
  clip-path: polygon(10.5px 0%, calc(100% - 10.5px) 0%, 100% 50%, calc(100% - 10.5px) 100%, 10.5px 100%, 0% 50%);
  position: absolute;
  top: -11px;
  left: 0;
}

yt-live-chat-text-message-renderer #author-name {
  color: var(--black) !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#message, .yt-spec-button-shape-next--mono.yt-spec-button-shape-next--tonal {
  font-weight: 400 !important;
  font-size: 24px !important;
  letter-spacing: -0.03em;
  line-height: 0.6em !important;
  color: var(--white) !important;
}

#message img {
  height: var(--emotesize);
  max-width: var(--widgetWidth);
}

/* --- R O L E S --- */

yt-live-chat-text-message-renderer[author-type="member"] #content {
  background: var(--gold) !important;
  border-color: var(--black);
}

yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
  background: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #author-name {
  color: var(--gold) !important;
}

yt-live-chat-text-message-renderer[author-type="member"] #message {
  color: var(--black) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #content {
  background: var(--black) !important;
  border-color: var(--purple);
}

yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
  background: var(--purple-gradient) !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] #content {
  background: var(--black) !important;
  border-color: var(--gold);
}

yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-chip {
  background: var(--gold-gradient) !important;
}`;

export default function OBSEditor() {
  const [cssContent, setCssContent] = useState(DEFAULT_CSS);
  const [messages, setMessages] = useState<ChatMessage[]>(generateMockMessages());
  const [isDark, setIsDark] = useState(true);
  const [isAutoGenerating, setIsAutoGenerating] = useState(false);

  // Auto-generate new messages every few seconds for demo //TODO: remove mock functionality
  useEffect(() => {
    if (!isAutoGenerating) return;
    
    const interval = setInterval(() => {
      setMessages(prev => [...prev.slice(-7), getRandomMessage()]); // Keep last 8 messages
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoGenerating]);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    console.log('Theme toggled:', !isDark ? 'dark' : 'light');
  };

  const handleRefreshMessages = () => {
    setMessages(generateMockMessages());
    console.log('Messages refreshed');
  };

  const toggleAutoGenerate = () => {
    setIsAutoGenerating(!isAutoGenerating);
    console.log('Auto-generate messages:', !isAutoGenerating);
  };

  const leftPanel = (
    <div className="h-full flex flex-col">
      <CSSEditor 
        value={cssContent} 
        onChange={setCssContent}
        className="flex-1"
      />
    </div>
  );

  const rightPanel = (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-2 border-b bg-card">
        <span className="text-sm font-medium">Live Preview</span>
        <div className="flex gap-1">
          <Button 
            size="sm" 
            variant={isAutoGenerating ? "default" : "outline"}
            onClick={toggleAutoGenerate}
            data-testid="button-auto-messages"
          >
            {isAutoGenerating ? 'Stop Auto' : 'Auto Messages'}
          </Button>
        </div>
      </div>
      <ChatPreview 
        cssContent={cssContent}
        messages={messages}
        onRefresh={handleRefreshMessages}
        className="flex-1 border-0"
      />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-background" data-testid="container-obs-editor">
      <AppHeader onToggleTheme={handleToggleTheme} />
      
      <div className="flex-1 min-h-0">
        <SplitLayout 
          leftPanel={leftPanel}
          rightPanel={rightPanel}
        />
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-muted-foreground border-t bg-card">
        <div className="flex items-center gap-4">
          <span data-testid="text-status">Ready</span>
          <span>{messages.length} messages loaded</span>
          <span>CSS: {cssContent.split('\n').length} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <span>OBS Browser Source CSS Editor v1.0</span>
        </div>
      </div>
    </div>
  );
}