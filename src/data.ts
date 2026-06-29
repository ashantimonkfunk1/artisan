import { Service, WhyChooseUsItem, WorkStep } from './types';

export const SERVICES: Service[] = [
  {
    id: 'metal-works',
    name: 'Metal Works',
    description: 'Custom gates, burglar-proof bars, structural steel, and precision welding with high-durability finishes.',
    iconName: 'Hammer'
  },
  {
    id: 'masons',
    name: 'Masons',
    description: 'Expert tiling, block laying, rendering, foundation work, and structural plastering with meticulous finishing.',
    iconName: 'LayoutGrid'
  },
  {
    id: 'painters',
    name: 'Painters & Decorators',
    description: 'Flawless interior and exterior painting, premium wall prep, customized color consultations, and wallpaper design.',
    iconName: 'Paintbrush'
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    description: 'Complete plumbing layouts, leak resolution, bathroom and kitchen sanitary wares, water pumps, and tank connections.',
    iconName: 'Droplet'
  },
  {
    id: 'woodworks',
    name: 'Woodworks & Carpentry',
    description: 'Custom kitchen cabinets, modern wooden doors, roofing frames, furniture design, and detailed woodwork repairs.',
    iconName: 'Wrench'
  },
  {
    id: 'electricals',
    name: 'Electrical Services',
    description: 'Safe house/office wiring, fault finding, DB board installations, solar setup, smart lighting, and generator changeovers.',
    iconName: 'Zap'
  },
  {
    id: 'decor',
    name: 'Exterior & Interior Decor',
    description: 'Bespoke POP ceilings, 3D wall panels, garden landscaping, modern office partitionings, and full-space design.',
    iconName: 'Sparkles'
  },
  {
    id: 'cleaning',
    name: 'Home & Office Cleaning',
    description: 'Post-construction deep cleaning, moving-in sanitation, routine home washing, and corporate space disinfection.',
    iconName: 'Trash2'
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'trusted',
    title: 'Trusted Professionals',
    description: 'Every artisan undergoes rigorous skill assessment, background verification, and training to ensure you receive top-tier, trustworthy professionals.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'fast',
    title: 'Fast Delivery',
    description: 'We respect your schedules. Our streamlined dispatch system matches you with the nearest certified team to start work promptly.',
    iconName: 'Zap'
  },
  {
    id: 'quality',
    title: 'Quality Guaranteed',
    description: 'We stand by our craftsmanship. If you are not satisfied with the standard of work, our group leader guarantees correction with zero hassle.',
    iconName: 'Award'
  },
  {
    id: 'security',
    title: 'Client & Artisan Security',
    description: 'Your safety is our priority. Every job is insured and fully registered, protecting both your physical property and our workers.',
    iconName: 'Lock'
  },
  {
    id: 'leadership',
    title: 'Group Leader Accountability',
    description: 'Unlike direct hires, every job has an assigned Supervisor or Group Leader who manages quality control, timelines, and communications so you don’t have to.',
    iconName: 'Users'
  }
];

export const WORK_PROCESS: WorkStep[] = [
  {
    stepNumber: 1,
    title: 'Client Contacts Us',
    description: 'Submit your request via our simple booking form below or initiate a fast chat with our operations desk over WhatsApp.'
  },
  {
    stepNumber: 2,
    title: 'Site Inspection & Quotation',
    description: 'Our experienced surveyors visit your site to understand the exact scope of works and deliver a transparent, fair price estimate.'
  },
  {
    stepNumber: 3,
    title: 'Confirmation & Payment',
    description: 'Review the project quote. Confirm and secure your schedule through safe mobile money, local bank transfer, or card options.'
  },
  {
    stepNumber: 4,
    title: 'Assign Artisan & Group Leader',
    description: 'We handpick qualified artisans specializing in your requested task and assign a dedicated Group Leader to supervise the workflow.'
  },
  {
    stepNumber: 5,
    title: 'Work in Progress',
    description: 'Our skilled hands deliver on-site work adhering to strict safety standards, keeping a clean site and respecting your space.'
  },
  {
    stepNumber: 6,
    title: 'Quality Check & Completion',
    description: 'The Group Leader conducts a rigorous quality audit with you present to ensure everything aligns with specifications.'
  },
  {
    stepNumber: 7,
    title: 'Client Satisfaction & Support',
    description: 'We complete the job, hand over the site, and follow up with a warranty period to guarantee long-term peace of mind.'
  }
];
