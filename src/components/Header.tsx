import React, { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { UserImpact, UserProfile } from '../types';

export type NavTabType = 'home' | 'weekly' | 'subscription' | 'recipes' | 'impact';

interface HeaderProps {
  currentTab: NavTabType;
  onSelectTab: (tab: NavTabType) => void;
  trainItemCount: number;
  onOpenTrain: () => void;
  onOpenImpact: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  userImpact: UserImpact;
  currentUser: UserProfile | null;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  trainItemCount,
  onOpenTrain,
  onOpenImpact,
  onOpenAuth,
  onLogout,
  userImpact,
  currentUser
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabClick = (tab: NavTabType) => {
    setMobileMenuOpen(false);
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { id: NavTabType; label: string; icon: string; count?: string }[] = [
    { id: 'home', label: '홈 & 현황', icon: '🏠' },
    { id: 'weekly', label: '이 주의 긴급 구출', icon: '🚨' },
    { id: 'subscription', label: '정기 구독 설정', icon: '📦' },
    { id: 'recipes', label: '레시피', icon: '🍽️' },
    { id: 'impact', label: '내 정보', icon: '👤' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#F8F4E6] border-b border-[#E6DCC3]/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2 sm:gap-4">
          
          {/* Logo with balanced, natural spacing */}
          <div 
            onClick={() => handleTabClick('home')} 
            className="flex items-center gap-1.5 sm:gap-2 cursor-pointer group select-none shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#E64A19] flex items-center justify-center text-white text-base sm:text-xl shadow-md group-hover:scale-105 transition-transform shrink-0">
              🥕
            </div>
            <div className="flex flex-col items-start justify-center">
              <span className="text-sm xs:text-base sm:text-2xl md:text-3xl font-display text-[#3E2723] tracking-tight whitespace-nowrap leading-tight">
                Ugly Delicious
              </span>
              <div className="flex items-center mt-0.5">
                <span className="inline-flex items-center text-[11px] sm:text-xs px-2.5 py-0.5 rounded-full bg-[#2E7D32] text-white font-sans font-bold tracking-normal whitespace-nowrap shrink-0 shadow-2xs">
                  구출 프로젝트
                </span>
              </div>
            </div>
          </div>

          {/* Right Action Buttons - Clean top right with Login (when logged out) & Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            
            {!currentUser && (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1 sm:gap-1.5 bg-[#FFFBF2] hover:bg-amber-50 border border-[#E64A19] px-2 sm:px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-2xs hover:scale-102 shrink-0 whitespace-nowrap cursor-pointer"
                title="로그인하고 임팩트 기록하기"
              >
                <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-[#E64A19]/10 flex items-center justify-center text-[#E64A19] shrink-0">
                  <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <span className="leading-tight font-bold text-[11px] sm:text-xs text-[#E64A19] whitespace-nowrap break-keep block">
                  로그인/가입
                </span>
              </button>
            )}

            {/* Hamburger Toggle (오른쪽 위에 있는 작대기 세개 ☰ - 선명하고 잘 보이도록 강조) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white hover:bg-[#FFFBF2] text-[#3E2723] hover:text-[#E64A19] border-2 border-[#5D4037]/30 hover:border-[#E64A19] shrink-0 cursor-pointer transition-all shadow-xs flex items-center justify-center active:scale-95"
              aria-label="전체 메뉴 열기 (작대기 세개)"
              title="전체 메뉴 열기 (작대기 세개)"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#E64A19]" strokeWidth={2.5} />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-[#3E2723]" strokeWidth={2.5} />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Menu Drawer (오른쪽 위 작대기 세개 눌렀을 때 열리는 전체 네비게이션 화면) */}
      {mobileMenuOpen && (
        <div className="bg-[#FFFBF2] border-b-2 border-[#E6DCC3] px-4 pt-3 pb-6 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-w-2xl mx-auto space-y-2 font-bold text-[#5D4037]">
            {/* Navigation Tab Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const isActive = currentTab === link.id;
                return (
                  <button 
                    key={link.id}
                    onClick={() => handleTabClick(link.id)} 
                    className={`text-left py-3 px-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-[#E64A19] text-white shadow-xs' 
                        : 'bg-white hover:bg-[#F8F4E6] text-[#3E2723] border border-[#E6DCC3]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base shrink-0">{link.icon}</span>
                      <span className="font-bold">{link.label}</span>
                    </div>
                    {link.count && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-sans font-bold ${
                        isActive ? 'bg-white text-[#E64A19]' : 'bg-[#E6DCC3] text-[#5D4037]'
                      }`}>
                        {link.count}
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTrain();
                }}
                className="text-left py-3 px-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm font-bold transition-all cursor-pointer bg-white hover:bg-[#F8F4E6] text-[#3E2723] border border-[#E6DCC3]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base shrink-0">🚂</span>
                  <span className="font-bold">구출대 열차</span>
                </div>
                {trainItemCount > 0 && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-sans font-bold bg-[#E64A19] text-white">
                    {trainItemCount}
                  </span>
                )}
              </button>
            </div>
            
            {/* Login CTA when logged out */}
            {!currentUser && (
              <div className="pt-3 border-t border-[#E6DCC3] space-y-2 mt-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full text-center py-3.5 px-4 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm whitespace-nowrap break-keep cursor-pointer active:scale-98 transition-all"
                >
                  <User className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap break-keep font-bold">로그인 / 신규 대원 가입하고 임팩트 시작</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
