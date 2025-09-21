import { ChatMessage } from '@/components/ChatPreview';

// Sample chat messages for CSS preview and testing
export const getSampleMessages = (): ChatMessage[] => [
  {
    id: '1',
    authorName: 'StreamViewer42',
    authorType: 'normal',
    message: 'Great stream! Love the content',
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
    message: 'This new overlay looks amazing! Great work',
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

// Create a new sample message with current timestamp
export const createSampleMessage = (
  authorName: string, 
  message: string, 
  authorType: 'normal' | 'member' | 'moderator' | 'owner' | 'membership-alert' | 'tip-alert' = 'normal',
  options?: {
    kind?: 'text' | 'membershipAlert' | 'paidMessage' | 'sponsorshipHeader';
    amount?: number;
    roles?: string[];
  }
): ChatMessage => {
  return {
    id: Date.now().toString() + Math.random(),
    authorName,
    authorType,
    message,
    timestamp: new Date(),
    kind: options?.kind,
    amount: options?.amount,
    roles: options?.roles
  };
};

// Get a variety of message types for testing including YouTube alert types
export const getTestMessageVariety = (): ChatMessage[] => [
  // Regular text messages
  createSampleMessage('NormalViewer', 'This looks amazing!', 'normal'),
  createSampleMessage('ChannelMember', 'Long time member here, love the updates', 'member', { roles: ['MEMBER'] }),
  createSampleMessage('ChatMod', 'Welcome to the stream everyone!', 'moderator', { roles: ['MODERATOR'] }),
  createSampleMessage('StreamOwner', 'Thanks for all the support!', 'owner', { roles: ['OWNER'] }),
  
  // Membership alerts with roles
  createSampleMessage('NewMember2024', 'Welcome to the channel! NewMember2024 just became a member!', 'membership-alert', {
    kind: 'membershipAlert',
    roles: ['NEW MEMBER']
  }),
  createSampleMessage('VIPSupporter', 'VIPSupporter has been a member for 6 months! Thank you for your support!', 'membership-alert', {
    kind: 'membershipAlert', 
    roles: ['MEMBER']
  }),
  createSampleMessage('MembershipGift', 'Someone gifted 5 memberships to the community!', 'membership-alert', {
    kind: 'sponsorshipHeader',
    roles: ['ADMIN']
  }),
  
  // Paid messages/tips with amounts
  createSampleMessage('StreamerSupporter', 'Keep up the great content!', 'tip-alert', {
    kind: 'paidMessage',
    amount: 5.00,
    roles: ['VIP USER']
  }),
  createSampleMessage('DonationAlert', 'Amazing stream as always!', 'tip-alert', {
    kind: 'paidMessage',
    amount: 25.00,
    roles: ['SUBSCRIBER']
  }),
  createSampleMessage('HANA', 'Thanks for the support!', 'tip-alert', {
    kind: 'paidMessage',
    amount: 50.00,
    roles: ['FOLLOWER']
  })
];