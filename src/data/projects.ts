export interface Project {
  id: string
  name: string
  summary: string
  features: string[]
  stack: string[]
  preview?: 'estalytix' | 'swiift'
  /** Put real screenshots in /public/projects and set e.g. '/projects/estalytix.webp'. Replaces the illustration. */
  screenshot?: string
  status?: string
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'estalytix',
    name: 'Estalytix',
    summary:
      'A real estate management SaaS platform, designed to help prevent a property from being sold or reserved more than once.',
    features: ['Property management', 'Estate management', 'Customer relationship management', 'Reservations', 'Financial dashboards', 'Payment tracking', 'Agent management', 'Property documentation'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma'],
    preview: 'estalytix',
  },
  {
    id: 'swiift',
    name: 'Swiift',
    summary: 'An online transportation and bus ticket booking platform.',
    features: ['Booking interfaces', 'Refund management', 'Rescheduling', 'Cancellation', 'Notifications'],
    stack: ['Django', 'Python', 'MySQL', 'Tailwind CSS'],
    preview: 'swiift',
  },
  { id: 'shelfspace', name: 'ShelfSpace', summary: 'A mobile application project.', features: [], stack: [] },
  { id: 'campus-connect', name: 'Campus Connect', summary: 'A student-oriented digital platform.', features: [], stack: [] },
]
