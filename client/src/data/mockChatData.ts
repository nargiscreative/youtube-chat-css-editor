import { ChatMessage } from '@/components/ChatPreview';

// Mock chat messages for preview //TODO: remove mock functionality
export const generateMockMessages = (): ChatMessage[] => [
  {
    id: '1',
    authorName: 'StreamViewer42',
    authorType: 'normal',
    message: 'Great stream! Love the content 🔥',
    timestamp: new Date(Date.now() - 5 * 60000)
  },
  {
    id: '2',
    authorName: 'GoldMember_99',
    authorType: 'member',
    message: 'Been a member for 6 months now, amazing community!',
    timestamp: new Date(Date.now() - 4 * 60000)
  },
  {
    id: '3',
    authorName: 'ChatModerator',
    authorType: 'moderator',
    message: 'Please keep the chat respectful everyone',
    timestamp: new Date(Date.now() - 3 * 60000)
  },
  {
    id: '4',
    authorName: 'RandomUser123',
    authorType: 'normal',
    message: 'First time watching, what did I miss?',
    timestamp: new Date(Date.now() - 2 * 60000)
  },
  {
    id: '5',
    authorName: 'ChannelOwner',
    authorType: 'owner',
    message: 'Thanks everyone for joining today\'s stream!',
    timestamp: new Date(Date.now() - 60000)
  },
  {
    id: '6',
    authorName: 'DiamondMember',
    authorType: 'member',
    message: 'This new overlay looks sick! Great work',
    timestamp: new Date(Date.now() - 30000)
  },
  {
    id: '7',
    authorName: 'RegularViewer',
    authorType: 'normal',
    message: 'Can someone explain what\'s happening?',
    timestamp: new Date(Date.now() - 15000)
  },
  {
    id: '8',
    authorName: 'VIPMember_Pro',
    authorType: 'member',
    message: 'Love the new chat design! Very clean',
    timestamp: new Date(Date.now() - 5000)
  }
];

export const getRandomMessage = (): ChatMessage => {
  const names = [
    'StreamFan2024', 'GamingGuru', 'ChatLurker', 'LiveViewer', 'StreamSniper',
    'ContentConsumer', 'ViewerBot', 'TwitchMigrant', 'StreamNewbie', 'OldSchoolFan'
  ];
  
  const messages = [
    'This is awesome!', 'Great content as always', 'What game is this?',
    'Love your streams!', 'Can you play that song again?', 'First time viewer here',
    'Notification squad!', 'Stream quality is perfect', 'How long have you been streaming?',
    'Your setup looks incredible'
  ];

  const types: Array<'normal' | 'member' | 'moderator' | 'owner'> = ['normal', 'normal', 'normal', 'member', 'moderator'];
  
  return {
    id: Date.now().toString() + Math.random(),
    authorName: names[Math.floor(Math.random() * names.length)],
    authorType: types[Math.floor(Math.random() * types.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    timestamp: new Date()
  };
};