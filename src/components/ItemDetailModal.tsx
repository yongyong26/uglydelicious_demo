import React, { useState, useEffect } from 'react';
import { X, Sparkles, MapPin, Heart, ShieldAlert, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { RescueItem } from '../types';
import { VeggieVisual } from './VeggieVisual';

interface ItemDetailModalProps {
  item: RescueItem | null;
  onClose: () => void;
  onAddToCart: (item: RescueItem, quantity: number) => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  onClose,
  onAddToCart
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'story' | 'taste' | 'recipe'>('story');
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setActiveTab('story');
    setIsAdded(false);
  }, [item?.id]);

  if (!item) return null;

  const handleRescue = () => {
    onAddToCart(item, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  const remaining = item.targetBoxes - item.rescuedBoxes;
  const rescuePercent = Math.round((item.rescuedBoxes / item.targetBoxes) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#FFFBF2] w-full max-w-2xl rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="bg-[#F8F4E6] px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6DCC3] flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 flex-1">
            <span className="px-2.5 py-1 rounded-full bg-[#E64A19] text-white text-[11px] sm:text-xs font-bold font-sans whitespace-nowrap shrink-0">
              🚨 {item.urgency} 구출 작전
            </span>
            <span className="text-xs text-[#6D4C41] font-medium flex items-center gap-1 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#388E3C] shrink-0" />
              {item.farmLocation}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037] transition-colors shrink-0 cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6">
          
          {/* Main Hero Card */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-[#F8F4E6]/60 p-4 sm:p-5 rounded-2xl border border-[#E6DCC3]">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-white flex items-center justify-center text-5xl sm:text-7xl shadow-inner border border-[#E6DCC3] shrink-0">
              <VeggieVisual
                emoji={item.emoji}
                type={item.type}
                name={item.name}
                className="w-20 h-16 sm:w-24 sm:h-20"
              />
              <span className="absolute -top-2 -right-2 text-2xl sm:text-3xl">
                {item.happyFace}
              </span>
            </div>

            <div className="flex-1 min-w-0 text-center sm:text-left space-y-2 w-full">
              <h3 className="text-xl sm:text-2xl font-display text-[#3E2723] break-keep leading-snug">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#5D4037] break-keep leading-relaxed">
                {item.subtitle}
              </p>

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 justify-center sm:justify-start pt-0.5">
                <span className="text-xs sm:text-sm text-[#8D6E63] line-through whitespace-nowrap">
                  {item.originalPrice.toLocaleString()}원
                </span>
                <span className="text-2xl sm:text-3xl font-display text-[#E64A19] whitespace-nowrap">
                  {item.rescuePrice.toLocaleString()}원
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-white bg-[#E64A19] px-2 py-0.5 rounded-md whitespace-nowrap">
                  {item.discountRate}% 할인
                </span>
                <span className="text-xs text-[#6D4C41] whitespace-nowrap">/ {item.unit}</span>
              </div>
            </div>
          </div>

          {/* Rescue Progress Bar */}
          <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3]">
            <div className="flex flex-wrap justify-between items-center gap-x-2 gap-y-1 text-xs font-bold mb-2">
              <span className="text-[#3E2723] whitespace-nowrap">구출 작전 진행 현황</span>
              <span className="text-[#E64A19] whitespace-nowrap">
                잔여 {remaining}박스 / {item.targetBoxes}박스 ({rescuePercent}% 달성)
              </span>
            </div>
            <div className="w-full bg-[#E6DCC3]/40 h-3.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#E64A19] h-full rounded-full transition-all duration-700" 
                style={{ width: `${rescuePercent}%` }}
              />
            </div>
          </div>

          {/* Tabs: Story vs Quality vs Recipe */}
          <div className="grid grid-cols-3 border-b border-[#E6DCC3]">
            <button
              onClick={() => setActiveTab('story')}
              className={`py-2.5 sm:py-3 px-1 sm:px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'story'
                  ? 'border-[#E64A19] text-[#E64A19]'
                  : 'border-transparent text-[#6D4C41] hover:text-[#3E2723]'
              }`}
            >
              📖 농장 사연
            </button>
            <button
              onClick={() => setActiveTab('taste')}
              className={`py-2.5 sm:py-3 px-1 sm:px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'taste'
                  ? 'border-[#E64A19] text-[#E64A19]'
                  : 'border-transparent text-[#6D4C41] hover:text-[#3E2723]'
              }`}
            >
              🧪 당도·품질
            </button>
            <button
              onClick={() => setActiveTab('recipe')}
              className={`py-2.5 sm:py-3 px-1 sm:px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'recipe'
                  ? 'border-[#E64A19] text-[#E64A19]'
                  : 'border-transparent text-[#6D4C41] hover:text-[#3E2723]'
              }`}
            >
              🍳 추천 레시피
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-36">
            {activeTab === 'story' && (
              <div className="space-y-4 text-xs sm:text-sm text-[#5D4037]">
                <div className="bg-[#F8F4E6] p-4 rounded-2xl border border-[#E6DCC3]">
                  <h4 className="font-bold text-[#3E2723] mb-1.5 flex items-center gap-1.5 break-keep">
                    <span className="shrink-0">🤔</span>
                    <span>왜 규격 시장에서 탈락했을까요?</span>
                  </h4>
                  <p className="leading-relaxed break-keep">{item.reason}</p>
                </div>

                <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl shrink-0">👨‍🌾</span>
                    <span className="font-bold text-[#3E2723] break-keep">{item.farmerName}</span>
                  </div>
                  <blockquote className="italic text-[#5D4037] leading-relaxed border-l-2 border-[#E64A19] pl-3 break-keep">
                    "{item.farmerMessage}"
                  </blockquote>
                </div>
              </div>
            )}

            {activeTab === 'taste' && (
              <div className="space-y-3 text-xs sm:text-sm text-[#5D4037]">
                <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[#3E2723] whitespace-nowrap">맛과 당도 평가</span>
                    <span className="px-2 py-0.5 rounded bg-green-100 text-[#2E7D32] text-xs font-bold whitespace-nowrap">
                      검증 완료 ✅
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#2E7D32] break-keep">
                    {item.tasteRating}
                  </p>
                  <p className="text-xs text-[#6D4C41] break-keep leading-relaxed">
                    외관의 미세한 흠집이나 곡률은 내부 과육 및 당도 형성과 전혀 무관하며, 일교차와 자연 생육 덕분에 오히려 영양 밀도가 더 높습니다.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#F8F4E6] p-3 rounded-xl border border-[#E6DCC3]">
                    <span className="text-[#6D4C41] block break-keep">1박스 구출 시 탄소 절감</span>
                    <span className="font-display text-base text-[#2E7D32] whitespace-nowrap inline-block mt-0.5">
                      약 {item.carbonSavedPerUnit} kg CO₂
                    </span>
                  </div>
                  <div className="bg-[#F8F4E6] p-3 rounded-xl border border-[#E6DCC3]">
                    <span className="text-[#6D4C41] block break-keep">식재료 중량</span>
                    <span className="font-display text-base text-[#3E2723] whitespace-nowrap inline-block mt-0.5">
                      약 {item.weightPerUnit} kg
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'recipe' && (
              <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3E2723]">
                  <span className="text-xl shrink-0">👩‍🍳</span>
                  <span className="break-keep">어글리 딜리셔스 에디터의 추천 팁</span>
                </div>
                <p className="text-xs sm:text-sm text-[#5D4037] leading-relaxed break-keep">
                  <b>{item.recommendedRecipe}</b> 등으로 요리하시면 버려지는 부위 없이 알뜰하고 맛있게 드실 수 있습니다.
                </p>
                <div className="bg-[#F8F4E6] p-3 rounded-xl text-xs text-[#6D4C41] break-keep leading-relaxed">
                  💡 배송 박스에 '전담 영양사의 못난이 전용 간편 레시피 엽서'가 함께 동봉됩니다.
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer (Sticky Action) */}
        <div className="bg-[#F8F4E6] p-4 sm:p-5 border-t border-[#E6DCC3] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
          
          {/* Quantity Selector */}
          <div className="flex items-center justify-between sm:justify-start gap-3">
            <span className="text-xs font-bold text-[#5D4037] sm:hidden">수량 선택</span>
            <div className="flex items-center border border-[#E6DCC3] bg-white rounded-xl overflow-hidden shadow-xs shrink-0">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-2 hover:bg-[#F8F4E6] text-[#5D4037] font-bold text-base cursor-pointer"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-4 py-2 font-sans font-bold text-[#3E2723] text-sm sm:text-base min-w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-2 hover:bg-[#F8F4E6] text-[#5D4037] font-bold text-base cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Rescue Action Button */}
          <button
            onClick={handleRescue}
            disabled={isAdded}
            className={`w-full sm:flex-1 py-3 sm:py-3.5 px-4 sm:px-6 rounded-2xl font-sans font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md whitespace-nowrap cursor-pointer ${
              isAdded
                ? 'bg-[#388E3C] text-white'
                : 'bg-[#E64A19] hover:bg-[#FF7043] text-white btn-rescue'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-5 h-5 shrink-0" />
                <span>구출대 열차에 태웠습니다!</span>
              </>
            ) : (
              <>
                <span className="shrink-0">🚂</span>
                <span>{(item.rescuePrice * quantity).toLocaleString()}원에 구출대 열차에 태우기</span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
