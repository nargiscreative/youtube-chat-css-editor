export interface CSSTemplate {
  id: string;
  name: string;
  description: string;
  category: 'modern' | 'classic' | 'minimal' | 'colorful' | 'gaming';
  previewImage?: string;
  css: string;
}

export const cssTemplates: CSSTemplate[] = [
  {
    id: 'minimal-dark',
    name: 'Minimal Dark',
    description: 'Clean, minimal design with dark background',
    category: 'minimal',
    css: `/* Minimal Dark Theme */
:root {
  --chat-bg: rgba(0, 0, 0, 0.8);
  --message-bg: rgba(30, 30, 30, 0.9);
  --text-color: #ffffff;
  --author-color: #8a8a8a;
  --border-radius: 8px;
  --spacing: 12px;
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: var(--chat-bg);
  color: var(--text-color);
  padding: var(--spacing);
  backdrop-filter: blur(10px);
}

yt-live-chat-text-message-renderer #content {
  background: var(--message-bg) !important;
  border: none !important;
  border-radius: var(--border-radius);
  margin: 4px 0;
  padding: 8px 12px;
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: var(--author-color) !important;
  font-size: 0.9em;
  margin-right: 8px;
}

#message {
  color: var(--text-color) !important;
  line-height: 1.4;
}`
  },
  {
    id: 'gaming-neon',
    name: 'Gaming Neon',
    description: 'Vibrant gaming theme with neon accents',
    category: 'gaming',
    css: `/* Gaming Neon Theme */
:root {
  --neon-blue: #00ffff;
  --neon-pink: #ff00ff;
  --neon-green: #00ff00;
  --dark-bg: #0d0d0d;
  --message-bg: rgba(20, 20, 40, 0.9);
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Courier New', monospace;
  background: linear-gradient(135deg, var(--dark-bg) 0%, rgba(20, 0, 40, 0.8) 100%);
  color: var(--neon-blue);
  padding: 16px;
  border: 1px solid var(--neon-blue);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
}

yt-live-chat-text-message-renderer #content {
  background: var(--message-bg) !important;
  border: 1px solid var(--neon-blue) !important;
  border-radius: 0;
  margin: 6px 0;
  padding: 10px 14px;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.2);
  animation: glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
  from { box-shadow: 0 0 5px rgba(0, 255, 255, 0.2); }
  to { box-shadow: 0 0 15px rgba(0, 255, 255, 0.4); }
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: var(--neon-pink) !important;
  font-weight: bold;
  text-shadow: 0 0 5px var(--neon-pink);
}

yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
  color: var(--neon-green) !important;
  text-shadow: 0 0 5px var(--neon-green);
}

#message {
  color: #ffffff !important;
  text-shadow: 0 0 3px rgba(255, 255, 255, 0.5);
}`
  },
  {
    id: 'classic-elegant',
    name: 'Classic Elegant',
    description: 'Timeless elegant design with serif fonts',
    category: 'classic',
    css: `/* Classic Elegant Theme */
:root {
  --primary-bg: rgba(255, 255, 255, 0.95);
  --message-bg: #f8f9fa;
  --text-color: #2c3e50;
  --author-color: #6c757d;
  --accent-color: #007bff;
  --border-color: #dee2e6;
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Georgia', 'Times New Roman', serif;
  background: var(--primary-bg);
  color: var(--text-color);
  padding: 20px;
  border: 2px solid var(--border-color);
  border-radius: 12px;
}

yt-live-chat-text-message-renderer #content {
  background: var(--message-bg) !important;
  border: 1px solid var(--border-color) !important;
  border-radius: 8px;
  margin: 8px 0;
  padding: 12px 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: var(--accent-color) !important;
  font-weight: 600;
  font-size: 0.95em;
}

yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
  color: #28a745 !important;
}

yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-chip {
  color: #dc3545 !important;
}

#message {
  color: var(--text-color) !important;
  line-height: 1.6;
  font-size: 1.05em;
}`
  },
  {
    id: 'modern-gradient',
    name: 'Modern Gradient',
    description: 'Contemporary design with gradient backgrounds',
    category: 'modern',
    css: `/* Modern Gradient Theme */
:root {
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --gradient-accent: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --text-light: #ffffff;
  --text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  background: var(--gradient-primary);
  color: var(--text-light);
  padding: 18px;
  border-radius: 16px;
  backdrop-filter: blur(10px);
}

yt-live-chat-text-message-renderer #content {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  border-radius: 12px;
  margin: 6px 0;
  padding: 10px 14px;
  backdrop-filter: blur(5px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: #ffd700 !important;
  font-weight: 600;
  text-shadow: var(--text-shadow);
}

yt-live-chat-text-message-renderer[author-type="member"] #content {
  background: var(--gradient-secondary) !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] #content {
  background: var(--gradient-accent) !important;
}

#message {
  color: var(--text-light) !important;
  text-shadow: var(--text-shadow);
  line-height: 1.5;
}`
  },
  {
    id: 'colorful-bubble',
    name: 'Colorful Bubbles',
    description: 'Playful bubble design with bright colors',
    category: 'colorful',
    css: `/* Colorful Bubbles Theme */
:root {
  --bubble-colors: #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57, #ff9ff3, #54a0ff;
  --bg-gradient: linear-gradient(45deg, rgba(255, 107, 107, 0.1), rgba(78, 205, 196, 0.1));
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Comic Sans MS', 'Trebuchet MS', sans-serif;
  background: var(--bg-gradient);
  padding: 20px;
  border-radius: 20px;
  backdrop-filter: blur(8px);
}

yt-live-chat-text-message-renderer #content {
  background: #ff6b6b !important;
  border: none !important;
  border-radius: 25px;
  margin: 8px 0;
  padding: 12px 18px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  animation: bounce 0.3s ease;
  position: relative;
}

@keyframes bounce {
  0% { transform: scale(0.9); opacity: 0; }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}

yt-live-chat-text-message-renderer:nth-child(2n) #content {
  background: #4ecdc4 !important;
}

yt-live-chat-text-message-renderer:nth-child(3n) #content {
  background: #45b7d1 !important;
}

yt-live-chat-text-message-renderer:nth-child(4n) #content {
  background: #96ceb4 !important;
}

yt-live-chat-text-message-renderer:nth-child(5n) #content {
  background: #feca57 !important;
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: #ffffff !important;
  font-weight: bold;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

#message {
  color: #ffffff !important;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  font-size: 1.1em;
  line-height: 1.4;
}`
  },
  {
    id: 'transparent-overlay',
    name: 'Transparent Overlay',
    description: 'Minimal transparent design for overlay use',
    category: 'minimal',
    css: `/* Transparent Overlay Theme */
:root {
  --overlay-bg: rgba(0, 0, 0, 0.3);
  --message-bg: rgba(255, 255, 255, 0.1);
  --text-color: #ffffff;
  --shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

#contents.yt-live-chat-item-list-renderer {
  font-family: 'Roboto', Arial, sans-serif;
  background: transparent;
  color: var(--text-color);
  padding: 12px;
}

yt-live-chat-text-message-renderer #content {
  background: var(--message-bg) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  border-radius: 6px;
  margin: 4px 0;
  padding: 8px 12px;
  backdrop-filter: blur(15px);
  box-shadow: var(--shadow);
}

yt-live-chat-text-message-renderer yt-live-chat-author-chip {
  color: #ffdd44 !important;
  font-weight: 600;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
  color: #44ff88 !important;
}

yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
  color: #ff4444 !important;
}

#message {
  color: var(--text-color) !important;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  line-height: 1.4;
}`
  }
];

export const getTemplatesByCategory = (category: CSSTemplate['category']): CSSTemplate[] => {
  return cssTemplates.filter(template => template.category === category);
};

export const getTemplateById = (id: string): CSSTemplate | undefined => {
  return cssTemplates.find(template => template.id === id);
};

export const getTemplateCategories = (): CSSTemplate['category'][] => {
  return ['modern', 'classic', 'minimal', 'colorful', 'gaming'];
};