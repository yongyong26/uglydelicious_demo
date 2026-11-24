import React from 'react';
import { NavTabType } from './Header';

interface QuickTabBarProps {
  currentTab: NavTabType;
  onSelectTab: (tab: NavTabType) => void;
}

export const QuickTabBar: React.FC<QuickTabBarProps> = ({
  currentTab,
  onSelectTab
}) => {
  const tabs: { id: NavTabType; label: string; icon: string; count?: string }[] = [
    { id: 'home', label: '홈 & 현황', icon: '🏠' },
    { id: 'weekly', label: '이주의 긴급 구출', icon: '🚨' },
    { id: 'subscription', label: '정기 구독 설정', icon: '📦' },
    { id: 'recipes', label: '레시피', icon: '🍽️' },
    { id: 'impact', label: '내 정보', icon: '👤' },
  ];

  return (
    <div className="bg-[#FFFBF2] border-b-2 border-[#E6DCC3] py-2.5 px-3 sm:px-4 sticky top-20 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-start lg:justify-center gap-2 overflow-x-auto no-scrollbar scroll-smooth px-1">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onSelectTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap border-2 ${
                isActive
                  ? 'bg-[#E64A19] text-white border-[#E64A19]'
                  : 'bg-white text-black hover:text-[#E64A19] border-[#E6DCC3] hover:border-[#E64A19]/60 hover:bg-[#F8F4E6]'
              }`}
            >
              <span className="text-sm shrink-0">{tab.icon}</span>
              <span className="font-bold">
                {tab.label}
              </span>
              {tab.count && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold shrink-0 ${
                  isActive ? 'bg-white text-[#E64A19]' : 'bg-[#E6DCC3] text-[#3E2723]'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
