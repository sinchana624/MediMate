import React from 'react';
import { Home, Search, Pill, BarChart3, AlertOctagon, Boxes } from 'lucide-react';
import { NavTab } from './Navbar';

interface MobileNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onTabChange }) => {
  const items = [
    { id: 'dashboard' as NavTab, label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'medicines' as NavTab, label: 'Library', icon: <Search className="w-5 h-5" /> },
    { id: 'medications' as NavTab, label: 'My Meds', icon: <Pill className="w-5 h-5" /> },
    { id: 'stock' as NavTab, label: 'Stock', icon: <Boxes className="w-5 h-5" /> },
    { id: 'progress' as NavTab, label: 'Progress', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'interactions' as NavTab, label: 'Interactions', icon: <AlertOctagon className="w-5 h-5" /> },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090d16]/95 backdrop-blur-lg border-t border-slate-800/90 shadow-2xl px-2 py-1.5">
      <div className="flex items-center justify-around">
        {items.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'text-teal-400 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-0.5 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
