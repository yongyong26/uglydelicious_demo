import React from 'react';
import { Box, Droplets, RefreshCw, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const EcoPackagingSection: React.FC = () => {
  return (
    <section id="eco-packaging" className="py-20 bg-[#F8F4E6] border-y border-[#E6DCC3]/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-[#3E2723]">
            100% 종이로만 숨쉬는 착한 배송
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037] mt-3">
            화려한 비닐이나 스티로폼 대신, 자연으로 쉽게 돌아가는 <b>무표백 크라프트 포장재</b>를 사용합니다.<br className="hidden sm:inline" />
            화면에서 느끼신 크라프트 감성을 현관문 앞에서 그대로 만나보세요.
          </p>
        </div>

        {/* 4 Packaging Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-14">
          
          <div className="bg-[#FFFBF2] p-6 rounded-3xl border-2 border-[#E6DCC3] flex flex-col items-center text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-[#E6DCC3]/60 flex items-center justify-center text-3xl mb-4">
              📦
            </div>
            <h3 className="font-display text-lg text-[#3E2723] mb-2">
              무표백 크라프트 박스
            </h3>
            <p className="text-xs text-[#8D6E63] leading-relaxed">
              화학 표백제를 일절 쓰지 않은 100% 재생 펄프 상자로, 통기성이 우수해 채소가 쉽게 무르지 않습니다.
            </p>
          </div>

          <div className="bg-[#FFFBF2] p-6 rounded-3xl border-2 border-[#E6DCC3] flex flex-col items-center text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-3xl mb-4">
              🏷️
            </div>
            <h3 className="font-display text-lg text-[#3E2723] mb-2">
              물로 떼는 종이 테이프
            </h3>
            <p className="text-xs text-[#8D6E63] leading-relaxed">
              비닐 테이프를 일절 쓰지 않고 전분 접착 성분의 100% 종이 테이프를 적용하여 테이프 제거 없이 박스째 바로 분리수거됩니다.
            </p>
          </div>

          <div className="bg-[#FFFBF2] p-6 rounded-3xl border-2 border-[#E6DCC3] flex flex-col items-center text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl mb-4">
              🗞️
            </div>
            <h3 className="font-display text-lg text-[#3E2723] mb-2">
              벌집 종이 완충재
            </h3>
            <p className="text-xs text-[#8D6E63] leading-relaxed">
              플라스틱 뽁뽁이 대신 공기층을 형성하는 지그재그 벌집 종이 완충재로 상처 나기 쉬운 연약한 채소를 꼼꼼히 감쌉니다.
            </p>
          </div>

          <div className="bg-[#FFFBF2] p-6 rounded-3xl border-2 border-[#E6DCC3] flex flex-col items-center text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl mb-4">
              🧊
            </div>
            <h3 className="font-display text-lg text-[#3E2723] mb-2">
              100% 순수 물 아이스팩
            </h3>
            <p className="text-xs text-[#8D6E63] leading-relaxed">
              미세플라스틱 젤 대신 순수한 수돗물과 종이 파우치로 제작되어 물은 버리고 포장지는 종이로 손쉽게 배출됩니다.
            </p>
          </div>

        </div>

        {/* Farmer & Local Trust Banner */}
        <div className="bg-[#5D4037] text-white rounded-3xl p-8 sm:p-10 shadow-lg relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="space-y-3 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-amber-200">
              <HeartHandshake className="w-4 h-4" />
              <span>로컬 농가 상생 선순환 약속</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display text-white">
              "맛있게 먹어주는 사람이 있어 농사짓는 보람을 느낍니다"
            </h3>
            <p className="text-xs sm:text-sm text-[#E6DCC3] max-w-xl leading-relaxed">
              우리가 버려질 뻔한 농산물을 구출할 때마다, 농가에는 정상 수매가의 75% 이상의 정당한 추가 수익이 돌아가며 폐기 처리 비용과 탄소 배출이 함께 사라집니다.
            </p>
          </div>

          <div className="bg-[#3E2723] p-5 rounded-2xl border border-white/10 flex items-center gap-4 z-10 shrink-0">
            <div className="text-4xl">👨‍🌾👩‍🌾</div>
            <div className="text-left text-xs">
              <span className="text-amber-200 font-bold block">전국 48개 로컬 파트너 농가</span>
              <span className="text-white font-display text-base">직접 발로 뛰는 품질 검증단</span>
              <span className="text-[#E6DCC3] block mt-0.5">경북 안동 · 제주 구좌 · 강원 평창 · 충남 천안</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
