
export interface User {
  id: string;
  username: string;
  avatar?: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  photo: string;
  user: User;
  location: string;
  condition: string;
  category: string;
  createdAt: string;
}

export type Category = 'All Gear' | 'Camping' | 'Cycling' | 'Snow Sports' | 'Climbing' | 'Water Sports' | 'Running';

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  participant: User;
  lastMessage: string;
  messages: Message[];
}
