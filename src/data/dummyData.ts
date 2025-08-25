// Swaposell Dummy Data - Realistic Social Marketplace Data

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  location: string;
  joinDate: string;
  trustScore: number;
  isVerified: boolean;
  responseTime: string;
  totalSales: number;
  totalReviews: number;
  isOnline: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair';
  images: string[];
  seller: User;
  location: string;
  postedAt: string;
  views: number;
  likes: number;
  saves: number;
  isLiked: boolean;
  isSaved: boolean;
  tags: string[];
  specifications?: Record<string, string>;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

export interface Message {
  id: string;
  sender: User;
  receiver: User;
  content: string;
  timestamp: string;
  isRead: boolean;
  productId?: string;
  type: 'text' | 'product' | 'image';
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  product?: Product;
}

export interface Notification {
  id: string;
  type: 'like' | 'save' | 'message' | 'comment' | 'follow' | 'sale';
  user: User;
  content: string;
  timestamp: string;
  isRead: boolean;
  productId?: string;
}

// Sample Users
export const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    username: 'sarahc_tech',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: 'Tech enthusiast selling quality electronics. Fast shipping ⚡',
    location: 'San Francisco, CA',
    joinDate: '2023-01-15',
    trustScore: 4.9,
    isVerified: true,
    responseTime: '~1 hour',
    totalSales: 147,
    totalReviews: 134,
    isOnline: true,
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    username: 'vintage_marcus',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Vintage clothing curator. Authentic pieces only 👔',
    location: 'Brooklyn, NY',
    joinDate: '2022-08-22',
    trustScore: 4.8,
    isVerified: true,
    responseTime: '~2 hours',
    totalSales: 89,
    totalReviews: 76,
    isOnline: false,
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    username: 'bookworm_emma',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Rare books and textbooks. Student discounts available 📚',
    location: 'Austin, TX',
    joinDate: '2023-03-10',
    trustScore: 4.7,
    isVerified: false,
    responseTime: '~4 hours',
    totalSales: 23,
    totalReviews: 18,
    isOnline: true,
  },
  {
    id: '4',
    name: 'Alex Thompson',
    username: 'fitness_alex',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Fitness equipment & supplements. Quality guaranteed 💪',
    location: 'Denver, CO',
    joinDate: '2022-11-05',
    trustScore: 4.6,
    isVerified: true,
    responseTime: '~3 hours',
    totalSales: 67,
    totalReviews: 61,
    isOnline: true,
  },
  {
    id: '5',
    name: 'Maya Patel',
    username: 'home_maya',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face',
    bio: 'Home decor & furniture. Making spaces beautiful ✨',
    location: 'Portland, OR',
    joinDate: '2023-05-18',
    trustScore: 4.8,
    isVerified: false,
    responseTime: '~1 hour',
    totalSales: 34,
    totalReviews: 29,
    isOnline: false,
  },
];

// Sample Products with Realistic Images
export const sampleProducts: Product[] = [
  {
    id: '1',
    title: 'iPhone 14 Pro Max - Space Black 256GB',
    description: 'Excellent condition iPhone 14 Pro Max with original box and charger. Battery health at 97%. No scratches or dents. Perfect for photography with the 48MP camera system.',
    price: 899,
    originalPrice: 1099,
    category: 'Electronics',
    condition: 'like-new',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605236453806-b25e5d7c95e4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[0],
    location: 'San Francisco, CA',
    postedAt: '2024-01-20',
    views: 1247,
    likes: 89,
    saves: 34,
    isLiked: false,
    isSaved: false,
    tags: ['iPhone', 'Apple', 'Smartphone', 'Photography'],
    specifications: {
      'Storage': '256GB',
      'Color': 'Space Black',
      'Battery Health': '97%',
      'Carrier': 'Unlocked'
    }
  },
  {
    id: '2',
    title: 'Vintage Levi\'s 501 Jeans - Size 32x30',
    description: 'Authentic vintage Levi\'s 501 jeans from the 90s. Perfect fade and fit. These are getting harder to find in this condition. True vintage denim lovers will appreciate these.',
    price: 85,
    category: 'Fashion',
    condition: 'good',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[1],
    location: 'Brooklyn, NY',
    postedAt: '2024-01-18',
    views: 456,
    likes: 23,
    saves: 12,
    isLiked: true,
    isSaved: false,
    tags: ['Vintage', 'Levi\'s', 'Denim', '90s'],
    specifications: {
      'Size': '32x30',
      'Era': '1990s',
      'Material': '100% Cotton',
      'Fit': 'Regular'
    }
  },
  {
    id: '3',
    title: 'MacBook Air M2 - Midnight 512GB',
    description: 'Like new MacBook Air with M2 chip. Barely used, purchased 3 months ago. Comes with original packaging and charger. Perfect for students and professionals.',
    price: 1149,
    originalPrice: 1399,
    category: 'Electronics',
    condition: 'like-new',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[0],
    location: 'San Francisco, CA',
    postedAt: '2024-01-19',
    views: 892,
    likes: 67,
    saves: 45,
    isLiked: false,
    isSaved: true,
    tags: ['MacBook', 'Apple', 'Laptop', 'M2'],
    specifications: {
      'Processor': 'Apple M2',
      'Storage': '512GB SSD',
      'RAM': '8GB',
      'Color': 'Midnight'
    }
  },
  {
    id: '4',
    title: 'Calculus Textbook Bundle - Stewart 8th Edition',
    description: 'Complete calculus textbook set with solutions manual. Minimal highlighting, all pages intact. Perfect for college students. Saved me hundreds during my studies!',
    price: 120,
    originalPrice: 350,
    category: 'Books',
    condition: 'good',
    images: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[2],
    location: 'Austin, TX',
    postedAt: '2024-01-17',
    views: 234,
    likes: 8,
    saves: 15,
    isLiked: false,
    isSaved: false,
    tags: ['Textbook', 'Calculus', 'Math', 'College'],
    specifications: {
      'Edition': '8th Edition',
      'Author': 'James Stewart',
      'Condition': 'Good',
      'Pages': '1368'
    }
  },
  {
    id: '5',
    title: 'Adjustable Dumbbell Set - 5-50lbs',
    description: 'Space-saving adjustable dumbbells, perfect for home gym. Barely used, selling due to move. Quick adjustment mechanism works smoothly. Great for full body workouts.',
    price: 299,
    originalPrice: 449,
    category: 'Sports',
    condition: 'like-new',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594737626072-90dc274bc2dd?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[3],
    location: 'Denver, CO',
    postedAt: '2024-01-16',
    views: 678,
    likes: 34,
    saves: 28,
    isLiked: false,
    isSaved: false,
    tags: ['Fitness', 'Dumbbells', 'Home Gym', 'Weights'],
    specifications: {
      'Weight Range': '5-50 lbs each',
      'Material': 'Cast Iron',
      'Adjustment': 'Quick-Select',
      'Warranty': 'Remaining 1 year'
    }
  },
  {
    id: '6',
    title: 'Mid-Century Modern Coffee Table',
    description: 'Stunning walnut coffee table in excellent condition. Authentic mid-century piece with beautiful wood grain. Perfect centerpiece for any living room. No pets, no smoking home.',
    price: 450,
    category: 'Home',
    condition: 'good',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'
    ],
    seller: sampleUsers[4],
    location: 'Portland, OR',
    postedAt: '2024-01-15',
    views: 567,
    likes: 41,
    saves: 33,
    isLiked: true,
    isSaved: true,
    tags: ['Furniture', 'Mid-Century', 'Coffee Table', 'Walnut'],
    specifications: {
      'Material': 'Walnut Wood',
      'Dimensions': '48"L x 24"W x 16"H',
      'Era': '1960s',
      'Condition': 'Original Finish'
    }
  }
];

