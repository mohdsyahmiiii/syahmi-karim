# 💻 Terminal-Inspired Portfolio

A personal web portfolio built with **Next.js** and styled to look like a command-line interface (CLI). This interactive portfolio showcases my skills, projects, and experience in a unique terminal environment.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)

## 🚀 Features

### 📋 Interactive Commands
- `help` - Display all available commands
- `about` - Learn more about me
- `skills` - View technical skills with proficiency levels
- `projects` - Browse my projects with details
- `resume` - View/download my resume
- `contact` - Get contact information
- `education` - View educational background
- `clear` - Clear the terminal screen
- `theme` - Switch between color themes
- `history` - Command history navigation

### 🎮 Easter Eggs
- `whoami` - Discover who I am
- `matrix` - Enter the matrix

### 🎨 Themes
- **Dark Terminal** - Classic dark theme
- **Hacker Green** - Matrix-style green on black
- **Cyberpunk** - Neon purple and cyan
- **Retro Amber** - Vintage amber terminal
- **VS Code Dark** - Familiar VS Code colors

### ✨ Interactive Features
- **Typewriter Effects** - Smooth text animation
- **Command History** - Navigate with ↑/↓ arrow keys
- **Auto-completion** - Smart command suggestions
- **Responsive Design** - Works on desktop and mobile
- **Mobile Quick Commands** - Touch-friendly buttons

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion + react-type-animation
- **Fonts**: Fira Code, JetBrains Mono
- **Data**: JSON files for easy content management

## 📂 Project Structure

```
portfolio-terminal/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main page
│   ├── components/          # React components
│   │   ├── Terminal.tsx     # Main terminal interface
│   │   ├── InputBar.tsx     # Command input
│   │   └── CommandOutput.tsx # Output display
│   ├── data/               # Portfolio content
│   │   ├── skills.json     # Skills data
│   │   ├── projects.json   # Projects data
│   │   ├── personal.json   # Personal info
│   │   └── themes.ts       # Theme configurations
│   ├── hooks/              # Custom React hooks
│   │   └── useTerminal.ts  # Terminal state management
│   ├── types/              # TypeScript definitions
│   │   └── index.ts        # Type definitions
│   └── utils/              # Utility functions
│       └── commandProcessor.ts # Command handling
├── public/                 # Static assets
│   ├── resume/            # Resume files
│   └── projects/          # Project images
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/syahmi/portfolio-terminal.git
   cd portfolio-terminal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information
Edit the JSON files in `src/data/`:
- `personal.json` - About, contact, education info
- `skills.json` - Technical skills and proficiency
- `projects.json` - Project details and links

### Adding New Commands
1. Open `src/utils/commandProcessor.ts`
2. Add your command in the `initializeCommands()` method
3. Define the command logic and output

### Themes
Customize themes in `src/data/themes.ts`:
```typescript
export const themes: Record<ThemeName, Theme> = {
  myTheme: {
    name: 'myTheme',
    displayName: 'My Custom Theme',
    colors: {
      background: '#000000',
      foreground: '#ffffff',
      // ... other colors
    },
    // ... font settings
  },
};
```

### Resume & Images
- Place your resume PDF in `public/resume/`
- Add project screenshots to `public/projects/`
- Update file paths in the JSON data files

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
```bash
npm run build
npm start
```

## 🎯 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Bundle Size**: Optimized with Next.js
- **Loading Speed**: Fast with SSG and image optimization
- **SEO Ready**: Meta tags and structured data

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by classic terminal interfaces
- Built with modern web technologies
- Designed for optimal user experience

## 📞 Contact

**Syahmi** - Computer Science Student & Full-Stack Developer

- 📧 Email: syahmi.dev@gmail.com
- 💼 LinkedIn: [linkedin.com/in/syahmi-dev](https://linkedin.com/in/syahmi-dev)
- 🐙 GitHub: [github.com/syahmi](https://github.com/syahmi)
- 🌐 Portfolio: [syahmi.dev](https://syahmi.dev)

---

⭐ **Star this repository if you found it helpful!**
