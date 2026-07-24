// Built-in proposal templates. Pure data — safe to import from both client
// components and server routes (no server-only dependencies).

export interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  emoji: string;
  iconBg: string;
  sections: string[];
}

export const PROPOSAL_TEMPLATES: ProposalTemplate[] = [
  {
    id: 'mobile-app',
    name: 'Mobile App Proposal',
    description: 'Perfect for iOS, Android or cross-platform mobile app development projects.',
    emoji: '📱',
    iconBg: '#eef2ff',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Project Scope',
      'Features & Deliverables',
      'Timeline & Milestones',
      'Investment & Pricing',
      'Terms & Conditions',
    ],
  },
  {
    id: 'shopify-store',
    name: 'Shopify Store Proposal',
    description: 'For Shopify store design, development and customization projects.',
    emoji: '🛍️',
    iconBg: '#fdf2f8',
    sections: [
      'Cover Page',
      'Store Overview',
      'Design & Theme',
      'Features & Apps',
      'Timeline & Investment',
      'Terms & Conditions',
    ],
  },
  {
    id: 'website',
    name: 'Website Proposal',
    description: 'Ideal for business websites, landing pages and corporate web projects.',
    emoji: '🌐',
    iconBg: '#eff6ff',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Scope of Work',
      'Design & Pages',
      'Timeline & Investment',
      'Terms & Conditions',
    ],
  },
  {
    id: 'saas',
    name: 'SaaS Proposal',
    description: 'For SaaS platforms, web applications and software products.',
    emoji: '📦',
    iconBg: '#fff7ed',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Problem & Solution',
      'Core Features',
      'Technical Architecture',
      'Timeline & Milestones',
      'Investment & Pricing',
      'Terms & Conditions',
    ],
  },
  {
    id: 'marketplace',
    name: 'Marketplace Proposal',
    description: 'For multi-vendor marketplace platforms and booking solutions.',
    emoji: '🏪',
    iconBg: '#f0fdf4',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Marketplace Model',
      'Core Features',
      'User Roles & Flows',
      'Timeline & Milestones',
      'Investment & Pricing',
      'Terms & Conditions',
    ],
  },
  {
    id: 'ai-product',
    name: 'AI Product Proposal',
    description: 'For AI tools, automation platforms and machine learning solutions.',
    emoji: '✨',
    iconBg: '#faf5ff',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Problem & AI Approach',
      'Features & Capabilities',
      'Data & Model Strategy',
      'Timeline & Milestones',
      'Investment & Pricing',
      'Terms & Conditions',
    ],
  },
  {
    id: 'web-app',
    name: 'Web App Proposal',
    description: 'For custom web applications and admin dashboards.',
    emoji: '🖥️',
    iconBg: '#eef2ff',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Project Scope',
      'Features & Modules',
      'Timeline & Milestones',
      'Investment & Pricing',
      'Terms & Conditions',
    ],
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design Proposal',
    description: 'For UI/UX design projects, wireframes, prototypes and design systems.',
    emoji: '🎨',
    iconBg: '#fdf2f8',
    sections: [
      'Cover Page',
      'Design Approach',
      'Deliverables',
      'Timeline & Investment',
      'Terms & Conditions',
    ],
  },
  {
    id: 'general',
    name: 'General Proposal',
    description: 'General purpose proposal template that works for most projects.',
    emoji: '📄',
    iconBg: '#f8fafc',
    sections: [
      'Cover Page',
      'Executive Summary',
      'Scope of Work',
      'Deliverables',
      'Timeline & Investment',
      'Terms & Conditions',
    ],
  },
];

export function getProposalTemplateById(id: string): ProposalTemplate | undefined {
  return PROPOSAL_TEMPLATES.find((t) => t.id === id);
}
