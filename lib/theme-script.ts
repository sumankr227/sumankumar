/** Inline, pre-paint script: resolves the saved preference (default: system) onto <html data-theme>. */
export const THEME_KEY = "theme";
export const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem('${"theme"}')||'system';var d=p==='dark'||(p==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');document.documentElement.setAttribute('data-theme-pref',p);}catch(e){}})();`;
