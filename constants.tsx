
import React from 'react';
import { Category } from './types';

export const CATEGORIES: { name: Category; icon: string }[] = [
  { name: 'All Gear', icon: 'explore' },
  { name: 'Camping', icon: 'camping' },
  { name: 'Cycling', icon: 'pedal_bike' },
  { name: 'Snow Sports', icon: 'downhill_skiing' },
  { name: 'Climbing', icon: 'hiking' },
  { name: 'Water Sports', icon: 'surfing' },
  { name: 'Running', icon: 'directions_run' },
];

export const MOCK_USER = {
  id: 'u1',
  username: 'AlexGearhead',
  avatar: 'https://picsum.photos/seed/alex/200/200'
};

export const MOCK_LISTINGS = [
  {
    id: '1',
    title: 'Yeti Tundra 45 Cooler',
    description: 'Premium white hard-shell cooler sitting outdoors. Excellent condition, only used for two summer trips.',
    price: 250,
    photo: 'https://picsum.photos/seed/yeti/800/800',
    user: { id: 'u2', username: 'OutdoorExplorer', avatar: 'https://picsum.photos/seed/user2/200/200' },
    location: 'Seattle, WA',
    condition: 'Excellent',
    category: 'Camping',
    createdAt: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: '2',
    title: 'Specialized Rockhopper',
    description: 'Professional mountain bike. Hardtail alloy frame with Shimano drivetrain. Smooth ride on any trail.',
    price: 850,
    photo: 'https://picsum.photos/seed/bike/800/800',
    user: { id: 'u3', username: 'TrailBlazer', avatar: 'https://picsum.photos/seed/user3/200/200' },
    location: 'Denver, CO',
    condition: 'Like New',
    category: 'Cycling',
    createdAt: new Date(Date.now() - 18000000).toISOString()
  },
  {
    id: '3',
    title: 'North Face 2-Person Tent',
    description: 'Lightweight and durable. Perfect for backpacking trips. Easy setup and great ventilation.',
    price: 180,
    photo: 'https://picsum.photos/seed/tent/800/800',
    user: { id: 'u4', username: 'PeakSeeker', avatar: 'https://picsum.photos/seed/user4/200/200' },
    location: 'Portland, OR',
    condition: 'Good',
    category: 'Camping',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '4',
    title: 'Patagonia Nano Puff',
    description: 'Size Medium, classic Forge Grey. Super warm even when wet. Packable design.',
    price: 120,
    photo: 'https://picsum.photos/seed/jacket/800/800',
    user: { id: 'u5', username: 'AlpineLady', avatar: 'https://picsum.photos/seed/user5/200/200' },
    location: 'Salt Lake City, UT',
    condition: 'New with tags',
    category: 'Climbing',
    createdAt: new Date(Date.now() - 10800000).toISOString()
  }
];
