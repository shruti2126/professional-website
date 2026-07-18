export type ExperienceItem = {
  company: string
  role: string
  period: string
  location?: string
  bullets: string[]
}

export type ProjectItem = {
  name: string
  description: string
  tags: string[]
  links?: { label: string; href: string }[]
}

export type EducationItem = {
  school: string
  degree: string
  period: string
}

export const site = {
  name: 'Shruti Sharma',
  role: 'Software Engineer',
  headline: 'Building scalable, user-centric products.',
  location: 'Remote / India',
  email: 'contact@example.com',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/shrutisharma26' },
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'Email', href: 'mailto:contact@example.com' },
  ],
}

export const about = {
  summary:
    'Software engineer focused on frontend platforms, performance, and delightful UX. Experienced across React/Next.js and Node.js.',
}

export const experience: ExperienceItem[] = [
  {
    company: 'Your Company',
    role: 'Software Engineer',
    period: '2022 — Present',
    bullets: [
      'Own end-to-end delivery of features across React/Next.js.',
      'Collaborate with design and product to iterate quickly.',
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    name: 'Portfolio Website',
    description:
      'This site. Built with Next.js App Router and Tailwind for speed and accessibility.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    links: [
      { label: 'Live', href: '/' },
    ],
  },
]

export const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
]

export const education: EducationItem[] = [
  { school: 'Your University', degree: 'B.Tech, Computer Science', period: '2018 — 2022' },
]

