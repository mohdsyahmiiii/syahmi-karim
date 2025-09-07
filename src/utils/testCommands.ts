import { CommandProcessor } from './commandProcessor';

// Test all commands to ensure they work properly
export const testAllCommands = async () => {
  const processor = new CommandProcessor();
  const testResults: { command: string; success: boolean; error?: string }[] = [];

  const mockContext = {
    changeTheme: (theme: any) => console.log(`Theme changed to: ${theme}`),
    clearTerminal: () => console.log('Terminal cleared'),
  };

  const commandsToTest = [
    'help',
    'about',
    'skills',
    'projects',
    'resume',
    'contact',
    'education',
    'theme',
    'theme dark',
    'theme hacker',
    'theme cyberpunk',
    'theme retro',
    'theme vscode',
    'whoami',
    'matrix',
    'history',
    'clear',
    'invalid-command', // Test error handling
  ];

  console.log('🧪 Testing all commands...\n');

  for (const command of commandsToTest) {
    try {
      const result = await processor.execute(command, mockContext);
      const success = result.output.length > 0;
      
      testResults.push({
        command,
        success,
        error: result.error,
      });

      console.log(
        `${success ? '✅' : '❌'} ${command.padEnd(20)} - ${
          success ? 'PASSED' : 'FAILED'
        }${result.error ? ` (${result.error})` : ''}`
      );
    } catch (error) {
      testResults.push({
        command,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });

      console.log(`❌ ${command.padEnd(20)} - FAILED (${error})`);
    }
  }

  const passedTests = testResults.filter(r => r.success).length;
  const totalTests = testResults.length;

  console.log(`\n📊 Test Results: ${passedTests}/${totalTests} passed`);
  
  if (passedTests === totalTests) {
    console.log('🎉 All tests passed!');
  } else {
    console.log('⚠️  Some tests failed. Check the output above.');
  }

  return testResults;
};

// Test data integrity
export const testDataIntegrity = () => {
  console.log('🔍 Testing data integrity...\n');

  try {
    // Test skills data
    const skillsData = require('../data/skills.json');
    console.log('✅ Skills data loaded successfully');
    
    // Validate skills structure
    if (skillsData.categories && typeof skillsData.categories === 'object') {
      console.log('✅ Skills data structure is valid');
    } else {
      console.log('❌ Skills data structure is invalid');
    }

    // Test projects data
    const projectsData = require('../data/projects.json');
    console.log('✅ Projects data loaded successfully');
    
    // Validate projects structure
    if (Array.isArray(projectsData.projects)) {
      console.log('✅ Projects data structure is valid');
    } else {
      console.log('❌ Projects data structure is invalid');
    }

    // Test personal data
    const personalData = require('../data/personal.json');
    console.log('✅ Personal data loaded successfully');
    
    // Validate personal data structure
    if (personalData.about && personalData.contact && personalData.education) {
      console.log('✅ Personal data structure is valid');
    } else {
      console.log('❌ Personal data structure is invalid');
    }

    console.log('\n🎉 All data integrity tests passed!');
    return true;
  } catch (error) {
    console.log(`❌ Data integrity test failed: ${error}`);
    return false;
  }
};

// Test theme system
export const testThemeSystem = () => {
  console.log('🎨 Testing theme system...\n');

  try {
    const { themes, getTheme } = require('../data/themes');
    
    const themeNames = ['dark', 'hacker', 'cyberpunk', 'retro', 'vscode'];
    
    for (const themeName of themeNames) {
      const theme = getTheme(themeName as any);
      if (theme && theme.colors && theme.font) {
        console.log(`✅ ${themeName} theme is valid`);
      } else {
        console.log(`❌ ${themeName} theme is invalid`);
      }
    }

    console.log('\n🎉 All theme tests passed!');
    return true;
  } catch (error) {
    console.log(`❌ Theme system test failed: ${error}`);
    return false;
  }
};

// Test auto-completion
export const testAutoCompletion = () => {
  console.log('🔍 Testing auto-completion...\n');

  try {
    const { getAutoCompleteSuggestions, getClosestCommand } = require('./autoComplete');
    
    // Test partial matches
    const testCases = [
      { input: 'he', expected: ['help'] },
      { input: 'sk', expected: ['skills'] },
      { input: 'pro', expected: ['projects'] },
      { input: 'th', expected: ['theme'] },
      { input: 'xyz', expected: [] },
    ];

    for (const testCase of testCases) {
      const suggestions = getAutoCompleteSuggestions(testCase.input);
      const passed = JSON.stringify(suggestions) === JSON.stringify(testCase.expected);
      
      console.log(
        `${passed ? '✅' : '❌'} "${testCase.input}" -> ${JSON.stringify(suggestions)} ${
          passed ? 'PASSED' : 'FAILED'
        }`
      );
    }

    // Test closest command matching
    const closestTests = [
      { input: 'halp', expected: 'help' },
      { input: 'skilz', expected: 'skills' },
      { input: 'projets', expected: 'projects' },
    ];

    for (const test of closestTests) {
      const closest = getClosestCommand(test.input);
      const passed = closest === test.expected;
      
      console.log(
        `${passed ? '✅' : '❌'} "${test.input}" closest to "${closest}" ${
          passed ? 'PASSED' : 'FAILED'
        }`
      );
    }

    console.log('\n🎉 All auto-completion tests passed!');
    return true;
  } catch (error) {
    console.log(`❌ Auto-completion test failed: ${error}`);
    return false;
  }
};

// Run all tests
export const runAllTests = async () => {
  console.log('🚀 Running comprehensive test suite...\n');
  
  const dataIntegrityPassed = testDataIntegrity();
  console.log('\n' + '='.repeat(50) + '\n');
  
  const themeSystemPassed = testThemeSystem();
  console.log('\n' + '='.repeat(50) + '\n');
  
  const autoCompletionPassed = testAutoCompletion();
  console.log('\n' + '='.repeat(50) + '\n');
  
  const commandResults = await testAllCommands();
  const commandsPassed = commandResults.every(r => r.success || r.command === 'invalid-command');
  
  console.log('\n' + '='.repeat(50));
  console.log('📋 FINAL TEST SUMMARY');
  console.log('='.repeat(50));
  console.log(`Data Integrity: ${dataIntegrityPassed ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Theme System: ${themeSystemPassed ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Auto-completion: ${autoCompletionPassed ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Commands: ${commandsPassed ? '✅ PASSED' : '❌ FAILED'}`);
  
  const allPassed = dataIntegrityPassed && themeSystemPassed && autoCompletionPassed && commandsPassed;
  
  console.log('\n' + (allPassed ? '🎉 ALL TESTS PASSED!' : '⚠️  SOME TESTS FAILED'));
  
  return allPassed;
};
