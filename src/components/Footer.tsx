import React, { useState } from 'react';
import { X, Sparkles, UserCheck, Bot, BookOpen, ImageOff, FileText, Shield, Leaf } from 'lucide-react';
import { NavTabType } from './Header';

interface FooterProps {
  onNavigateTab: (tab: NavTabType) => void;
}

type FooterModalType = 'credits' | 'terms' | 'privacy' | 'pledge' | null;

export const Footer: React.FC<FooterProps> = ({ onNavigateTab }) => {
  const [activeModal, setActiveModal] = useState<FooterModalType>(null);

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
    <>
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

          {/* Bottom copyright & Credits */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
            <p className="text-center sm:text-left">© 2026 Ugly Delicious (어글리 딜리셔스). All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={() => setActiveModal('credits')}
                className="text-amber-200 hover:text-white font-bold underline underline-offset-4 cursor-pointer transition-colors"
              >
                Credits (제작·출처)
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                이용약관
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                개인정보처리방침
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('pledge')}
                className="hover:text-white cursor-pointer transition-colors"
              >
                친환경 약속 서약문
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Footer Info & Credits Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-[#FFFBF2] w-full max-w-lg rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col relative text-[#3E2723]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#F8F4E6] px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                {activeModal === 'credits' && <Sparkles className="w-5 h-5 text-[#E64A19]" />}
                {activeModal === 'terms' && <FileText className="w-5 h-5 text-[#E64A19]" />}
                {activeModal === 'privacy' && <Shield className="w-5 h-5 text-[#388E3C]" />}
                {activeModal === 'pledge' && <Leaf className="w-5 h-5 text-[#388E3C]" />}
                <h3 className="font-display text-lg text-[#3E2723]">
                  {activeModal === 'credits' && 'Credits · 제작 정보 및 출처'}
                  {activeModal === 'terms' && '이용약관 (데모 서비스 안내)'}
                  {activeModal === 'privacy' && '개인정보처리방침 (로컬 저장 안내)'}
                  {activeModal === 'pledge' && '친환경 약속 서약문'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-full hover:bg-[#E6DCC3]/60 text-[#5D4037] transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#5D4037] leading-relaxed break-keep">
              {activeModal === 'credits' && (
                <>
                  <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#3E2723]">
                      <UserCheck className="w-4 h-4 text-[#E64A19]" />
                      <span>내가 한 일 (기획 · 검수)</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-[#5D4037]">
                      <li>못난이 농산물 구출 서비스 'Ugly Delicious' 콘셉트 및 기획안 작성</li>
                      <li>주요 메뉴(홈, 이주의 구출, 정기 구독, 레시피, 내 정보) 및 사용자 흐름 설계</li>
                      <li>로그인·결제·배송지 입력·캐릭터 토글 등 기능 요구사항 정의 및 QA 검수</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#3E2723]">
                      <Bot className="w-4 h-4 text-[#388E3C]" />
                      <span>AI가 한 일 (구현 보조)</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-[#5D4037]">
                      <li>React, TypeScript, Tailwind CSS 기반 UI 컴포넌트 및 반응형 레이아웃 코드 작성</li>
                      <li>구출대 열차(장바구니), 구독 제외 옵션, 레시피 등록·공감, 임팩트·배지 상태 관리 구현</li>
                      <li>예외 처리·빌드 검증 및 GitHub Pages 정적 배포 설정 구성</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#3E2723]">
                      <BookOpen className="w-4 h-4 text-[#5D4037]" />
                      <span>출처 (라이브러리 · 폰트 · API)</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-[#5D4037]">
                      <li>UI 아이콘: Lucide React (<span className="font-mono">lucide-react</span>)</li>
                      <li>폰트: Pretendard (ORIONCACTUS CDN), Jua · Noto Sans KR (Google Fonts)</li>
                      <li>프레임워크 & 효과: React, Vite, Tailwind CSS, <span className="font-mono">canvas-confetti</span></li>
                      <li>도로명 주소 검색: 카카오 우편번호 서비스, OpenStreetMap Nominatim (대체 검색)</li>
                    </ul>
                  </div>

                  <div className="bg-[#F8F4E6] p-4 rounded-2xl border border-[#E6DCC3] space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#3E2723]">
                      <ImageOff className="w-4 h-4 text-[#E64A19]" />
                      <span>AI로 만든 이미지 표시</span>
                    </div>
                    <p className="text-xs text-[#5D4037]">
                      본 프로젝트에는 생성형 AI로 만든 이미지 파일이 사용되지 않았습니다. 농산물 캐릭터와 그래픽 요소는 유니코드 이모지(Emoji) 및 기본 SVG·아이콘으로 구성되어 있습니다.
                    </p>
                  </div>
                </>
              )}

              {activeModal === 'terms' && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p>
                    본 웹 애플리케이션은 못난이 농산물 구출 마켓 콘셉트를 체험할 수 있도록 제작된 <b>프로토타입 데모 서비스</b>입니다.
                  </p>
                  <p>
                    화면 내 상품 가격, 결제 진행, 포인트 적립, 구출 인증서 발급은 모두 시연용 가상 동작이며 실제 금융 결제나 실물 배송이 발생하지 않습니다.
                  </p>
                </div>
              )}

              {activeModal === 'privacy' && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p>
                    회원가입 및 내 정보 수정 시 입력하는 이름, 닉네임, 이메일, 전화번호, 주소 정보는 외부 서버로 전송되지 않으며 <b>사용자 브라우저의 로컬 저장소(localStorage)</b>에만 임시 보관됩니다.
                  </p>
                  <p>
                    시연용이므로 실제 민감한 개인정보나 평소 사용하는 비밀번호 대신 테스트용 정보를 입력해 사용하시기 바랍니다.
                  </p>
                </div>
              )}

              {activeModal === 'pledge' && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p className="font-bold text-[#2E7D32]">
                    🌱 어글리 딜리셔스 3대 친환경 약속
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>외형 규격 때문에 버려지는 신선한 농산물을 우선 수매해 폐기율과 메탄가스 배출을 줄입니다.</li>
                    <li>비닐·스티로폼 대신 무표백 크라프트 박스, 종이 테이프, 순수 물 아이스팩을 지향합니다.</li>
                    <li>농가에는 정당한 수매 수익을, 소비자에게는 합리적인 식탁을 연결합니다.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-[#F8F4E6] px-6 py-3.5 border-t border-[#E6DCC3] flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
