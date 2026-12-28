import React, { createContext, useContext, useState, useEffect } from 'react';
import { portfolioData as defaultData } from '../data/portfolioData.js';

const PortfolioContext = createContext(null);

const STORAGE_KEY = 'milan_portfolio_cms_data_v8';
const AUTH_KEY = 'milan_portfolio_admin_auth';
const THEME_KEY = 'milan_portfolio_theme_v2';

export function mergeWithDefaults(parsed = {}) {
  return {
    ...defaultData,
    ...parsed,
    loader: {
      ...defaultData.loader,
      ...(parsed.loader || {})
    },
    profile: {
      ...defaultData.profile,
      ...(parsed.profile || {}),
      socials: {
        ...defaultData.profile.socials,
        ...(parsed.profile?.socials || {})
      },
      metrics: Array.isArray(parsed.profile?.metrics)
        ? parsed.profile.metrics
        : defaultData.profile.metrics,
      roles: Array.isArray(parsed.profile?.roles)
        ? parsed.profile.roles
        : defaultData.profile.roles
    },
    aboutPillars: Array.isArray(parsed.aboutPillars)
      ? parsed.aboutPillars
      : defaultData.aboutPillars,
    marquee: Array.isArray(parsed.marquee) ? parsed.marquee : defaultData.marquee,
    circuitHub: {
      ...defaultData.circuitHub,
      ...(parsed.circuitHub || {}),
      cards: Array.isArray(parsed.circuitHub?.cards)
        ? parsed.circuitHub.cards
        : defaultData.circuitHub.cards
    },
    skills: {
      ...defaultData.skills,
      ...(parsed.skills || {})
    },
    projects: Array.isArray(parsed.projects) ? parsed.projects : defaultData.projects,
    experience: Array.isArray(parsed.experience) ? parsed.experience : defaultData.experience,
    editorialBanner: {
      ...defaultData.editorialBanner,
      ...(parsed.editorialBanner || {})
    },
    hobbies: {
      ...defaultData.hobbies,
      ...(parsed.hobbies || {}),
      left: Array.isArray(parsed.hobbies?.left) ? parsed.hobbies.left : defaultData.hobbies.left,
      right: Array.isArray(parsed.hobbies?.right) ? parsed.hobbies.right : defaultData.hobbies.right
    },
    particleText: {
      ...defaultData.particleText,
      ...(parsed.particleText || {}),
      words: Array.isArray(parsed.particleText?.words)
        ? parsed.particleText.words
        : defaultData.particleText.words
    },
    footer: {
      ...defaultData.footer,
      ...(parsed.footer || {})
    }
  };
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load portfolio data from localStorage:', e);
    }
    return defaultData;
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
      // ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#efefef' : '#050505');
    }
  }, [theme]);

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-instant-switch');
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove('theme-instant-switch');
      });
    });
  };

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(AUTH_KEY) === 'true';
  });

  const updateData = (newData) => {
    const merged = mergeWithDefaults(newData);
    setData(merged);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch (e) {
      console.error('Failed to save data:', e);
    }
  };

  const resetToDefault = () => {
    setData(defaultData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed to reset data:', e);
    }
    return defaultData;
  };

  const loginAdmin = (password) => {
    if (password === 'milan2026' || password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        defaultData,
        updateData,
        resetToDefault,
        theme,
        toggleTheme,
        isAdminOpen,
        setIsAdminOpen,
        isAuthenticated,
        loginAdmin,
        logoutAdmin
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
