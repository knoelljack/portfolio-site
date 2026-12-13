import type { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    slug: 'northern-trust',
    title: 'Northern Trust',
    context: 'Marketing site for Northern Trust Wealth Management',
    hint: 'React, Java, AEM',
    summary:
      'Built 50+ reusable React components on a six-engineer team, plus the AEM content models, Sling Models and theming that let 10+ authors publish pages without developer support.',
    technologies: ['React', 'Java', 'AEM', 'TypeScript'],
    image: '/work/northern-trust.jpg',
    figure: { value: '50+', label: 'React components' },
    link: 'https://www.northerntrust.com/united-states/what-we-do/wealth-management',
    linkLabel: 'northerntrust.com',
  },
  {
    slug: 'caredx',
    title: 'CareDx',
    context: 'Corporate site for a transplant healthcare company',
    hint: 'Next.js, Contentful',
    // TODO(jack): confirm the Contentful, live-preview and lead-gating work was for CareDx.
    summary:
      'One of two engineers on a 32-page Next.js App Router build. Mapped 30+ Contentful content types to about 30 React Server Components, with live preview, lead-gating and geo-aware content.',
    technologies: ['Next.js', 'React', 'TypeScript', 'CMS'],
    image: '/work/caredx.jpg',
    figure: { value: '32', label: 'pages on the App Router' },
    link: 'https://www.caredx.com/',
    linkLabel: 'caredx.com',
  },
  {
    slug: 'drive-stories',
    title: 'Drive Stories',
    context: 'iOS and CarPlay app with GPS-driven AI stories',
    hint: 'React Native, CarPlay',
    summary:
      'Sole engineer. Built the React Native app and a serverless Cloudflare Workers backend with APIs, caching and OpenAI story generation, and shipped it to the App Store in about four months.',
    technologies: ['React Native', 'CarPlay', 'OpenAI', 'Cloudflare Workers'],
    plate: {
      rows: [
        { label: 'App', value: 'React Native, CarPlay' },
        { label: 'API', value: 'Cloudflare Workers' },
        { label: 'AI', value: 'OpenAI' },
      ],
      note: 'Ships in the App Store',
    },
    figure: { value: '1', label: 'engineer, app and backend' },
    link: 'https://apps.apple.com/us/app/drive-stories/id6743227880',
    linkLabel: 'App Store',
  },
  {
    slug: 'vanguard-renewables',
    title: 'Vanguard Renewables',
    context: 'Corporate site for a renewable energy company',
    hint: 'Next.js, GraphQL',
    // TODO(jack): summary is thin; say more about your part in the build.
    summary:
      'Built the site in Next.js on DatoCMS, with a GraphQL data layer optimized to a perfect 100 Lighthouse score.',
    technologies: ['Next.js', 'GraphQL', 'DatoCMS', 'SCSS'],
    image: '/work/vanguard.jpg',
    figure: { value: '100', label: 'Lighthouse score' },
    link: 'https://www.vanguardrenewables.com/',
    linkLabel: 'vanguardrenewables.com',
  },
  {
    slug: 'edenspiekermann',
    title: 'Edenspiekermann',
    context: 'Portfolio and marketing site for a design studio',
    hint: 'Next.js, DatoCMS',
    // TODO(jack): summary is thin; say more about your part in the build.
    summary:
      'Built the studio’s own site in Next.js on DatoCMS, with generated GraphQL types and Framer Motion. Sub-second global TTFB and zero runtime errors.',
    technologies: ['Next.js', 'DatoCMS', 'GraphQL Codegen', 'Framer Motion'],
    image: '/work/edenspiekermann.jpg',
    figure: { value: '<1s', label: 'global TTFB' },
    link: 'https://www.edenspiekermann.com/',
    linkLabel: 'edenspiekermann.com',
  },
  {
    slug: 'eyepromise',
    title: 'EyePromise',
    context: 'Shopify storefront for an eye health brand',
    hint: 'Shopify, Liquid',
    summary:
      'Took a WCAG-compliant storefront from Figma to launch in four months, with a reusable Liquid component and merchandising system.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'Custom apps'],
    image: '/work/eyepromise.jpg',
    figure: { value: '4 mo', label: 'Figma to launch' },
    link: 'https://eyepromise.com/',
    linkLabel: 'eyepromise.com',
  },
  {
    slug: 'selby-lane',
    title: 'Selby Lane',
    context: 'Client dashboard for a private equity firm',
    hint: 'React, Node.js, Lambda',
    // TODO(jack): summary is thin; say more about your part in the build.
    summary:
      'Built a secure client dashboard in React and TypeScript on Node.js and AWS Lambda, with JWT authentication and portfolio management.',
    technologies: ['React', 'TypeScript', 'Node.js', 'AWS Lambda'],
    image: '/work/selby-lane.jpg',
    link: 'https://selbylane.com/',
    linkLabel: 'selbylane.com',
  },
];

/** The stack by group, from the language up front to the platform underneath. */
export const STACK = [
  ['Languages', ['TypeScript', 'JavaScript', 'SQL', 'Liquid']],
  ['Frameworks', ['React', 'Next.js', 'React Native', 'Node.js']],
  ['Styling', ['Tailwind', 'Sass', 'CSS', 'Figma']],
  ['Data', ['GraphQL', 'Contentful', 'DatoCMS', 'AEM', 'MongoDB']],
  ['Testing', ['Vitest', 'Storybook', 'GitHub Actions']],
  ['Platform', ['Vercel', 'Cloudflare Workers', 'Shopify']],
] as const;

export const EMAIL = 'knoelljack@gmail.com';
export const LOCATION = 'California';
