// Theme preference: 'system' (follow the OS), 'light', or 'dark'.
// The inline script in template.html applies a saved choice on load;
// this module reads and changes it afterwards.

const STORAGE_KEY = 'theme';
const THEMES = ['system', 'light', 'dark'];

function getThemePreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

function setThemePreference(theme) {
  const root = document.documentElement;

  if (theme === 'light' || theme === 'dark') {
    root.setAttribute('data-theme', theme);
  } else {
    root.removeAttribute('data-theme');
  }

  try {
    if (theme === 'light' || theme === 'dark') {
      localStorage.setItem(STORAGE_KEY, theme);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage can be unavailable (e.g. private browsing); the choice
    // still applies for this visit.
  }
}

export { THEMES, getThemePreference, setThemePreference };
