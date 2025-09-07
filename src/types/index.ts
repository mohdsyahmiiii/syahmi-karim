// Terminal Types
export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
  timestamp: Date;
  command?: string;
}

export interface CommandHistory {
  commands: string[];
  currentIndex: number;
}

// Theme Types
export type ThemeName = 'dark' | 'hacker' | 'cyberpunk' | 'retro' | 'vscode';

export interface Theme {
  name: ThemeName;
  displayName: string;
  colors: {
    background: string;
    foreground: string;
    accent: string;
    secondary: string;
    success: string;
    error: string;
    warning: string;
    cursor: string;
    selection: string;
  };
  font: {
    family: string;
    size: string;
  };
}

// Skill Types
export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  icon: string;
}

export interface SkillCategory {
  title: string;
  items: Skill[];
}

export interface SkillsData {
  categories: Record<string, SkillCategory>;
}

// Project Types
export interface Project {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  technologies: string[];
  status: 'Completed' | 'In Progress' | 'Planned';
  year: string;
  category: string;
  features: string[];
  github: string;
  demo: string;
  image: string;
}

export interface ProjectsData {
  projects: Project[];
}

// Personal Info Types
export interface PersonalInfo {
  name: string;
  title: string;
  university: string;
  program: string;
  year: string;
  location: string;
  bio: string[];
  interests: string[];
  currentFocus: string[];
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  portfolio: string;
  location: string;
  availability: string;
}

export interface Education {
  degree: string;
  university: string;
  duration: string;
  cgpa?: string; // Optional field
  relevantCourses: string[];
}

export interface Achievement {
  title: string;
  description: string;
  year: string;
}

export interface Resume {
  filename: string;
  lastUpdated: string;
  downloadUrl: string;
}

export interface PersonalData {
  about: PersonalInfo;
  contact: ContactInfo;
  education: Education;
  achievements?: Achievement[]; // Optional field
  resume: Resume;
}

// Command Types
export interface CommandResult {
  output: string[];
  error?: string;
}

export interface Command {
  name: string;
  description: string;
  aliases?: string[];
  execute: (args: string[]) => Promise<CommandResult> | CommandResult;
}

// Animation Types
export interface TypewriterOptions {
  speed: number;
  deleteSpeed: number;
  delayBetweenLines: number;
}

// Terminal Context Types
export interface TerminalContextType {
  lines: TerminalLine[];
  theme: Theme;
  isTyping: boolean;
  commandHistory: CommandHistory;
  addLine: (line: Omit<TerminalLine, 'id' | 'timestamp'>) => void;
  executeCommand: (command: string) => Promise<void>;
  clearTerminal: () => void;
  changeTheme: (themeName: ThemeName) => void;
  navigateHistory: (direction: 'up' | 'down') => string;
}

// Component Props Types
export interface TerminalProps {
  className?: string;
}

export interface InputBarProps {
  onCommand: (command: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export interface CommandOutputProps {
  lines: TerminalLine[];
  isTyping: boolean;
}

export interface ThemeSwitcherProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

// Utility Types
export type CommandName = 
  | 'help' 
  | 'about' 
  | 'skills' 
  | 'projects' 
  | 'resume' 
  | 'contact' 
  | 'clear' 
  | 'theme' 
  | 'whoami' 
  | 'matrix' 
  | 'history'
  | 'education'
  | 'achievements';

export interface EasterEgg {
  command: string;
  output: string[];
  hidden?: boolean;
}
