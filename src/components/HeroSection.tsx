import React, { useState } from 'react';
import { ArrowRight, Sparkles, Heart, ShieldCheck, Leaf } from 'lucide-react';
import { RescueItem } from '../types';

interface HeroSectionProps {
  onRescueItem: (item: RescueItem) => void;
  onCancelRescueItem: (itemId: string) => void;
  rescuedItemIds: string[];
  items: RescueItem[];
  onExploreWeekly: () => void;
  onNavigateTab?: (tab: 'weekly' | 'subscription') => void;
}

interface VeggieCharacterState {
  id: string;
  name: string;
  tag: string;
  emoji: string;
  sadFace: string;
  happyFace: string;
  cryingQuote: string;
  happyQuote: string;
  colorClass: string;
  itemRefId: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRescueItem,
  onCancelRescueItem,
  rescuedItemIds,
  items,
  onExploreWeekly,
  onNavigateTab
}) => {
  const characters: VeggieCharacterState[] = [
    {
      id: 'carrot',
      name: '다리 두개 당근',
      tag: '제주 구좌읍',
      emoji: '🥕',
      sadFace: '🥺',
      happyFace: '🥰',
      cryingQuote: '돌멩이 피하느라 다리가 두 개가 됐어요... 저 버려지나요?',
      happyQuote: '와아! 카레에 퐁당 넣어주실 건가요? 엄청 달콤해요!',
      colorClass: 'text-[#E64A19]',
      itemRefId: 'carrot-jeju'
    },
    {
      id: 'potato',
      name: '주근깨 감자',
      tag: '강원 평창군',
      emoji: '🥔',
      sadFace: '😢',
      happyFace: '😁',
      cryingQuote: '고랭지 햇살 듬뿍 받아 주근깨가 생긴 건데...',
      happyQuote: '삶으면 하얀 분이 펑펑! 포슬포슬 진짜 맛있어요!',
      colorClass: 'text-[#8D6E63]',
      itemRefId: 'potato-pyeongchang'
    },
    {
      id: 'apple',
      name: '상처난 우박 사과',
      tag: '경북 안동시',
      emoji: '🍎',
      sadFace: '🤕',
      happyFace: '😋',
      cryingQuote: '갑작스러운 우박에 콕 찍혔어요. 아프지만 속은 꿀사과예요.',
      happyQuote: '당도 14.2 브릭스! 제 꿀맛을 알아봐 주셔서 감동이에요!',
      colorClass: 'text-red-500',
      itemRefId: 'apple-andong'
    },
    {
      id: 'cucumber',
      name: '꼬부랑 오이',
      tag: '충남 천안시',
      emoji: '🥒',
      sadFace: '🥺',
      happyFace: '🥰',
      cryingQuote: '등이 굽었다고 규격 상자에 못 들어간대요...',
      happyQuote: '오독오독 탕탕이로 만들어주세요! 수분 충전 100%!',
      colorClass: 'text-[#388E3C]',
      itemRefId: 'cucumber-cheonan'
    }
  ];

  const [hoveredVegId, setHoveredVegId] = useState<string | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<string>('캐릭터를 터치하거나 마우스를 올려보세요! 표정이 활짝 바뀌어요 ✨');

  const handleCharClick = (char: VeggieCharacterState) => {
    const targetItem = items.find(i => i.id === char.itemRefId) || items[0];
    const alreadyRescued = rescuedItemIds.includes(targetItem.id);

    if (alreadyRescued) {
      onCancelRescueItem(targetItem.id);
      setActiveSpeech(`😢 ${char.name}이의 구출 선택을 취소했어요. "${char.cryingQuote}"`);
      return;
    }

    onRescueItem(targetItem);
    setActiveSpeech(`🎉 ${char.name}이를 구출대 열차에 태웠습니다! "${char.happyQuote}"`);
  };

  return (
    <section id="hero" className="relative pt-6 pb-14 md:pt-14 md:pb-24 overflow-hidden">
      {/* Background Kraft Paper Ambiance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Story & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5 sm:space-y-6 min-w-0">
            
            {/* Top Mission Pill */}
            <div className="inline-flex items-center gap-2 bg-[#FFFBF2] border border-[#E6DCC3] rounded-2xl sm:rounded-full px-3.5 py-1.5 shadow-xs max-w-full">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#388E3C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#388E3C]"></span>
              </span>
              <span className="text-[11px] sm:text-sm font-bold text-[#2E7D32] break-keep leading-snug text-left sm:text-center">
                🌱 로컬 농가 직송 & 탄소 절감 못난이 농산물 구출 프로젝트
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[26px] sm:text-5xl lg:text-6xl font-display text-[#3E2723] leading-[1.3] tracking-tight break-keep">
              모양은 달라도,<br />
              <span className="text-[#E64A19] relative inline-block sm:whitespace-nowrap">
                맛과 영양은 100% 똑같아요!
                <svg 
                  className="absolute w-full h-3 -bottom-2 left-0 text-[#E64A19]/30" 
                  viewBox="0 0 100 10" 
                  preserveAspectRatio="none"
                >
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span>
            </h1>

            {/* Subcopy */}
            <p className="text-sm sm:text-lg text-[#5D4037] leading-relaxed max-w-2xl mx-auto lg:mx-0 break-keep">
              우리는 농산물을 단순 <b className="text-[#3E2723]">'구매'하지 않습니다. 버려질 위기에서 '구출'합니다.</b>
              <br className="hidden sm:inline" />{' '}
              크기가 작거나 껍질에 흠집이 있다는 이유로 매대에 오르지 못한 보물 같은 채소들을
              <br className="hidden sm:inline" />{' '}
              오늘, 당신의 식탁으로 데려와 맛있게 구출해 볼까요?
            </p>

            {/* Value Props Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 py-1 text-xs sm:text-sm font-bold text-[#5D4037]">
              <span className="flex items-center gap-1.5 bg-[#FFFBF2] px-3 py-1.5 rounded-lg border border-[#E6DCC3]/60 whitespace-nowrap">
                <Leaf className="w-4 h-4 text-[#388E3C] shrink-0" />
                농가 폐기율 95% 감소
              </span>
              <span className="flex items-center gap-1.5 bg-[#FFFBF2] px-3 py-1.5 rounded-lg border border-[#E6DCC3]/60 whitespace-nowrap">
                <ShieldCheck className="w-4 h-4 text-[#E64A19] shrink-0" />
                시중가 대비 최대 45% 할인
              </span>
              <span className="flex items-center gap-1.5 bg-[#FFFBF2] px-3 py-1.5 rounded-lg border border-[#E6DCC3]/60 whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                100% 친환경 재생 패키징
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigateTab ? onNavigateTab('subscription') : onExploreWeekly()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-base sm:text-xl py-3.5 sm:py-4 px-6 sm:px-8 rounded-2xl btn-rescue cursor-pointer text-center whitespace-nowrap"
              >
                <span>🚂</span>
                구출대 열차에 태우기
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab ? onNavigateTab('weekly') : onExploreWeekly()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFBF2] hover:bg-white text-[#5D4037] font-sans font-bold text-sm sm:text-lg py-3.5 sm:py-4 px-6 sm:px-7 rounded-2xl border-2 border-[#E6DCC3] hover:border-[#388E3C] transition-colors shadow-xs cursor-pointer whitespace-nowrap"
              >
                <span>🚨</span>
                이주의 긴급 구출 작전 보기
              </button>
            </div>

            {/* Interactive Speech Bubble Notification (fixed min-height prevents layout shift on hover) */}
            <div className="bg-[#FFFBF2] border-2 border-dashed border-[#E6DCC3] rounded-2xl p-3.5 min-h-[76px] sm:min-h-[72px] text-xs sm:text-sm text-[#5D4037] flex items-center gap-3 max-w-xl mx-auto lg:mx-0 shadow-xs text-left">
              <span className="text-xl shrink-0">💬</span>
              <p className="flex-1 font-medium italic break-keep leading-relaxed">
                {activeSpeech}
              </p>
            </div>

          </div>

          {/* Right Column: 2D Vegetable Artwork with Micro-interactions */}
          <div className="lg:col-span-5 flex flex-col items-center w-full min-w-0">
            
            <div className="relative w-full max-w-md bg-[#FFFBF2]/95 rounded-3xl p-4 sm:p-7 border-2 border-[#E6DCC3] shadow-lg">
              
              {/* Kraft Tag Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E6DCC3] mb-5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#3E2723] whitespace-nowrap">
                    오늘의 못난이 친구들
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#E64A19]/10 text-[#E64A19] text-[11px] font-bold whitespace-nowrap">
                    터치 & 구출
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-[#6D4C41] whitespace-nowrap">
                  터치·마우스를 올리면 방긋!
                </span>
              </div>

              {/* Characters Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {characters.map((char) => {
                  const targetItem = items.find(i => i.id === char.itemRefId) || items[0];
                  const isHovered = hoveredVegId === char.id;
                  const isRescued = rescuedItemIds.includes(targetItem.id);
                  const isHappy = isHovered || isRescued;

                  return (
                    <div
                      key={char.id}
                      onMouseEnter={() => {
                        setHoveredVegId(char.id);
                        setActiveSpeech(`"${char.happyQuote}"`);
                      }}
                      onMouseLeave={() => {
                        setHoveredVegId(null);
                      }}
                      onClick={() => handleCharClick(char)}
                      className={`group relative flex flex-col items-center justify-between p-3 sm:p-4 rounded-2xl border-2 cursor-pointer transition-colors duration-200 select-none ${
                        isHappy 
                          ? 'bg-amber-50/90 border-[#E64A19] shadow-md' 
                          : 'bg-[#F8F4E6]/70 border-[#E6DCC3]/80 hover:border-[#E64A19]/60'
                      }`}
                    >
                      {/* Origin Tag in normal flow so it never overlaps emojis */}
                      <span className="inline-block text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#6D4C41] border border-[#E6DCC3] whitespace-nowrap mb-2">
                        {char.tag}
                      </span>

                      {/* Character Visual Stage with dedicated fixed space (zero jitter on hover) */}
                      <div className="relative w-20 h-16 sm:w-24 sm:h-20 flex items-center justify-center my-1">
                        {/* Body Emoji */}
                        <div className="text-5xl sm:text-6xl filter drop-shadow-sm leading-none">
                          {char.emoji}
                        </div>

                        {/* Emotion Face Badge cleanly placed in corner bubble */}
                        <div 
                          className={`absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border shadow-xs flex items-center justify-center text-base sm:text-xl transition-colors duration-200 ${
                            isHappy ? 'border-[#E64A19] bg-amber-50' : 'border-[#E6DCC3]'
                          }`}
                        >
                          {isHappy ? char.happyFace : char.sadFace}
                        </div>

                        {/* Static Heart when happy */}
                        {isHappy && (
                          <span className="absolute top-0 left-0 text-red-500 text-xs sm:text-sm pointer-events-none">
                            ❤️
                          </span>
                        )}
                      </div>

                      {/* Name & Title */}
                      <h3 className="font-sans font-bold text-xs sm:text-sm text-[#3E2723] mt-2 group-hover:text-[#E64A19] transition-colors text-center break-keep leading-snug">
                        {char.name}
                      </h3>

                      {/* Micro Action Button */}
                      <button
                        type="button"
                        className={`mt-2.5 w-full py-1.5 px-2 rounded-xl text-[11px] sm:text-xs font-sans font-bold flex items-center justify-center gap-1 transition-all whitespace-nowrap ${
                          isRescued
                            ? 'bg-[#2E7D32] text-white shadow-xs'
                            : 'bg-[#E64A19] group-hover:bg-[#FF7043] text-white shadow-xs'
                        }`}
                      >
                        {isRescued ? (
                          <>
                            <span>✨</span> 구출 완료!
                          </>
                        ) : (
                          <>
                            <span>🚂</span> 구출하기
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Micro Guide */}
              <div className="mt-5 pt-3.5 border-t border-[#E6DCC3] flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#6D4C41]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm sm:text-base shrink-0">💡</span>
                  <span className="break-keep font-medium">단 하나의 못난이도 버려지지 않도록</span>
                </div>
                <span className="font-bold text-[#E64A19] whitespace-nowrap shrink-0">100% 국내산</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
