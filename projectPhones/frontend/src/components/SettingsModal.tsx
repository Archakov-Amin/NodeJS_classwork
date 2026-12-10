import { X, Moon, Sun, MonitorSmartphone } from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';

export default function SettingsModal({ onClose }: { onClose: () => void }) {
  const { theme, toggleTheme } = useSettingsStore();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors">
          <X className="h-5 w-5" />
        </button>
        
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Настройки</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-zinc-500 mb-3">Оформление</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => theme !== 'light' && toggleTheme()}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'}`}
              >
                <Sun className="h-5 w-5" /> Светлая
              </button>
              <button 
                onClick={() => theme !== 'dark' && toggleTheme()}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'}`}
              >
                <Moon className="h-5 w-5" /> Темная
              </button>
            </div>
          </div>

          <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800"></div>
          
          <div className="flex items-center justify-between opacity-50 cursor-not-allowed">
            <div className="flex items-center gap-3">
              <MonitorSmartphone className="h-5 w-5 text-zinc-500" />
              <span className="text-sm text-zinc-900 dark:text-zinc-300">Компактный вид</span>
            </div>
            <div className="h-6 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700 relative">
              <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}