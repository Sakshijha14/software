'use client';

import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react';
import { BiSun, BiMoon } from 'react-icons/bi';

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDark = currentTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 transition"
      aria-label="Toggle Theme"
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Show icon based on current theme */}
      {isDark ? (
        <BiMoon className="text-white w-6 h-6 sm:w-8 sm:h-8" />
      ) : (
        <BiSun className="text-yellow-400 w-6 h-6 sm:w-8 sm:h-8" />
      )}
    </button>
  );
};

export default ThemeToggle;
