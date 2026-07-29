export interface SodfaProfileData {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  country: string;
  city: string;
  maritalStatus: string;
  education: string;
  job: string;
  height: number;
  weight: number;
  religion: string;
  sect: string;
  prayer: string;
  hijab: string;
  smoking: string;
  bio: string;
  zodiac: string;
  avatar: string;
  interests: string[];
  photos: string[];
  lookingFor: string;
  children: string;
  workWith: string;
}

export interface ConversationData {
  id: string;
  otherUserId: string;
  otherUserName: string;
  otherUserAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface MessageData {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  readAt: string | null;
}

export interface LikeData {
  id: string;
  profileId: string;
  name: string;
  age: number;
  avatar: string;
  country: string;
  zodiac: string;
  bio: string;
  mutual: boolean;
}

export type CallStatus = 'idle' | 'incoming' | 'outgoing' | 'active';

export const DEFAULT_PROFILE: SodfaProfileData = {
  id: '',
  name: '',
  age: 25,
  gender: 'male',
  country: '',
  city: '',
  maritalStatus: '',
  education: '',
  job: '',
  height: 170,
  weight: 70,
  religion: '',
  sect: '',
  prayer: '',
  hijab: '',
  smoking: '',
  bio: '',
  zodiac: '',
  avatar: '',
  interests: [],
  photos: [],
  lookingFor: '',
  children: '',
  workWith: '',
};