// Sample Comments
export const sampleComments: Comment[] = [
  {
    id: '1',
    user: sampleUsers[1],
    content: 'Is this still available? The condition looks great in the photos!',
    timestamp: '2024-01-20T10:30:00Z',
    likes: 2,
    isLiked: false
  },
  {
    id: '2',
    user: sampleUsers[2],
    content: 'Would you consider $850? I can pick up today.',
    timestamp: '2024-01-20T11:45:00Z',
    likes: 0,
    isLiked: false
  },
  {
    id: '3',
    user: sampleUsers[3],
    content: 'Great seller! Bought from them before, highly recommend.',
    timestamp: '2024-01-20T14:20:00Z',
    likes: 5,
    isLiked: true
  }
];

// Sample Messages
export const sampleMessages: Message[] = [
  {
    id: '1',
    sender: sampleUsers[1],
    receiver: sampleUsers[0],
    content: 'Hi! Is the iPhone still available?',
    timestamp: '2024-01-20T09:00:00Z',
    isRead: true,
    productId: '1',
    type: 'text'
  },
  {
    id: '2',
    sender: sampleUsers[0],
    receiver: sampleUsers[1],
    content: 'Yes, it is! Are you interested in seeing more photos?',
    timestamp: '2024-01-20T09:15:00Z',
    isRead: true,
    type: 'text'
  },
  {
    id: '3',
    sender: sampleUsers[1],
    receiver: sampleUsers[0],
    content: 'That would be great! Also, is the price negotiable?',
    timestamp: '2024-01-20T09:30:00Z',
    isRead: false,
    type: 'text'
  }
];

// Sample Chats
export const sampleChats: Chat[] = [
  {
    id: '1',
    participants: [sampleUsers[0], sampleUsers[1]],
    lastMessage: sampleMessages[2],
    unreadCount: 1,
    product: sampleProducts[0]
  },
  {
    id: '2',
    participants: [sampleUsers[0], sampleUsers[2]],
    lastMessage: {
      id: '4',
      sender: sampleUsers[2],
      receiver: sampleUsers[0],
      content: 'Thanks for the quick response!',
      timestamp: '2024-01-19T16:20:00Z',
      isRead: true,
      type: 'text'
    },
    unreadCount: 0,
    product: sampleProducts[2]
  }
];

// Sample Notifications
export const sampleNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: sampleUsers[1],
    content: 'liked your iPhone 14 Pro Max',
    timestamp: '2024-01-20T12:30:00Z',
    isRead: false,
    productId: '1'
  },
  {
    id: '2',
    type: 'message',
    user: sampleUsers[2],
    content: 'sent you a message about MacBook Air',
    timestamp: '2024-01-20T11:15:00Z',
    isRead: false,
    productId: '3'
  },
  {
    id: '3',
    type: 'save',
    user: sampleUsers[3],
    content: 'saved your Adjustable Dumbbell Set',
    timestamp: '2024-01-20T10:45:00Z',
    isRead: true,
    productId: '5'
  }
];

// Categories
export const categories = [
  'Electronics',
  'Fashion',
  'Home',
  'Books',
  'Sports',
  'Beauty',
  'Automotive',
  'Art',
  'Music',
  'Games'
];

// Trending Products (subset of main products for feed)
export const trendingProducts = [
  sampleProducts[0], // iPhone
  sampleProducts[2], // MacBook
  sampleProducts[5], // Coffee Table
  sampleProducts[1], // Vintage Jeans
  sampleProducts[4], // Dumbbells
];