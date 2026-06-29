export interface SimulationConfig {
  nodeCount: number;
  repulsionForce: number;
  repulsionRadius: number;
  dampingFactor: number;
  speedFactor: number;
  theme: 'neon' | 'cyberpunk' | 'monochrome';
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  category: 'project' | 'skill';
  github?: string;
  demo?: string;
  x: number;
  y: number;
  z: number;
  skillCategory?: 'frontend' | 'backend' | 'database' | 'cloud'; // Links node to skill section
}

export interface DashboardState {
  // Interactive Portfolio Elements
  portfolioItems: PortfolioItem[];
  selectedItemId: string | null;
  activeCategory: 'all' | 'project' | 'skill';
  
  // Core Interactions
  hoveredSkillCategory: 'frontend' | 'backend' | 'database' | 'cloud' | null;
  hoveredProjectId: string | null;
  activeArchitectureProject: string | null;
  
  // Controls/Config
  config: SimulationConfig;
  
  // Actions
  setSelectedItem: (id: string | null) => void;
  setActiveCategory: (cat: 'all' | 'project' | 'skill') => void;
  setHoveredSkillCategory: (cat: 'frontend' | 'backend' | 'database' | 'cloud' | null) => void;
  setHoveredProjectId: (id: string | null) => void;
  setActiveArchitectureProject: (id: string | null) => void;
  updateConfig: (updater: Partial<SimulationConfig>) => void;
}
