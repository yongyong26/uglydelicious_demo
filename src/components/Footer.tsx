import React from 'react';
import { NavTabType } from './Header';

interface FooterProps {
  onNavigateTab: (tab: NavTabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab }) => {
  const handleQuickJump = (tab: NavTabType, sectionId?: string) => {
    onNavigateTab(tab);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  return (
    <footer className="bg-[#3E2723] text-[#FFFBF2] pt-16 pb-12 border-t-4 border-[#5D4037]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🥕</span>
              <span className="text-2xl font-display text-white">
                Ugly Delicious
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#388E3C] text-white font-bold">
                어글리 딜리셔스
              </span>
            </div>
            
            <p className="text-sm text-[#E6DCC3] max-w-sm leading-relaxed break-keep">
              우리는 농산물을 단순 '구매'하지 않습니다. 버려질 위기에서 '구출'합니다.
              외모보다 본질의 맛과 영양, 그리고 지구를 생각하는 가치 소비에 동참해 주세요.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-amber-200">
              <span className="whitespace-nowrap">🌱 누적 구출 15.4톤 돌파</span>
              <span className="hidden sm:inline">·</span>
              <span className="whitespace-nowrap">🌲 탄소 3.3톤 절감</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
              바로가기
            </h4>
            <ul className="space-y-2 text-xs text-[#E6DCC3]">
              <li>
                <button type="button" onClick={() => handleQuickJump('home', 'hero')} className="hover:text-amber-200 transition-colors cursor-pointer">
                  홈 & 히어로 캐릭터
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleQuickJump('home', 'live-impact')} className="hover:text-amber-200 transition-colors cursor-pointer">
                  실시간 전국 구출 현황바
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleQuickJump('weekly')} className="hover:text-amber-200 transition-colors cursor-pointer">
                  이주의 긴급 구출 작전
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleQuickJump('subscription')} className="hover:text-amber-200 transition-colors cursor-pointer">
                  정기 구독 & 편식 방지 박스
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleQuickJump('recipes')} className="hover:text-amber-200 transition-colors cursor-pointer">
                  구출된 친구들의 식탁 (레시피)
                </button>
              </li>
            </ul>
          </div>

          {/* Service & Contact */}
          <div className="space-y-3">
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider">
              고객 & 농가 상생 센터
            </h4>
            <div className="space-y-1.5 text-xs text-[#E6DCC3] break-keep leading-relaxed">
              <p>운영시간: 평일 09:30 ~ 18:00 (주말/공휴일 휴무)</p>
              <p>이메일: help@uglydelicious.kr</p>
              <p>농가 입점 & 구출 제보: partner@uglydelicious.kr</p>
              <p className="pt-2 text-[11px] text-white/60 leading-relaxed">
                (주) 어글리 딜리셔스 | 대표자: 구출대장 | 사업자등록번호: 2026-UD-0101
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 Ugly Delicious (어글리 딜리셔스). All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">이용약관</span>
            <span className="hover:text-white cursor-pointer">개인정보처리방침</span>
            <span className="hover:text-white cursor-pointer">친환경 약속 서약문</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
