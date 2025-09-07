'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Theme } from '@/types';
import { getAutoCompleteSuggestions } from '@/utils/autoComplete';

interface InputBarProps {
  onCommand: (command: string) => void;
  disabled?: boolean;
  theme: Theme;
  onHistoryNavigate: (direction: 'up' | 'down') => string;
}

const InputBar: React.FC<InputBarProps> = ({
  onCommand,
  disabled = false,
  theme,
  onHistoryNavigate,
}) => {
  const [input, setInput] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  // Cursor blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(interval);
  }, []);

  // Auto-focus input
  useEffect(() => {
    if (inputRef.current && !disabled) {
      inputRef.current.focus();
    }
  }, [disabled]);

  // Handle global click to focus input
  useEffect(() => {
    const handleGlobalClick = () => {
      if (inputRef.current && !disabled) {
        inputRef.current.focus();
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [disabled]);

  // Update suggestions when input changes
  useEffect(() => {
    if (input.trim()) {
      const newSuggestions = getAutoCompleteSuggestions(input);
      setSuggestions(newSuggestions);
      setShowSuggestions(newSuggestions.length > 0);
      setSelectedSuggestion(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
      setSelectedSuggestion(-1);
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onCommand(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (showSuggestions && suggestions.length > 0) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedSuggestion(prev =>
          prev <= 0 ? suggestions.length - 1 : prev - 1
        );
        return;
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedSuggestion(prev =>
          prev >= suggestions.length - 1 ? 0 : prev + 1
        );
        return;
      } else if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault();
        if (selectedSuggestion >= 0) {
          setInput(suggestions[selectedSuggestion]);
          setShowSuggestions(false);
          setSelectedSuggestion(-1);
        } else if (suggestions.length === 1) {
          setInput(suggestions[0]);
          setShowSuggestions(false);
        }
        return;
      } else if (e.key === 'Escape') {
        setShowSuggestions(false);
        setSelectedSuggestion(-1);
        return;
      }
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const historyCommand = onHistoryNavigate('up');
      setInput(historyCommand);
      setShowSuggestions(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const historyCommand = onHistoryNavigate('down');
      setInput(historyCommand);
      setShowSuggestions(false);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length === 1) {
        setInput(suggestions[0]);
        setShowSuggestions(false);
      }
    }
  };

  const inputStyle = {
    backgroundColor: 'transparent',
    color: theme.colors.foreground,
    fontFamily: theme.font.family,
    fontSize: theme.font.size,
  };

  const cursorStyle = {
    backgroundColor: showCursor ? theme.colors.cursor : 'transparent',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="input-bar p-4"
    >
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        {/* Prompt */}
        <span 
          className="prompt select-none"
          style={{ 
            color: theme.colors.accent,
            fontFamily: theme.font.family,
            fontSize: theme.font.size,
          }}
        >
          $
        </span>

        {/* Input Container */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="w-full bg-transparent border-none outline-none"
            style={inputStyle}
            autoComplete="off"
            spellCheck="false"
          />

          {/* Custom Cursor */}
          <span
            className="absolute top-0 w-2 h-full pointer-events-none transition-all duration-100"
            style={{
              ...cursorStyle,
              left: `${input.length * 0.6}em`,
            }}
          />

          {/* Auto-completion Suggestions */}
          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-full left-0 mb-2 bg-black border rounded-md shadow-lg z-50 min-w-48"
                style={{
                  borderColor: theme.colors.accent,
                  backgroundColor: theme.colors.background,
                }}
              >
                {suggestions.map((suggestion, index) => (
                  <div
                    key={suggestion}
                    className="px-3 py-2 cursor-pointer text-sm transition-colors"
                    style={{
                      backgroundColor: index === selectedSuggestion
                        ? theme.colors.accent + '20'
                        : 'transparent',
                      color: index === selectedSuggestion
                        ? theme.colors.accent
                        : theme.colors.foreground,
                    }}
                    onClick={() => {
                      setInput(suggestion);
                      setShowSuggestions(false);
                      setSelectedSuggestion(-1);
                      inputRef.current?.focus();
                    }}
                  >
                    {suggestion}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Status Indicator */}
        {disabled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-1"
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: theme.colors.warning }} />
            <span className="text-xs opacity-70">Processing...</span>
          </motion.div>
        )}
      </form>

      {/* Quick Commands (Mobile) */}
      <div className="quick-commands mt-3 md:hidden">
        <div className="flex flex-wrap gap-2">
          {['help', 'about', 'skills', 'projects', 'download', 'contact'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => !disabled && onCommand(cmd)}
              disabled={disabled}
              className="px-3 py-1 text-xs rounded border transition-colors"
              style={{
                borderColor: theme.colors.accent,
                color: theme.colors.accent,
                backgroundColor: 'transparent',
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default InputBar;
