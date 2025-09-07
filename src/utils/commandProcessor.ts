import { CommandResult, ThemeName } from '@/types';
import skillsData from '@/data/skills.json';
import projectsData from '@/data/projects.json';
import personalData from '@/data/personal.json';
import { themes } from '@/data/themes';

interface CommandContext {
  changeTheme: (theme: ThemeName) => void;
  clearTerminal: () => void;
}

export class CommandProcessor {
  private commands: Map<string, (args: string[], context: CommandContext) => CommandResult>;

  constructor() {
    this.commands = new Map();
    this.initializeCommands();
  }

  private initializeCommands() {
    // Help command
    this.commands.set('help', () => ({
      output: [
        '📋 Available Commands:',
        '',
        '  help        - Show this help message',
        '  about       - Learn more about me',
        '  skills      - View my technical skills',
        '  projects    - Browse my projects',
        '  resume      - View/download my resume',
        '  download    - Direct resume download',
        '  contact     - Get my contact information',
        '  education   - View my educational background',
        '  clear       - Clear the terminal screen',
        '  theme       - Change terminal theme',
        '  history     - Show command history',
        '',
        '🎮 Easter Eggs:',
        '  whoami      - Discover who I am',
        '  matrix      - Enter the matrix',
        '',
        '💡 Tips:',
        '  - Use ↑/↓ arrow keys to navigate command history',
        '  - Commands are case-insensitive',
        '  - Type any command to get started!',
      ],
    }));

    // About command
    this.commands.set('about', () => {
      const about = personalData.about;
      return {
        output: [
          `👋 ${about.bio.join('\n')}`,
          '',
          '🎯 Current Focus:',
          ...about.currentFocus.map(focus => `  • ${focus}`),
          '',
          '💡 Interests:',
          ...about.interests.map(interest => `  • ${interest}`),
        ],
      };
    });

    // Skills command
    this.commands.set('skills', () => {
      const skills = skillsData.categories;
      const output: string[] = ['🛠️  Technical Skills:', ''];

      Object.entries(skills).forEach(([, category]) => {
        output.push(`${category.title}:`);
        category.items.forEach(skill => {
          const levelBar = this.getLevelBar(skill.level);
          output.push(`  ${skill.icon} ${skill.name.padEnd(20)} ${levelBar} ${skill.level}`);
        });
        output.push('');
      });

      return { output };
    });

    // Projects command
    this.commands.set('projects', () => {
      const projects = projectsData.projects;
      const output: string[] = ['🚀 My Projects:', ''];

      projects.forEach((project, index) => {
        const statusIcon = project.status === 'Completed' ? '✅' : 
                          project.status === 'In Progress' ? '🔄' : '📋';
        
        output.push(`${index + 1}. ${project.name} ${statusIcon}`);
        output.push(`   ${project.description}`);
        output.push(`   Tech: ${project.technologies.join(', ')}`);
        output.push(`   Year: ${project.year} | Category: ${project.category}`);
        
        if (project.github) {
          output.push(`   🔗 GitHub: ${project.github}`);
        }
        if (project.demo) {
          output.push(`   🌐 Demo: ${project.demo}`);
        }
        output.push('');
      });

      output.push('💡 Want to see more details? Visit my GitHub or portfolio website!');
      return { output };
    });

    // Resume command
    this.commands.set('resume', () => {
      const resume = personalData.resume;

      // Trigger download automatically
      if (typeof window !== 'undefined') {
        const link = document.createElement('a');
        link.href = resume.downloadUrl;
        link.download = resume.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      const output = [
        '📄 Resume Download Started!',
        '',
        `📁 Filename: ${resume.filename}`,
        `📅 Last Updated: ${resume.lastUpdated}`,
        `📥 Download should start automatically...`,
        '',
        '💡 If download doesn\'t start:',
        `   • Right-click this link: ${resume.downloadUrl}`,
        `   • Select "Save link as..." or "Download"`,
        `   • Or copy the URL and paste in new tab`,
        '',
        '💼 Quick Summary:',
        `🎓 ${personalData.education.degree}`,
        `🏫 ${personalData.education.university}`,
        `📅 Duration: ${personalData.education.duration}`,
        '',
      ];

      // Add achievements if they exist
      const achievements = (personalData as any).achievements;
      if (achievements && achievements.length > 0) {
        output.push('🏆 Recent Achievements:');
        output.push(...achievements.map((achievement: any) =>
          `  • ${achievement.title} (${achievement.year})`
        ));
      }

      return { output };
    });

    // Download command (direct resume download)
    this.commands.set('download', () => {
      const resume = personalData.resume;

      // Trigger download automatically
      if (typeof window !== 'undefined') {
        const link = document.createElement('a');
        link.href = resume.downloadUrl;
        link.download = resume.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      return {
        output: [
          '📥 Resume Download Started!',
          '',
          `📄 ${resume.filename}`,
          `📅 Last Updated: ${resume.lastUpdated}`,
          '',
          '✅ Your download should begin shortly...',
          '',
          '💡 If download doesn\'t start automatically:',
          '   • Check your browser\'s download settings',
          '   • Ensure pop-ups are allowed for this site',
          '   • Try the "resume" command for alternative options',
        ],
      };
    });

    // Contact command
    this.commands.set('contact', () => {
      const contact = personalData.contact;
      return {
        output: [
          '📞 Contact Information:',
          '',
          `📧 Email: ${contact.email}`,
          `💼 LinkedIn: ${contact.linkedin}`,
          `🐙 GitHub: ${contact.github}`,
          `🌐 Portfolio: ${contact.portfolio}`,
          `📍 Location: ${contact.location}`,
          '',
          `💡 ${contact.availability}`,
          '',
          '🤝 Let\'s connect and build something amazing together!',
        ],
      };
    });

    // Education command
    this.commands.set('education', () => {
      const education = personalData.education;
      return {
        output: [
          '🎓 Educational Background:',
          '',
          `🏫 ${education.degree}`,
          `🏛️  ${education.university}`,
          `📅 ${education.duration}`,
          '',
          '📚 Relevant Courses:',
          ...education.relevantCourses.map(course => `  • ${course}`),
        ],
      };
    });

    // Clear command
    this.commands.set('clear', (args, context) => {
      context.clearTerminal();
      return { output: [] };
    });

    // Theme command
    this.commands.set('theme', (args, context) => {
      if (args.length === 0) {
        return {
          output: [
            '🎨 Available Themes:',
            '',
            ...Object.values(themes).map(theme => 
              `  ${theme.name.padEnd(12)} - ${theme.displayName}`
            ),
            '',
            'Usage: theme <theme-name>',
            'Example: theme hacker',
          ],
        };
      }

      const themeName = args[0].toLowerCase() as ThemeName;
      if (themes[themeName]) {
        context.changeTheme(themeName);
        return {
          output: [`🎨 Theme changed to: ${themes[themeName].displayName}`],
        };
      } else {
        return {
          output: [`❌ Theme '${args[0]}' not found. Type 'theme' to see available themes.`],
          error: 'Invalid theme',
        };
      }
    });

    // Easter eggs
    this.commands.set('whoami', () => ({
      output: [
        '🤔 Who am I?',
        '',
        '👨‍💻 I am Syahmi, a passionate developer who believes in:',
        '  • Clean, maintainable code',
        '  • User-centered design',
        '  • Continuous learning',
        '  • Building solutions that matter',
        '',
        '🌟 "Code is poetry written for machines but read by humans"',
      ],
    }));

    this.commands.set('matrix', () => ({
      output: [
        '🔴 Taking the red pill...',
        '',
        '01001000 01100101 01101100 01101100 01101111',
        '01010111 01101111 01110010 01101100 01100100',
        '',
        '🌐 Welcome to the Matrix, Neo.',
        '💊 You\'ve chosen to see how deep the rabbit hole goes.',
        '',
        '🔍 Reality: You\'re viewing a portfolio built with:',
        '  • Next.js + TypeScript',
        '  • Tailwind CSS',
        '  • Framer Motion',
        '  • Love for clean code ❤️',
      ],
    }));

    // History command (placeholder)
    this.commands.set('history', () => ({
      output: [
        '📜 Command History:',
        '',
        '💡 Use ↑/↓ arrow keys to navigate through your command history!',
      ],
    }));
  }

  private getLevelBar(level: string): string {
    const bars = {
      'Beginner': '▓░░░░',
      'Intermediate': '▓▓▓░░',
      'Advanced': '▓▓▓▓░',
      'Expert': '▓▓▓▓▓',
    };
    return bars[level as keyof typeof bars] || '░░░░░';
  }

  async execute(input: string, context: CommandContext): Promise<CommandResult> {
    const [command, ...args] = input.trim().toLowerCase().split(' ');
    
    if (!command) {
      return { output: [] };
    }

    const commandHandler = this.commands.get(command);
    
    if (commandHandler) {
      return commandHandler(args, context);
    } else {
      return {
        output: [
          `❌ Command '${command}' not found.`,
          '',
          '💡 Type \'help\' to see available commands.',
        ],
        error: 'Command not found',
      };
    }
  }
}
