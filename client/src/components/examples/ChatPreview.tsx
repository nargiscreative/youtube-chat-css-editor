import ChatPreview from '../ChatPreview';
import { generateMockMessages } from '@/data/mockChatData';

export default function ChatPreviewExample() {
  const messages = generateMockMessages();
  
  const sampleCSS = `
    yt-live-chat-text-message-renderer #content {
      background: linear-gradient(to right, #0E1C69, #3362D4);
      border: 2px solid #B3C4F2;
      border-radius: 0 0 22px 22px;
      padding: 25px 50px 15px 50px;
      margin: 45px 35px 20px 35px;
    }
    
    yt-live-chat-text-message-renderer yt-live-chat-author-chip {
      background: linear-gradient(to right, #8CA5D8, #B5C5EF, #8CA5D8);
      padding: 0 20px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: -11px;
      left: 189px;
      right: 189px;
      clip-path: polygon(10.5px 0%, calc(100% - 10.5px) 0%, 100% 50%, calc(100% - 10.5px) 100%, 10.5px 100%, 0% 50%);
    }
    
    yt-live-chat-text-message-renderer #author-name {
      color: #14122A;
      font-weight: 700;
      font-size: 19px;
    }
    
    yt-live-chat-text-message-renderer #message {
      color: #FFFFFF;
      font-size: 24px;
      line-height: 1.2;
    }
    
    yt-live-chat-text-message-renderer[author-type="member"] #content {
      background: #EFD276;
    }
    
    yt-live-chat-text-message-renderer[author-type="member"] yt-live-chat-author-chip {
      background: #14122A;
    }
    
    yt-live-chat-text-message-renderer[author-type="member"] #author-name {
      color: #EFD276;
    }
    
    yt-live-chat-text-message-renderer[author-type="member"] #message {
      color: #14122A;
    }
    
    yt-live-chat-text-message-renderer[author-type="moderator"] #content {
      background: #14122A;
      border-color: #9894E8;
    }
    
    yt-live-chat-text-message-renderer[author-type="moderator"] yt-live-chat-author-chip {
      background: linear-gradient(to bottom, #AFADFF, #6E6BBA);
    }
    
    yt-live-chat-text-message-renderer[author-type="owner"] #content {
      background: #14122A;
      border-color: #EFD276;
    }
    
    yt-live-chat-text-message-renderer[author-type="owner"] yt-live-chat-author-chip {
      background: linear-gradient(to right, #E2A65E, #FBEB8B, #E2A65E);
    }
  `;

  return (
    <div className="h-96">
      <ChatPreview 
        cssContent={sampleCSS}
        messages={messages}
        onRefresh={() => console.log('Refresh clicked')}
      />
    </div>
  );
}