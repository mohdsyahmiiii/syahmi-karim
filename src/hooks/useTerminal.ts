'use client';

import { useState, useCallback, useRef } from 'react';
import { TerminalLine, Theme, CommandHistory, ThemeName } from '@/types';
import { getTheme, defaultTheme } from '@/data/themes';
import { CommandProcessor } from '@/utils/commandProcessor';

export const useTerminal = () => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [theme, setTheme] = useState<Theme>(getTheme(defaultTheme));
  const [isTyping, setIsTyping] = useState(false);
  const [commandHistory, setCommandHistory] = useState<CommandHistory>({
    commands: [],
    currentIndex: -1,
  });

  const commandProcessor = useRef(new CommandProcessor());

  const addLine = useCallback((line: Omit<TerminalLine, 'id' | 'timestamp'>) => {
    const newLine: TerminalLine = {
      ...line,
      id: `line-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
    };
    setLines(prev => [...prev, newLine]);
  }, []);

  const clearTerminal = useCallback(() => {
    setLines([]);
  }, []);

  const changeTheme = useCallback((themeName: ThemeName) => {
    setTheme(getTheme(themeName));
  }, []);

  const executeCommand = useCallback(async (command: string) => {
    if (!command.trim()) return;

    // Add command to history
    setCommandHistory(prev => ({
      commands: [...prev.commands, command],
      currentIndex: -1,
    }));

    // Add input line
    addLine({
      type: 'input',
      content: `$ ${command}`,
      command,
    });

    setIsTyping(true);

    try {
      const result = await commandProcessor.current.execute(command, {
        changeTheme,
        clearTerminal,
      });

      // Add output lines with staggered animation
      result.output.forEach((outputLine, index) => {
        setTimeout(() => {
          addLine({
            type: result.error ? 'error' : 'output',
            content: outputLine,
          });
        }, index * 50);
      });

      // Add empty line and stop typing indicator
      setTimeout(() => {
        addLine({
          type: 'output',
          content: '',
        });
        setIsTyping(false);
      }, result.output.length * 50 + 100);

    } catch (error) {
      addLine({
        type: 'error',
        content: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
      setIsTyping(false);
    }
  }, [addLine, changeTheme, clearTerminal]);

  const navigateHistory = useCallback((direction: 'up' | 'down'): string => {
    if (commandHistory.commands.length === 0) return '';

    let newIndex = commandHistory.currentIndex;
    
    if (direction === 'up') {
      newIndex = newIndex === -1 
        ? commandHistory.commands.length - 1 
        : Math.max(0, newIndex - 1);
    } else {
      newIndex = newIndex === -1 
        ? -1 
        : Math.min(commandHistory.commands.length - 1, newIndex + 1);
    }

    setCommandHistory(prev => ({ ...prev, currentIndex: newIndex }));
    
    return newIndex === -1 ? '' : commandHistory.commands[newIndex];
  }, [commandHistory]);

  const initializeTerminal = useCallback(() => {
    const welcomeLines: TerminalLine[] = [
      {
        id: 'welcome-1',
        type: 'system',
        content: '╭─────────────────────────────────────────────────────────────╮',
        timestamp: new Date(),
      },
      {
        id: 'welcome-2',
        type: 'system',
        content: '│                Welcome to Syahmi\'s Portfolio v1.0           │',
        timestamp: new Date(),
      },
      {
        id: 'welcome-3',
        type: 'system',
        content: '│                                                             │',
        timestamp: new Date(),
      },
      {
        id: 'welcome-4',
        type: 'system',
        content: '│  Type \'help\' to get started or explore available commands  │',
        timestamp: new Date(),
      },
      {
        id: 'welcome-5',
        type: 'system',
        content: '╰─────────────────────────────────────────────────────────────╯',
        timestamp: new Date(),
      },
      {
        id: 'welcome-6',
        type: 'output',
        content: '',
        timestamp: new Date(),
      },
    ];

    setLines(welcomeLines);
  }, []);

  return {
    lines,
    theme,
    isTyping,
    commandHistory,
    addLine,
    executeCommand,
    clearTerminal,
    changeTheme,
    navigateHistory,
    initializeTerminal,
  };
};
