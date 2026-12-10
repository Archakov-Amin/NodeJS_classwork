import { create } from 'zustand';

interface SettingsState {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => {
  // Проверяем сохраненную тему или ставим темную по умолчанию
  const savedTheme = (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  
  // Применяем тему сразу при загрузке
  if (savedTheme === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');

  return {
    theme: savedTheme,
    toggleTheme: () => set((state) => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      
      if (newTheme === 'dark') document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      
      return { theme: newTheme };
    }),
  };
});