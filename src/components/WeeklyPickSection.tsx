import React, { useState } from 'react';
import { RescueItem } from '../types';
import { MapPin, AlertCircle, Sparkles, Eye, ArrowRight, Heart } from 'lucide-react';
import { VeggieVisual } from './VeggieVisual';

interface WeeklyPickSectionProps {
  items: RescueItem[];
  onSelectItem: (item: RescueItem) => void;
  onAddToCart: (item: RescueItem) => void;
}

export const WeeklyPickSection: React.FC<WeeklyPickSectionProps> = ({
  items,
  onSelectItem,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const FRUIT_TYPES = ['apple', 'pear', 'citrus', 'strawberry'];
  const urgentCount = items.filter(item => item.urgency === '긴급').length;
  const fruitCount = items.filter(item => FRUIT_TYPES.includes(item.type)).length;
  const veggieCount = items.filter(item => !FRUIT_TYPES.includes(item.type)).length;

  const categories = [
    { id: 'all', label: `전체 긴급 작전 (${items.length})` },
    { id: 'urgent', label: `🚨 긴급 구조 (${urgentCount})` },
    { id: 'fruit', label: `🍎 과일류 (${fruitCount})` },
    { id: 'veggie', label: `🥕 채소류 (${veggieCount})` },
  ];

  const filteredItems = items.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'urgent') return item.urgency === '긴급';
    if (selectedCategory === 'fruit') return FRUIT_TYPES.includes(item.type);
    if (selectedCategory === 'veggie') return !FRUIT_TYPES.includes(item.type);
    return true;
  });

  return (
    <section id="weekly-pick" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-[#3E2723]">
              🚨 이주의 긴급 구출 작전
            </h2>
            <p className="text-base sm:text-lg text-[#5D4037] mt-2 max-w-xl">
              갑작스러운 기상 이변이나 규격 선별로 버려질 위기에 처한 로컬 농산물입니다.<br className="hidden sm:inline" />
              오늘 식탁으로 구출해 맛있는 기적을 만들어 주세요.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#E64A19] text-white shadow-sm'
                    : 'bg-[#FFFBF2] text-[#5D4037] border border-[#E6DCC3] hover:border-[#E64A19]/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => {
            const isHovered = hoveredItemId === item.id;
            const remaining = item.targetBoxes - item.rescuedBoxes;
            const rescuePercent = Math.round((item.rescuedBoxes / item.targetBoxes) * 100);

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredItemId(item.id)}
                onMouseLeave={() => setHoveredItemId(null)}
                className="bento-card bg-[#FFFBF2] rounded-3xl border-2 border-[#E6DCC3] hover:border-[#E64A19] overflow-hidden flex flex-col justify-between transition-all duration-300 relative group"
              >
                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold text-white shadow-xs ${
                    item.urgency === '긴급' ? 'bg-[#E64A19]' : 'bg-[#388E3C]'
                  }`}>
                    {item.urgency}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFFBF2]/90 text-[#5D4037] border border-[#E6DCC3] whitespace-nowrap">
                    {item.discountRate}% 할인
                  </span>
                </div>

                {/* Farmer Location Tag */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="text-[11px] font-bold text-[#8D6E63] bg-white/80 px-2 py-0.5 rounded-md border border-[#E6DCC3] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#388E3C]" />
                    {item.farmLocation.split(' ')[0]}
                  </span>
                </div>

                {/* Product Character Visual Canvas */}
                <div 
                  onClick={() => onSelectItem(item)}
                  className="pt-14 pb-8 px-6 bg-gradient-to-b from-[#F8F4E6] to-[#FFFBF2] flex flex-col items-center justify-center cursor-pointer relative"
                >
                  <div className="relative my-2 select-none">
                    {/* Big Emoji / Custom Visual */}
                    <div className="text-7xl sm:text-8xl transition-transform duration-300 group-hover:scale-110 filter drop-shadow flex items-center justify-center">
                      <VeggieVisual
                        emoji={item.emoji}
                        type={item.type}
                        name={item.name}
                        className="w-24 h-20 sm:w-28 sm:h-24"
                      />
                    </div>

                    {/* Animated Face Badge (Hover changes sad to happy!) */}
                    <div className="absolute -top-1 -right-2 text-3xl transition-transform duration-200 group-hover:scale-125">
                      {isHovered ? item.happyFace : item.sadFace}
                    </div>
                  </div>

                  <span className="text-xs font-bold text-[#E64A19] mt-3 opacity-90 group-hover:opacity-100 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    마우스를 올리면 방긋 웃어요!
                  </span>
                </div>

                {/* Card Info Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.tags.map(t => (
                        <span key={t} className="text-[10px] font-bold text-[#8D6E63] bg-[#E6DCC3]/40 px-2 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 
                      onClick={() => onSelectItem(item)}
                      className="text-xl font-display text-[#3E2723] hover:text-[#E64A19] transition-colors cursor-pointer break-keep"
                    >
                      {item.name}
                    </h3>
                    
                    {/* Subtitle / Reason */}
                    <p className="text-xs sm:text-sm text-[#6D4C41] mt-1 line-clamp-2 leading-relaxed break-keep">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Rescue Progress Bar */}
                  <div className="space-y-1.5 pt-2 border-t border-[#E6DCC3]/60">
                    <div className="flex flex-wrap justify-between items-center gap-1 text-xs">
                      <span className="font-bold text-[#6D4C41] whitespace-nowrap">구출 잔여</span>
                      <span className="font-bold text-[#E64A19] whitespace-nowrap">
                        {remaining}박스 남음 ({rescuePercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#E6DCC3]/50 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-orange-400 to-[#E64A19] h-full rounded-full transition-all duration-500"
                        style={{ width: `${rescuePercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Price Row */}
                  <div className="flex items-end justify-between gap-2 pt-1">
                    <div className="min-w-0">
                      <span className="text-xs text-[#8D6E63] line-through block whitespace-nowrap">
                        정상가 {item.originalPrice.toLocaleString()}원
                      </span>
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span className="text-2xl font-display text-[#E64A19] whitespace-nowrap">
                          {item.rescuePrice.toLocaleString()}원
                        </span>
                        <span className="text-xs text-[#6D4C41] whitespace-nowrap">/ {item.unit}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectItem(item)}
                      className="text-xs font-bold text-[#5D4037] hover:text-[#E64A19] flex items-center gap-1 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      사연 보기
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => onSelectItem(item)}
                      className="py-3 px-3.5 rounded-xl bg-[#F8F4E6] hover:bg-[#E6DCC3]/60 text-[#5D4037] font-bold text-xs flex items-center justify-center gap-1 border border-[#E6DCC3] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      자세히
                    </button>
                    <button
                      onClick={() => onAddToCart(item)}
                      className="flex-1 min-w-0 py-3 px-3 rounded-xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 btn-rescue whitespace-nowrap cursor-pointer"
                    >
                      <span className="shrink-0">🚂</span>
                      <span>구출대 열차에 태우기</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
