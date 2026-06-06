import {
  Clock,
  Globe,
  Images,
  Palette,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export const IMAGES = {
  hero1: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  hero2: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
  hero3: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  showcase: [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80',
    'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&q=80',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&q=80',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&q=80',
  ],
  portfolioPhoto: [
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80', title: 'Mountain Sunset' },
    { src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&q=80', title: 'Winter Solitude' },
    { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80', title: 'Misty Peaks' },
    { src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&q=80', title: 'Open Fields' },
    { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80', title: 'Alpine Vista' },
    { src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&q=80', title: 'Coastal Light' },
    { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80', title: 'Golden Hills' },
    { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80', title: 'Ridge Walk' },
  ],
  portfolioArch: [
    { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80', title: 'Urban Tower' },
    { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80', title: 'Modern Curve' },
    { src: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=400&q=80', title: 'White Space' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80', title: 'Office Design' },
  ],
  blog1: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
  blog2: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
  blog3: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=280&q=80',
  team: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&q=80',
  business: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=280&q=80',
  map: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&q=80',
  ctaBg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
  avatar1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  avatar2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  avatar3: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  thumb1: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=120&q=80',
  thumb2: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=120&q=80',
} as const;

export const SLIDES = [
  {
    title: ['Adora is a ', 'new kind', ' of ', 'premium', ' site template.'],
    description:
      'Show off your work with this easy-to-customize and fully featured site template. Choose between unlimited color schemes and 3 unique featured slider options.',
    image: IMAGES.hero1,
    alt: 'Business analytics dashboard on tablet',
  },
  {
    title: ['Build your ', 'dream website', ' with ', 'ease', ' today.'],
    description:
      'Grid-based layout making the content easy to move around and edit. Modern React architecture with detailed documentation included for your convenience.',
    image: IMAGES.hero2,
    alt: 'Developer working on laptop',
  },
  {
    title: ['Showcase your ', 'portfolio', ' with ', 'style', '.'],
    description:
      'Four unique portfolio layouts, video support, widget integration, and a working contact form — everything you need to impress your clients.',
    image: IMAGES.hero3,
    alt: 'Creative team collaboration',
  },
] as const;

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const FEATURES: Feature[] = [
  {
    title: 'Unlimited Colors',
    description:
      'Choose between unlimited color schemes with full control over background and heading colors. Customize your site to match your brand identity perfectly.',
    icon: Palette,
  },
  {
    title: 'Full Width Slider',
    description:
      'Three unique featured sliders to choose from, including video support. Create stunning first impressions with smooth transitions and eye-catching visuals.',
    icon: Images,
  },
  {
    title: 'Cross Browser Compatible',
    description:
      'Tested and optimized for all major browsers including Chrome, Firefox, Safari, Opera, and Edge. Your site looks great everywhere.',
    icon: Globe,
  },
  {
    title: 'Save Yourself Time',
    description:
      'Component-based React architecture makes content easy to move around and edit. Pre-built pages and components help you launch faster than ever.',
    icon: Clock,
  },
  {
    title: 'Get Started Today',
    description:
      'Built with TypeScript, Vite, and Tailwind CSS. Working contact form, animated sections, and all template files ready to deploy.',
    icon: Rocket,
  },
  {
    title: 'Giving You the Tools',
    description:
      'Everything you need to build a professional business website. Portfolio layouts, blog pages, sidebar templates, and contact forms all included.',
    icon: Wrench,
  },
];

export const STATS = [
  { value: 416, suffix: '+', label: 'Happy Clients' },
  { value: 150, suffix: '+', label: 'Projects Done' },
  { value: 12, suffix: '', label: 'Team Members' },
  { value: 8, suffix: '', label: 'Years Experience' },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Adora transformed our online presence completely. The clean design and easy customization made it the perfect choice for our agency.',
    name: 'James Mitchell',
    role: 'CEO, Mitchell & Co.',
    avatar: IMAGES.avatar1,
  },
  {
    quote:
      'The portfolio layouts are stunning and the responsive design works flawlessly across all devices. Our clients love the professional look.',
    name: 'Sarah Chen',
    role: 'Creative Director, PixelLab',
    avatar: IMAGES.avatar2,
  },
  {
    quote:
      'We launched our business website in just two days using Adora. The React component architecture saved us countless hours of development.',
    name: 'David Rodriguez',
    role: 'Founder, StartupHub',
    avatar: IMAGES.avatar3,
  },
] as const;

export const BLOG_POSTS = [
  {
    title: 'Sample blog post title here',
    comments: 5,
    author: 'Admin',
    category: 'Uncategorized',
    date: 'March 5, 2011',
    image: IMAGES.blog1,
    excerpt: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    ],
  },
  {
    title: 'Design trends shaping the future of web',
    comments: 12,
    author: 'Admin',
    category: 'Design',
    date: 'February 18, 2011',
    image: IMAGES.blog2,
    excerpt: [
      'Explore the latest design trends that are transforming how businesses present themselves online. From minimalist layouts to bold typography.',
      'Minimalism continues to dominate, but with a twist — bold accent colors and dynamic animations are bringing flat designs to life.',
    ],
  },
  {
    title: 'Building a successful portfolio website',
    comments: 8,
    author: 'Admin',
    category: 'Portfolio',
    date: 'January 22, 2011',
    image: IMAGES.blog3,
    excerpt: [
      'Your portfolio is your digital storefront. Whether you\'re a photographer, designer, or agency, the right portfolio layout can make all the difference.',
      'We break down the essential elements: high-quality imagery, clear categorization, intuitive navigation, and responsive design.',
    ],
  },
] as const;

export const SIDEBAR_LINKS = [
  'Why use Adora?',
  'Meet the staff',
  'Company History',
  'Work with us',
  'Past Clients',
  'Get in touch',
] as const;

export const NAV_ITEMS = [
  {
    label: 'Home',
    path: '/',
    children: [
      { label: 'Homepage 1', path: '/' },
      { label: 'Homepage 2', path: '/' },
      { label: 'Homepage 3', path: '/' },
    ],
  },
  {
    label: 'Styles',
    path: '/sidebar',
    children: [
      { label: 'Right Sidebar', path: '/sidebar' },
      { label: 'Left Sidebar', path: '/sidebar' },
      { label: 'Full Width', path: '/' },
    ],
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    children: [
      { label: 'Four Column', path: '/portfolio' },
      { label: 'Three Column', path: '/portfolio' },
      { label: 'Two Column', path: '/portfolio' },
    ],
  },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
] as const;
