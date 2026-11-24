import React from 'react';
import { Leaf, Award, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface LiveImpactBannerProps {
  currentKg?: number;
  targetKg?: number;
}

export const LiveImpactBanner: React.FC<LiveImpactBannerProps> = ({
  currentKg = 1540,
  targetKg = 2000
}) => {
  const percentage = Math.min(Math.round((currentKg / targetKg) * 100), 100);
  const carbonKg = Math.round(currentKg * 0.22); // 1kg veggie waste prevented = approx 0.22kg CO2eq
  const pineTrees = Math.round(carbonKg * 1.1); // approx pine trees planted
  const farmerIncome = (currentKg * 6000).toLocaleString(); // additional income generated for farmers

  const remainingKg = Math.max(0, targetKg - currentKg);

  return (
    <section id="live-impact" className="py-10 sm:py-12 bg-white/40 border-y border-[#E6DCC3]/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Bento Card */}
        <div className="bg-[#FFFBF2] rounded-3xl p-4 sm:p-10 border-2 border-[#E6DCC3] shadow-md relative overflow-hidden">
          
          {/* Subtle Background Watermark */}
          <div className="absolute -right-8 -bottom-10 text-9xl select-none opacity-5 pointer-events-none">
            🌍
          </div>

          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#388E3C]/10 text-[#2E7D32] font-bold text-xs mb-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#388E3C] animate-pulse shrink-0"></span>
                실시간 전국 구출 현황바
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-[#3E2723] break-keep leading-snug">
                우리가 함께 구출한
                <br />
                이번 주 못난이 🚜
              </h2>
              <p className="text-xs sm:text-base text-[#6D4C41] mt-1.5 break-keep leading-relaxed">
                목표치 <b>{targetKg.toLocaleString()}kg</b> 달성 시 전 구출대원에게 <b>농가응원 2,000원 쿠폰</b>을 쏩니다!
              </p>
            </div>

            {/* Big Numbers */}
            <div className="w-full md:w-auto flex flex-wrap items-center justify-between md:justify-start gap-x-2.5 gap-y-1.5 bg-[#F8F4E6] px-4 py-3 rounded-2xl border border-[#E6DCC3]">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-[#6D4C41] whitespace-nowrap">누적 구출량</span>
                <span className="text-2xl sm:text-4xl font-display text-[#2E7D32] whitespace-nowrap">
                  {currentKg.toLocaleString()}
                </span>
                <span className="text-xs sm:text-base font-bold text-[#5D4037] whitespace-nowrap">
                  / {targetKg.toLocaleString()} kg
                </span>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#E64A19] text-white whitespace-nowrap shrink-0">
                {percentage}% 달성
              </span>
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="space-y-2 mb-6 sm:mb-8">
            <div className="w-full bg-[#E6DCC3]/50 rounded-full h-7 sm:h-8 relative p-1 shadow-inner overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#4CAF50] to-[#388E3C] h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2 relative shadow-sm"
                style={{ width: `${percentage}%` }}
              >
                {/* Moving Tractor / Train */}
                <span className="text-base sm:text-lg animate-wiggle absolute -right-1 filter drop-shadow">
                  🚜
                </span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-bold text-[#6D4C41] px-1">
              <span className="whitespace-nowrap">0 kg (시작)</span>
              <span className="text-[#2E7D32] font-sans font-bold text-xs sm:text-sm whitespace-nowrap">
                현재 {percentage}% 돌파!
              </span>
              <span className="whitespace-nowrap">목표 {targetKg.toLocaleString()} kg</span>
            </div>
          </div>

          {/* 4 Impact Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            
            <div className="bg-[#F8F4E6]/80 p-3.5 sm:p-4 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 min-w-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-green-100 flex items-center justify-center text-lg sm:text-xl shrink-0">
                🌱
              </div>
              <div className="min-w-0 w-full">
                <span className="text-[11px] font-bold text-[#6D4C41] block break-keep">절감 탄소 배출량</span>
                <span className="text-lg sm:text-2xl font-display text-[#2E7D32] inline-flex items-baseline gap-1 flex-wrap">
                  <span>{carbonKg}</span>
                  <span className="text-[11px] sm:text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">kg CO₂</span>
                </span>
              </div>
            </div>

            <div className="bg-[#F8F4E6]/80 p-3.5 sm:p-4 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 min-w-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-lg sm:text-xl shrink-0">
                🌲
              </div>
              <div className="min-w-0 w-full">
                <span className="text-[11px] font-bold text-[#6D4C41] block break-keep">소나무 식재 효과</span>
                <span className="text-lg sm:text-2xl font-display text-[#2E7D32] inline-flex items-baseline gap-1 flex-wrap">
                  <span className="whitespace-nowrap">약 {pineTrees}</span>
                  <span className="text-[11px] sm:text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">그루</span>
                </span>
              </div>
            </div>

            <div className="bg-[#F8F4E6]/80 p-3.5 sm:p-4 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 min-w-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-orange-100 flex items-center justify-center text-lg sm:text-xl shrink-0">
                👩‍🌾
              </div>
              <div className="min-w-0 w-full">
                <span className="text-[11px] font-bold text-[#6D4C41] block break-keep">농가 추가 창출 수익</span>
                <span className="text-base sm:text-2xl font-display text-[#E64A19] inline-flex items-baseline gap-1 flex-wrap">
                  <span className="whitespace-nowrap">{farmerIncome}</span>
                  <span className="text-[11px] sm:text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">원</span>
                </span>
              </div>
            </div>

            <div className="bg-[#F8F4E6]/80 p-3.5 sm:p-4 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 min-w-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-amber-100 flex items-center justify-center text-lg sm:text-xl shrink-0">
                🎁
              </div>
              <div className="min-w-0 w-full">
                <span className="text-[11px] font-bold text-[#6D4C41] block break-keep">목표 달성 리워드</span>
                <div className="text-sm sm:text-base font-sans font-bold text-[#3E2723] flex flex-wrap items-center gap-1 mt-0.5">
                  <span className="whitespace-nowrap">농가응원 쿠폰</span>
                  <span className="text-[11px] sm:text-xs font-bold text-[#E64A19] whitespace-nowrap">
                    D-{remainingKg}kg
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
