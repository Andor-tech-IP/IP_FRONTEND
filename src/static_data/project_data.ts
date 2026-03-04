import type { Project } from "../types/Project";
export const projects: Project[] = [
  {
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce application with payment gateway integration, product management, and user authentication.',
    status: 'active',
    startDate: '2025-11-01',
    endDate: '2025-12-30',
    progress: 80,
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    links: [
      { type: 'github', url: 'https://github.com/user/ecommerce-platform', label: 'Repository' },
      { type: 'live', url: 'https://ecommerce-demo.vercel.app', label: 'Live Demo' },
      { type: 'documentation', url: 'https://docs.ecommerce-demo.com', label: 'Documentation' }
    ]
  },
  {
    name: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates, team collaboration features, and project tracking.',
    status: 'active',
    startDate: '2025-11-15',
    endDate: '2026-01-15',
    progress: 65,
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    links: [
      { type: 'github', url: 'https://github.com/user/task-manager', label: 'Repository' },
      { type: 'live', url: 'https://task-manager-demo.netlify.app', label: 'Live Demo' },
      { type: 'figma', url: 'https://figma.com/file/task-manager-design', label: 'Design File' }
    ]
  },
  {
    name: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects, skills, and professional experience with modern design.',
    status: 'completed',
    startDate: '2025-10-01',
    endDate: '2025-11-30',
    progress: 100,
    technologies: ['React', 'Next.js', 'CSS Modules'],
    links: [
      { type: 'github', url: 'https://github.com/user/portfolio', label: 'Repository' },
      { type: 'live', url: 'https://alexmartinez.dev', label: 'Visit Site' }
    ]
  }
];