'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { TerminalLine, Theme } from '@/types';

interface CommandOutputProps {
  lines: TerminalLine[];
  isTyping: boolean;
  theme: Theme;
}

const CommandOutput: React.FC<CommandOutputProps> = ({ lines, isTyping, theme }) => {
  const getLineColor = (type: TerminalLine['type']) => {
    switch (type) {
      case 'input':
        return theme.colors.accent;
      case 'error':
        return theme.colors.error;
      case 'system':
        return theme.colors.success;
      case 'output':
      default:
        return theme.colors.foreground;
    }
  };

  const formatContent = (content: string, type: TerminalLine['type']) => {
    // Handle special formatting for different content types
    if (type === 'output' && content.includes('→')) {
      // Format project/skill items with arrows
      return content.replace(/→/g, '→');
    }

    if (type === 'output' && content.includes('├─') || content.includes('└─')) {
      // Format tree-like structures
      return content;
    }

    return content;
  };

  const renderContentWithLinks = (content: string, type: TerminalLine['type']) => {
    // Check if content contains download links
    const downloadLinkRegex = /🔗 Download: (\/[^\s]+)/;

    if (downloadLinkRegex.test(content)) {
      const match = content.match(downloadLinkRegex);
      if (match) {
        const [fullMatch, downloadUrl] = match;
        const beforeLink = content.substring(0, content.indexOf(fullMatch));
        const afterLink = content.substring(content.indexOf(fullMatch) + fullMatch.length);

        return (
          <span style={{ whiteSpace: 'pre-wrap' }}>
            {beforeLink}
            <span>🔗 Download: </span>
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.download = downloadUrl.split('/').pop() || 'resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="underline hover:opacity-80 cursor-pointer"
              style={{
                color: theme.colors.accent,
                background: 'none',
                border: 'none',
                padding: 0,
                font: 'inherit',
              }}
            >
              {downloadUrl}
            </button>
            {afterLink}
          </span>
        );
      }
    }

    // Handle regular URLs (make them clickable)
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const hasUrls = urlRegex.test(content);

    if (hasUrls) {
      // Reset regex lastIndex
      urlRegex.lastIndex = 0;
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;

      while ((match = urlRegex.exec(content)) !== null) {
        // Add text before the URL
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }

        // Add the clickable URL
        parts.push(
          <a
            key={match.index}
            href={match[0]}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-80"
            style={{ color: theme.colors.accent }}
          >
            {match[0]}
          </a>
        );

        lastIndex = match.index + match[0].length;
      }

      // Add remaining text
      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }

      return (
        <span style={{ whiteSpace: 'pre-wrap' }}>
          {parts}
        </span>
      );
    }

    return (
      <span style={{ whiteSpace: 'pre-wrap' }}>
        {formatContent(content, type)}
      </span>
    );
  };

  const shouldAnimate = (index: number) => {
    // Only animate the last few lines to avoid performance issues
    return index >= lines.length - 5;
  };

  return (
    <div className="command-output space-y-1">
      <AnimatePresence>
        {lines.map((line, index) => (
          <motion.div
            key={line.id}
            initial={shouldAnimate(index) ? { opacity: 0, x: -10 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 0.2,
              delay: shouldAnimate(index) ? index * 0.05 : 0 
            }}
            className="terminal-line"
            style={{
              color: getLineColor(line.type),
              fontFamily: theme.font.family,
              fontSize: theme.font.size,
              lineHeight: '1.5',
            }}
          >
            {/* Input lines with prompt */}
            {line.type === 'input' && (
              <div className="flex items-start space-x-2">
                <span style={{ color: theme.colors.accent }}>$</span>
                <span>{line.content.replace('$ ', '')}</span>
              </div>
            )}

            {/* Output lines */}
            {line.type === 'output' && (
              <div className="output-line">
                {line.content === '' ? (
                  <div className="h-4" /> // Empty line spacing
                ) : shouldAnimate(index) && !isTyping ? (
                  <TypeAnimation
                    sequence={[formatContent(line.content, line.type)]}
                    wrapper="span"
                    speed={80}
                    style={{ 
                      display: 'inline-block',
                      whiteSpace: 'pre-wrap',
                    }}
                  />
                ) : (
                  renderContentWithLinks(line.content, line.type)
                )}
              </div>
            )}

            {/* Error lines */}
            {line.type === 'error' && (
              <div className="error-line flex items-start space-x-2">
                <span style={{ color: theme.colors.error }}>✗</span>
                <span>{line.content}</span>
              </div>
            )}

            {/* System lines */}
            {line.type === 'system' && (
              <div className="system-line">
                <span style={{ whiteSpace: 'pre-wrap' }}>{line.content}</span>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Typing indicator */}
      {isTyping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="typing-indicator flex items-center space-x-2 mt-2"
        >
          <div className="flex space-x-1">
            <motion.div
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: theme.colors.accent }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: theme.colors.accent }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: theme.colors.accent }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            />
          </div>
          <span className="text-xs opacity-70">Processing command...</span>
        </motion.div>
      )}
    </div>
  );
};

export default CommandOutput;
