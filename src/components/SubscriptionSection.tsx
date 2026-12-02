import React, { useState } from 'react';
import { Check, AlertTriangle, Sparkles, HelpCircle, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { SUBSCRIPTION_BOXES, EXCLUDABLE_VEGGIES, BONUS_VEGGIES } from '../data/mockData';
import { SubscriptionBox } from '../types';
import { VeggieVisual } from './VeggieVisual';

interface SubscriptionSectionProps {
  onSubscribe: (box: SubscriptionBox, cycle: string, excluded: string[], bonus: string) => void;
}

export const SubscriptionSection: React.FC<SubscriptionSectionProps> = ({
  onSubscribe
}) => {
  const [selectedBoxId, setSelectedBoxId] = useState<string>('box-family');
  const [deliveryCycle, setDeliveryCycle] = useState<string>('2주에 1회');
  const [excludedVeggies, setExcludedVeggies] = useState<string[]>([]);
  const [selectedBonus, setSelectedBonus] = useState<string>('꿀고구마 500g');
  const [showWarning, setShowWarning] = useState<boolean>(false);
  const [shakeContainer, setShakeContainer] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const selectedBox = SUBSCRIPTION_BOXES.find(b => b.id === selectedBoxId) || SUBSCRIPTION_BOXES[1];

  const toggleExcludeVeggie = (vegName: string) => {
    if (excludedVeggies.includes(vegName)) {
      setExcludedVeggies(excludedVeggies.filter(v => v !== vegName));
      setShowWarning(false);
    } else {
      if (excludedVeggies.length >= 2) {
        setShowWarning(true);
        setShakeContainer(true);
        setTimeout(() => setShakeContainer(false), 500);
      } else {
        setExcludedVeggies([...excludedVeggies, vegName]);
        setShowWarning(false);
      }
    }
  };

  const handleSubscribeClick = () => {
    onSubscribe(selectedBox, deliveryCycle, excludedVeggies, selectedBonus);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 2000);
  };

  return (
    <section id="subscription" className="py-12 sm:py-24 bg-[#FFFBF2]/50 border-t border-[#E6DCC3]/80 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display text-[#3E2723] break-keep">
            정기 구출 박스 선택
          </h2>
          <p className="text-sm sm:text-lg text-[#5D4037] mt-3 max-w-xl mx-auto break-keep leading-relaxed">
            가구 규모에 맞는 박스를 고르고, 안 먹는 채소는 쏙 빼주세요.
            <br className="hidden sm:inline" />{' '}
            새벽 산지 직송으로 가장 신선한 못난이 채소가 집 앞까지 찾아갑니다.
          </p>
        </div>

        {/* 1. Box Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 sm:mb-12">
          {SUBSCRIPTION_BOXES.map((box) => {
            const isSelected = selectedBoxId === box.id;

            return (
              <div
                key={box.id}
                onClick={() => setSelectedBoxId(box.id)}
                className={`bento-card rounded-3xl p-5 sm:p-7 border-2 cursor-pointer transition-all duration-300 relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-[#E64A19] shadow-xl ring-4 ring-[#E64A19]/10'
                    : 'bg-[#FFFBF2] border-[#E6DCC3] hover:border-[#E64A19]/60'
                }`}
              >
                {/* Popular Badge */}
                {box.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#E64A19] text-white font-bold text-xs px-3.5 py-1 rounded-full shadow-sm whitespace-nowrap break-keep">
                    ★ 가장 인기
                  </div>
                )}

                <div>
                  {/* Icon & Recommended Pill */}
                  <div className="flex items-center justify-between gap-2 mb-4 mt-1">
                    <span className="w-14 h-14 rounded-2xl bg-[#F8F4E6] flex items-center justify-center text-3xl shadow-xs shrink-0">
                      {box.emoji}
                    </span>
                    <span className="text-xs font-bold text-[#6D4C41] bg-[#E6DCC3]/40 px-2.5 py-1 rounded-lg whitespace-nowrap">
                      {box.recommendedFor}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl font-display text-[#3E2723] mb-1 break-keep">
                    {box.title}
                  </h3>
                  <p className="text-xs text-[#6D4C41] mb-4 leading-relaxed break-keep">
                    {box.description}
                  </p>

                  {/* Price */}
                  <div className="border-y border-[#E6DCC3]/50 py-3 my-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="text-3xl font-display text-[#E64A19] whitespace-nowrap">
                      {box.price.toLocaleString()}원
                    </span>
                    <span className="text-xs text-[#6D4C41] font-bold whitespace-nowrap">/ 회 (무료배송)</span>
                  </div>

                  {/* Benefits */}
                  <ul className="space-y-2 text-xs text-[#5D4037] mb-6">
                    {box.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#388E3C] mt-0.5 shrink-0" />
                        <span className="break-keep leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select Radio Pill */}
                <button
                  type="button"
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#E64A19] text-white shadow-sm'
                      : 'bg-[#E6DCC3]/50 text-[#5D4037] hover:bg-[#E6DCC3]'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" />
                      선택됨
                    </>
                  ) : (
                    '이 박스 선택하기'
                  )}
                </button>

              </div>
            );
          })}
        </div>

        {/* 2. Interactive Delivery Cycle Selection */}
        <div className="bg-[#FFFBF2] rounded-3xl p-5 sm:p-8 border-2 border-[#E6DCC3] mb-6 sm:mb-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-base sm:text-lg font-display text-[#3E2723] flex items-center gap-2 whitespace-nowrap">
              <span>📅</span> 배송 주기 선택
            </h4>
            <span className="text-xs text-[#6D4C41] break-keep">
              언제든 배송 건너뛰기 & 해지 위약금 없음
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {['1주에 1회', '2주에 1회', '4주에 1회'].map((cycle) => {
              const active = deliveryCycle === cycle;
              return (
                <button
                  key={cycle}
                  onClick={() => setDeliveryCycle(cycle)}
                  className={`py-3 sm:py-3.5 px-1.5 sm:px-4 rounded-2xl font-bold text-xs sm:text-sm transition-all border-2 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-amber-100/60 border-[#E64A19] text-[#E64A19] shadow-xs'
                      : 'bg-white border-[#E6DCC3] text-[#5D4037] hover:border-[#E64A19]/50'
                  }`}
                >
                  {cycle}
                  {cycle === '2주에 1회' && (
                    <span className="block text-[10px] font-bold text-[#2E7D32] mt-0.5 whitespace-nowrap">
                      가장 인기 🌿
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Interactive Exclusion UI (편식 방지: 원하지 않는 채소 제외, 최대 2개) */}
        <div className="bg-[#FFFBF2] rounded-3xl p-5 sm:p-8 border-2 border-[#E6DCC3] mb-6 sm:mb-8 shadow-xs">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
            <div>
              <h4 className="text-base sm:text-xl font-display text-[#3E2723] flex flex-wrap items-center gap-1.5 sm:gap-2 break-keep">
                <span className="shrink-0">🙅</span>
                <span>편식 방지: 제외할 채소 선택</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#E64A19]/10 text-[#E64A19] font-bold font-sans whitespace-nowrap shrink-0">
                  최대 2개
                </span>
              </h4>
              <p className="text-xs sm:text-sm text-[#6D4C41] mt-1.5 break-keep leading-relaxed">
                알레르기가 있거나 선호하지 않는 채소는 콕 집어 빼드려요. 다른 영양 채소로 대체됩니다.
              </p>
            </div>

            {/* Warning Message with Shake trigger */}
            {showWarning && (
              <div className="bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-bounce whitespace-nowrap self-start sm:self-center shrink-0">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                최대 2개까지만 제외할 수 있어요!
              </div>
            )}
          </div>

          {/* Tags Container with potential Shake animation */}
          <div 
            className={`flex flex-wrap gap-2 sm:gap-2.5 ${shakeContainer ? 'shake' : ''}`}
            id="veg-tags-container"
          >
            {EXCLUDABLE_VEGGIES.map((veg) => {
              const isExcluded = excludedVeggies.includes(veg.name);

              return (
                <button
                  key={veg.id}
                  type="button"
                  onClick={() => toggleExcludeVeggie(veg.name)}
                  className={`veg-tag px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isExcluded
                      ? 'bg-[#E64A19] text-white border-[#E64A19] shadow-sm'
                      : 'bg-white text-[#5D4037] border-[#E6DCC3] hover:border-[#E64A19]/50'
                  }`}
                >
                  <VeggieVisual emoji={veg.emoji} type={veg.id} name={veg.name} className="w-4 h-4" />
                  <span>{veg.name}</span>
                  {isExcluded && <span className="ml-1 text-white text-xs">✕</span>}
                </button>
              );
            })}
          </div>

          {/* Selected Excluded Veggies Status Summary */}
          <div className="mt-5 sm:mt-6 p-3.5 sm:p-4 bg-white rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm gap-1.5 sm:gap-2">
            <span className="text-[#6D4C41] font-medium whitespace-nowrap">
              현재 제외된 채소 ({excludedVeggies.length}/2):
            </span>
            <div className="font-bold">
              {excludedVeggies.length === 0 ? (
                <span className="text-[#2E7D32] flex items-start sm:items-center gap-1 break-keep">
                  <span className="shrink-0">✨</span>
                  <span>없음 (모든 채소를 골고루 맛있게 구출합니다)</span>
                </span>
              ) : (
                <span className="text-[#E64A19] flex items-start sm:items-center gap-1 break-keep">
                  <span className="shrink-0">🚫</span>
                  <span>{excludedVeggies.join(', ')} 제외 확정</span>
                </span>
              )}
            </div>
          </div>

        </div>

        {/* 4. Bonus Veggie Gift (구출대원 특별 덤) */}
        <div className="bg-[#FFFBF2] rounded-3xl p-5 sm:p-8 border-2 border-[#E6DCC3] mb-8 sm:mb-10 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-base sm:text-lg font-display text-[#3E2723] flex items-center gap-2 break-keep">
              <span className="shrink-0">🎁</span>
              <span>첫 구독 특별 덤 증정 (1종 선택)</span>
            </h4>
            <span className="text-xs font-bold text-[#2E7D32] bg-green-100 px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
              무료 선물 0원
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {BONUS_VEGGIES.map(bonus => {
              const active = selectedBonus === bonus.name;
              return (
                <button
                  key={bonus.id}
                  onClick={() => setSelectedBonus(bonus.name)}
                  className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-50 border-[#388E3C] text-[#2E7D32] shadow-xs'
                      : 'bg-white border-[#E6DCC3] text-[#5D4037] hover:border-[#388E3C]/50'
                  }`}
                >
                  <span className="text-2xl block mb-1">{bonus.emoji}</span>
                  <span className="text-xs font-bold block break-keep leading-snug">{bonus.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Summary Sticky Rescue Box Action */}
        <div className="bg-gradient-to-r from-[#5D4037] to-[#3E2723] text-[#FFFBF2] rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5 text-center md:text-left min-w-0 w-full md:w-auto">
            <div className="flex items-center gap-2 justify-center md:justify-start text-xs font-bold text-amber-200 whitespace-nowrap">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>정기 구출 구독 요약</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-display text-white break-keep">
              {selectedBox.title} ({deliveryCycle})
            </h3>
            <p className="text-xs sm:text-sm text-[#E6DCC3] break-keep leading-relaxed">
              제외: {excludedVeggies.length > 0 ? excludedVeggies.join(', ') : '없음'} | 덤 선물: {selectedBonus}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full md:w-auto shrink-0">
            <div className="text-center md:text-right">
              <span className="text-xs text-[#E6DCC3] block whitespace-nowrap">정기 결제 금액</span>
              <span className="text-2xl sm:text-3xl font-display text-white whitespace-nowrap">
                {selectedBox.price.toLocaleString()}원
              </span>
            </div>

            <button
              onClick={handleSubscribeClick}
              className="w-full sm:w-auto py-3.5 sm:py-4 px-5 sm:px-8 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-base sm:text-lg btn-rescue flex items-center justify-center gap-2 shadow-lg whitespace-nowrap cursor-pointer"
            >
              <span className="shrink-0">🚂</span>
              <span>{isSubmitted ? '구출대 열차 탑승 완료!' : '구출대 열차에 태우기'}</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
