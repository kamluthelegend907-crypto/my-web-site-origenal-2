
import { PortfolioItem, PricingPlan, Testimonial } from './types';

export const WHATSAPP_NUMBER = "+919340040097";
export const WHATSAPP_LINK = `https://wa.me/919340040097?text=Hi%20I%20want%20a%20website%20for%20my%20restaurant`;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Urban Sips Cafe',
    subtitle: 'Modern Coffee Shop • Pune',
    description: 'Created a minimalist ordering platform for a modern coffee shop and bakery, focusing on seamless user experience.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw04yVDKhMTXuLPah--yCVpm4NgV8MSvHakvpy7RMTbuVfxlD8L5B7wOGCCs0zrLk9yM6kbbrlxYgQgEopiknMsyg-cIZc-zQULGaSXBuTM3r6xGjlmb8FQ1BoXl3JEV9pIDvETerR1mQ2_tla9AxMGOcTb2yN1Yaw00T8znN9WfTnLqVXjFLdlhHfGl7r6J_1Acmo5lAM9GRgp41H3CCeEH6lXl2AcCUtachQdbD0nAVuBT1tuwe1IYkDgcRTI1Pf8Zl0rOazJuY'
  },
  {
    id: '2',
    title: 'Sher-e-Punjab Dhaba',
    subtitle: 'Authentic Indian • Highway Hub',
    description: 'Designed a vibrant website showcasing traditional Punjabi heritage and rich culinary menu.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALaYSjA1wsIG6xLKDFdmTmSwM1Wo9xOCzJut-z8Y2MJJ5tEIoPG8lLFFr-pkQkHejjYpg2d8dBaG3CSikbcBjC6xEU4WLdXLn2jbgI0ui2ey0EHttL1t7QdqhLnnqQNKBMIOedEFt6k9hzJ6DNdXHy3N7odHB515W79EG904GSluW39OzAUj6lTAXlV6WgxEc9n2c2V4Nft2ACbdWL_0Lr-44_0x5NzMfccpMMs0bsqLCu_BHpEzXSLV1R5wShMJeVxSEWaCjPfg8'
  },
  {
    id: '3',
    title: "L'Artiste Fine Dining",
    subtitle: 'Premium French Cuisine • Mumbai',
    description: 'Developed a responsive reservation system for high-traffic dining, increasing online bookings by 40%.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-a24rwik2C8Q8FHqc28rwoVb9M0j_N67Z6V9LM7qBXURArUW2zhoTUCalDUKRjKImL_17xcr4huFyd57zi72GgzpOGcI8dcyFn0C3hZehTKAaB7uV5b-RqjP9N2JOH7WRbVWiaYECAmliW8uSd1SEexr71_iNzLvEivyBAG-TCCoEcSjQ9uVhjq1V8nDIJPUp_bQyewmPoO9rkRgKGYvdsQ3uR5DBbHuIb36aBt2M5dIjvE9_3VrShBQs6AMwSLUJjbJbSMUGbHc'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '₹5,000',
    features: [
      '1 page website (Home + Menu)',
      'Google Map embed',
      'Mobile responsive',
      'Basic contact form',
      '7 days support',
      '2 free revisions'
    ],
    note: 'Note: No SEO, No booking, No unlimited revisions'
  },
  {
    name: 'Growth ⭐',
    price: '₹8,000',
    isPopular: true,
    features: [
      '2–4 pages website',
      'Proper menu with images',
      'WhatsApp + Call button',
      'Table booking form',
      'Basic SEO setup',
      'Google Business optimization',
      '1 month support',
      '4 free revisions'
    ]
  },
  {
    name: 'Pro',
    price: '₹15,000',
    features: [
      'Online ordering system',
      'Razorpay integration',
      'Speed optimization',
      'On-page SEO advanced',
      'Social media integration',
      'Review section',
      'In-built AI chat support',
      '3 months support',
      '5 revisions'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    content: "Before SwiftWeb Studio, we relied only on Zomato and lost 25% in commissions. Now our customers order directly on WhatsApp. The site paid for itself in 15 days!",
    author: "Rahul Sharma",
    role: "Owner",
    business: "The Curry Bowl",
    rating: 5
  },
  {
    id: 't2',
    content: "The 3-day delivery promise is real. I contacted them on Monday, and by Thursday evening, my boutique cafe's menu was live and accepting orders.",
    author: "Priya Iyer",
    role: "Founder",
    business: "Bloom Coffee & Co.",
    rating: 5
  },
  {
    id: 't3',
    content: "As a highway dhaba owner, I didn't think I needed a website. But their Google Business optimization alone increased our weekend footfall significantly.",
    author: "Sardar Singh",
    role: "Proprietor",
    business: "Sher-e-Punjab Dhaba",
    rating: 4
  },
  {
    id: 't4',
    content: "The AI features they integrated are incredible. The WhatsApp system handles basic queries automatically, leaving my staff free to focus on the kitchen.",
    author: "Anita Desai",
    role: "Manager",
    business: "L'Artiste Fine Dining",
    rating: 5
  }
];
