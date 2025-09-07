'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTerminal } from '@/hooks/useTerminal';
import InputBar from './InputBar';
import CommandOutput from './CommandOutput';

interface TerminalProps {
  className?: string;
}

const Terminal: React.FC<TerminalProps> = ({ className = '' }) => {
  const {
    lines,
    theme,
    isTyping,
    executeCommand,
    navigateHistory,
    initializeTerminal,
  } = useTerminal();

  const terminalRef = useRef<HTMLDivElement>(null);

  // Initialize terminal with welcome message
  useEffect(() => {
    initializeTerminal();
  }, [initializeTerminal]);

  // Auto-scroll to bottom when new lines are added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const terminalStyle = {
    backgroundColor: theme.colors.background,
    color: theme.colors.foreground,
    fontFamily: theme.font.family,
    fontSize: theme.font.size,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`terminal-container h-screen flex flex-col ${className} terminal-noise`}
      style={terminalStyle}
    >
      {/* Terminal Header */}
      <div className="terminal-header flex items-center justify-between p-4 border-b border-gray-700 md:flex-row flex-col md:gap-0 gap-2">
        <div className="flex items-center space-x-2 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="ml-4 text-sm opacity-70 hidden sm:inline">syahmi@portfolio:~$</span>
            <span className="ml-2 text-xs opacity-70 sm:hidden">portfolio</span>
          </div>
          <div className="text-xs opacity-70 md:hidden">
            {theme.displayName}
          </div>
        </div>
        <div className="text-sm opacity-70 hidden md:block">
          Theme: {theme.displayName}
        </div>
      </div>

      {/* Terminal Content */}
      <div
        ref={terminalRef}
        className="terminal-content flex-1 overflow-y-auto p-4 space-y-1"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: `${theme.colors.accent} ${theme.colors.background}`,
        }}
      >
        <CommandOutput lines={lines} isTyping={isTyping} theme={theme} />
      </div>

      {/* Input Bar */}
      <div className="terminal-input border-t border-gray-700">
        <InputBar
          onCommand={executeCommand}
          disabled={isTyping}
          theme={theme}
          onHistoryNavigate={navigateHistory}
        />
      </div>
    </motion.div>
  );
};

export default Terminal;
