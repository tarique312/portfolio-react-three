import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { DashboardState, SimulationConfig, PortfolioItem } from '../types';

const DEFAULT_CONFIG: SimulationConfig = {
  nodeCount: 150,
  repulsionForce: 1.5,
  repulsionRadius: 3.5,
  dampingFactor: 0.94,
  speedFactor: 0.6,
  theme: 'neon'
};

const SEED_PORTFOLIO_ITEMS: PortfolioItem[] = [
  // 1. Projects
  {
    id: 'proj-oap',
    title: 'OAP Sync Integration',
    subtitle: 'AWS Event-Driven Architecture sync',
    description: 'Designed a cloud migration synchronization pipeline process managing serverless data assets. Built automated triggers linking Amazon S3 lifecycle buckets to SNS notification brokers, scaling Node.js file transfers dynamically via Lambda routines.',
    tech: ['AWS Lambda', 'AWS SNS', 'Amazon S3', 'Node.js', 'DynamoDB', 'TypeScript'],
    category: 'project',
    x: -2.2,
    y: 1.8,
    z: -0.5
  },
  {
    id: 'proj-mevakart',
    title: 'Mevakart',
    subtitle: 'MERN Transaction E-Commerce Engine',
    description: 'Developed a comprehensive B2C shopping gateway resolving customer order checkpoints. Configured Razorpay transaction APIs, styled custom Tailwind panels, and designed MongoDB indexing schemes mapping shopping collections.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay', 'Tailwind CSS'],
    category: 'project',
    x: 2.2,
    y: 1.8,
    z: 0.5
  },

  // 2. Skills - Frontend
  {
    id: 'skill-next',
    title: 'Next.js',
    subtitle: 'App Router framework',
    description: 'RSC scheduling, optimized layout routing, dynamic SSR, and type-safe backend integrations.',
    tech: ['Next.js', 'React'],
    category: 'skill',
    skillCategory: 'frontend',
    x: 3.5,
    y: 0.5,
    z: 1.2
  },
  {
    id: 'skill-redux',
    title: 'Redux Toolkit',
    subtitle: 'Global State Management',
    description: 'Configuring custom slices, middlewares, thunk integrations, and selectors hooks.',
    tech: ['Redux', 'RTK Query'],
    category: 'skill',
    skillCategory: 'frontend',
    x: 4.5,
    y: 1.5,
    z: 1.0
  },
  {
    id: 'skill-zustand',
    title: 'Zustand',
    subtitle: 'Transient State Stores',
    description: 'Sub-rendering controls, transient store subscriptions, and simple hooks declarations.',
    tech: ['Zustand'],
    category: 'skill',
    skillCategory: 'frontend',
    x: 3.8,
    y: 2.5,
    z: 0.8
  },

  // 3. Skills - Backend
  {
    id: 'skill-node',
    title: 'Node.js',
    subtitle: 'Server execution thread',
    description: 'API controllers, cluster setups, streaming responses, and custom middlewares.',
    tech: ['Node.js'],
    category: 'skill',
    skillCategory: 'backend',
    x: 0,
    y: -1.8,
    z: -0.5
  },
  {
    id: 'skill-express',
    title: 'Express',
    subtitle: 'HTTP Server router',
    description: 'Developing RESTful API interfaces, middleware chains, and connection handlers.',
    tech: ['Express'],
    category: 'skill',
    skillCategory: 'backend',
    x: 1.0,
    y: -2.5,
    z: -1.0
  },

  // 4. Skills - Database
  {
    id: 'skill-mongo',
    title: 'MongoDB',
    subtitle: 'NoSQL Document Store',
    description: 'Mongoose schema declarations, pipelines indexing aggregation, and performance scaling.',
    tech: ['MongoDB', 'Mongoose'],
    category: 'skill',
    skillCategory: 'database',
    x: -1.0,
    y: -2.5,
    z: 1.0
  },
  {
    id: 'skill-dynamo',
    title: 'DynamoDB',
    subtitle: 'AWS Single-Table Key-Value Store',
    description: 'Designing primary key indices, partition filters, and scan optimizations.',
    tech: ['DynamoDB', 'AWS SDK'],
    category: 'skill',
    skillCategory: 'database',
    x: -0.5,
    y: -3.2,
    z: 0
  },

  // 5. Skills - Cloud
  {
    id: 'skill-s3',
    title: 'Amazon S3',
    subtitle: 'Static object storage',
    description: 'Lifecycle policies, IAM bucket restrictions, static website bundles, and pre-signed assets uploads.',
    tech: ['Amazon S3', 'AWS Cloud'],
    category: 'skill',
    skillCategory: 'cloud',
    x: -3.5,
    y: 0.5,
    z: -1.2
  },
  {
    id: 'skill-lambda',
    title: 'AWS Lambda',
    subtitle: 'Serverless execution compute',
    description: 'Developing independent backend triggers, layer libraries, and event-driven routing.',
    tech: ['AWS Lambda', 'Serverless'],
    category: 'skill',
    skillCategory: 'cloud',
    x: -4.5,
    y: 1.5,
    z: -1.0
  },
  {
    id: 'skill-cognito',
    title: 'AWS Cognito',
    subtitle: 'Federated User Authentication',
    description: 'Setting up client user pool triggers, OAuth endpoints, and verification checks.',
    tech: ['AWS Cognito', 'IAM'],
    category: 'skill',
    skillCategory: 'cloud',
    x: -3.8,
    y: 2.5,
    z: -0.8
  },
  {
    id: 'skill-vpc',
    title: 'AWS VPC',
    subtitle: 'Isolated Cloud Network Isolation',
    description: 'Subnets partitioning, gateway routes, and security group firewall mappings.',
    tech: ['AWS VPC', 'Networking'],
    category: 'skill',
    skillCategory: 'cloud',
    x: -3.0,
    y: 3.2,
    z: -1.5
  }
];

export const useStore = create<DashboardState>()(
  subscribeWithSelector((set) => ({
    // Interactive Portfolio Elements
    portfolioItems: SEED_PORTFOLIO_ITEMS,
    selectedItemId: null,
    activeCategory: 'all',
    
    // Skill highlights & Drawer transitions
    hoveredSkillCategory: null,
    hoveredProjectId: null,
    activeArchitectureProject: null,

    // Simulation config parameters
    config: DEFAULT_CONFIG,

    // State mutations
    setSelectedItem: (id: string | null) => set({ selectedItemId: id }),

    setActiveCategory: (cat: 'all' | 'project' | 'skill') => set({ activeCategory: cat }),

    setHoveredSkillCategory: (cat: 'frontend' | 'backend' | 'database' | 'cloud' | null) => 
      set({ hoveredSkillCategory: cat }),

    setHoveredProjectId: (id: string | null) => set({ hoveredProjectId: id }),

    setActiveArchitectureProject: (id: string | null) => set({ activeArchitectureProject: id }),

    updateConfig: (updater: Partial<SimulationConfig>) => set((state) => ({
      config: { ...state.config, ...updater }
    }))
  }))
);
