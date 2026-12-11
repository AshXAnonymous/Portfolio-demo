export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
]

export const projects = [
  {
    id: 'still', number: '01', name: 'STILL', category: 'Skincare campaign',
    image: '/images/still.webp', alt: 'A dark skincare bottle on a limestone plinth in directional light',
    line: 'The quiet in your routine.',
    description: 'A skincare campaign that gives a daily gesture room to breathe. Soft stone, hard light and sparse copy set the pace for a series of quiet product-led ads.',
    scope: 'Art direction / Paid social / Campaign design',
  },
  {
    id: 'mono', number: '02', name: 'MONO', category: 'Contemporary fashion campaign',
    image: '/images/mono.webp', alt: 'Fashion portrait in profile against a sunlit concrete wall',
    line: 'Less, in form.',
    description: 'A fashion study in silhouette. The campaign uses strong crops, spare type and a single directional light to make the cut of the clothes the focus.',
    scope: 'Creative direction / Editorial / Paid social',
  },
  {
    id: 'ritual', number: '03', name: 'RITUAL', category: 'Lifestyle & beverage campaign',
    image: '/images/ritual.webp', alt: 'A dark beverage can with condensation on a rough slate pedestal',
    line: 'Make it a ritual.',
    description: 'A beverage launch concept built around the moment before the first sip. Condensation, low light and tactile surfaces give the campaign a recognisable visual language.',
    scope: 'Concept / Art direction / Campaign design',
  },
]

export const services = [
  { number: '01', title: 'Creative Strategy', description: 'Research-led concepts and clear creative direction built around the audience.', project: 'mono', treatment: 'strategy' },
  { number: '02', title: 'Paid Social Creative', description: 'Attention-grabbing advertising assets designed for social-first campaigns.', project: 'still', treatment: 'social' },
  { number: '03', title: 'Brand & Visual Design', description: 'Distinctive visual systems that create consistency and recognition.', project: 'ritual', treatment: 'brand' },
  { number: '04', title: 'Content & Campaign Design', description: 'Campaign assets, editorial compositions, and creative storytelling.', project: 'mono', treatment: 'campaign' },
]

export const process = [
  { number: '01', title: 'Discover', description: 'Understand the brand, audience and business goals.' },
  { number: '02', title: 'Define', description: 'Establish creative direction and identify meaningful opportunities.' },
  { number: '03', title: 'Create', description: 'Translate strategy into thoughtful visual experiences.' },
  { number: '04', title: 'Refine', description: 'Improve, test and prepare the final creative assets.' },
]

export const principles = [
  'Direct creative collaboration',
  'Thoughtful design decisions',
  'Clear and efficient communication',
  'Consistent visual systems',
  'Creative work informed by business objectives',
]
