export const availableCommands = [
  'help',
  'about',
  'skills',
  'projects',
  'resume',
  'download',
  'contact',
  'education',
  'clear',
  'theme',
  'history',
  'whoami',
  'matrix',
];

export const commandDescriptions: Record<string, string> = {
  help: 'Show all available commands',
  about: 'Learn more about me',
  skills: 'View my technical skills',
  projects: 'Browse my projects',
  resume: 'View/download my resume',
  download: 'Direct resume download',
  contact: 'Get my contact information',
  education: 'View my educational background',
  clear: 'Clear the terminal screen',
  theme: 'Change terminal theme',
  history: 'Show command history',
  whoami: 'Discover who I am',
  matrix: 'Enter the matrix',
};

export const getAutoCompleteSuggestions = (input: string): string[] => {
  if (!input.trim()) return [];
  
  const inputLower = input.toLowerCase();
  return availableCommands.filter(cmd => 
    cmd.toLowerCase().startsWith(inputLower)
  );
};

export const getClosestCommand = (input: string): string | null => {
  if (!input.trim()) return null;
  
  const inputLower = input.toLowerCase();
  
  // Exact match
  if (availableCommands.includes(inputLower)) {
    return inputLower;
  }
  
  // Find closest match using simple string similarity
  let closestMatch = null;
  let highestScore = 0;
  
  for (const command of availableCommands) {
    const score = calculateSimilarity(inputLower, command);
    if (score > highestScore && score > 0.5) {
      highestScore = score;
      closestMatch = command;
    }
  }
  
  return closestMatch;
};

// Simple string similarity calculation
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  
  if (longer.length === 0) return 1.0;
  
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}

// Levenshtein distance calculation
function levenshteinDistance(str1: string, str2: string): number {
  const matrix = [];
  
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  return matrix[str2.length][str1.length];
}
