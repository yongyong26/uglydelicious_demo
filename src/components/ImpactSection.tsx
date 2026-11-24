import React, { useState } from 'react';
import { Award, TreePine, Leaf, Sparkles, Check, ChevronRight, Lock, User, KeyRound, Phone, MapPin, Settings, LogOut } from 'lucide-react';
import { UserImpact, Badge, UserProfile } from '../types';

interface ImpactSectionProps {
  userImpact: UserImpact;
  badges: Badge[];
  currentUser: UserProfile | null;
  onEquipTitle: (title: string) => void;
  onOpenAuth: () => void;
  onOpenEditProfile: () => void;
  onLogout?: () => void;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({
  userImpact,
  badges,
  currentUser,
  onEquipTitle,
  onOpenAuth,
  onOpenEditProfile,
  onLogout
}) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge>(badges[0]);

  // If not logged in: Strict Locked / Auth Required Screen
  if (!currentUser) {
    return (
      <section className="py-16 sm:py-20 max-w-xl mx-auto px-4 text-center animate-in fade-in duration-300">
        <div className="bg-[#FFFBF2] p-6 sm:p-12 rounded-3xl border-2 border-[#E6DCC3] shadow-lg flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center text-4xl mb-6 border border-amber-200">
            🔒
          </div>
          <span className="text-xs font-bold text-[#E64A19] block mb-2">
            구출대원 전용
          </span>
          <h2 className="text-2xl sm:text-3xl font-display text-[#3E2723] mb-3 break-keep">
            구출대원 로그인이 필요합니다
          </h2>
          <p className="text-xs sm:text-sm text-[#6D4C41] leading-relaxed max-w-md mb-8 break-keep">
            내 정보는 구출대원으로 로그인하신 후 이용하실 수 있습니다.<br />
            로그인하시면 내가 구출한 못난이 무게, 탄소 절감량, 그리고 소나무 숲이 실시간으로 기록됩니다.
          </p>
          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-base sm:text-lg btn-rescue flex items-center justify-center gap-2 shadow-md cursor-pointer whitespace-nowrap break-keep"
          >
            <KeyRound className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap break-keep">구출대원 로그인 / 회원가입하기</span>
          </button>
        </div>
      </section>
    );
  }

  // When logged in: Render User Impact Dashboard
  return (
    <section className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="text-3xl sm:text-4xl font-display text-[#3E2723]">
          내 정보
        </h2>
        <p className="text-xs sm:text-base text-[#5D4037] mt-2 max-w-xl mx-auto break-keep leading-relaxed">
          내가 구출한 못난이 농산물로 지구와 로컬 농가에 미친 기분 좋은 변화를 실시간으로 확인하세요.
        </p>
      </div>

      {/* User Profile Banner */}
      <div className="bg-gradient-to-r from-[#5D4037] to-[#3E2723] text-white p-5 sm:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
          <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-amber-100 flex items-center justify-center text-4xl shadow-md border border-amber-200 shrink-0">
            👩‍🌾
          </div>
          <div className="min-w-0">
            <span className="text-xs text-amber-200 font-bold block">
              공인 구출대원
            </span>
            <h3 className="text-2xl font-display text-white mt-0.5 break-keep">
              {currentUser.name} 대원님
            </h3>
            <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5 mt-2 px-3.5 py-1 rounded-2xl sm:rounded-full bg-white/20 text-xs font-sans font-bold text-amber-100">
              <span className="whitespace-nowrap">현재 착용 칭호:</span>
              <span className="text-white font-sans font-bold whitespace-nowrap">
                {userImpact.title === '칭호 미장착' ? '칭호 없음 (미장착)' : userImpact.title}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="bg-white/10 px-6 py-3.5 rounded-2xl text-center border border-white/10 w-full sm:w-auto">
            <span className="text-xs text-amber-100 block font-bold whitespace-nowrap">총 구출 작전 참여</span>
            <span className="font-display text-2xl sm:text-3xl text-white whitespace-nowrap">
              {userImpact.rescuedMissionsCount}회
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onOpenEditProfile}
              className="flex-1 sm:flex-initial py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#3E2723] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>내 정보 수정</span>
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 border border-white/20 transition-all cursor-pointer active:scale-95 whitespace-nowrap"
                title="로그아웃"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>로그아웃</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Member Contact & Shipping Address Quick Card */}
      <div className="bg-[#FFFBF2] p-4 sm:p-5 rounded-3xl border-2 border-[#E6DCC3] text-xs sm:text-sm mb-6 sm:mb-8 shadow-xs">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#5D4037]">
            <span className="font-bold text-[#3E2723] flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <span>🪙</span>
              보유 포인트:
            </span>
            <span className="font-bold text-[#E64A19] whitespace-nowrap">
              {(currentUser.points ?? userImpact.points ?? 0).toLocaleString()} P
            </span>
            <span className="text-[11px] text-[#6D4C41] break-keep">
              (결제 시 1% 적립 · 주문 시 사용 가능)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#5D4037]">
            <span className="font-bold text-[#3E2723] flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <Phone className="w-4 h-4 text-[#E64A19]" />
              전화번호:
            </span>
            <span className="font-medium text-[#5D4037] whitespace-nowrap">{currentUser.phone || '미등록'}</span>
          </div>
          <div className="flex items-start gap-2 text-[#5D4037]">
            <span className="font-bold text-[#3E2723] flex items-center gap-1.5 shrink-0 whitespace-nowrap mt-0.5">
              <MapPin className="w-4 h-4 text-[#E64A19]" />
              주소:
            </span>
            <span className="text-[#5D4037] break-keep leading-relaxed flex-1 min-w-0">
              {currentUser.address || '미등록'}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Impact Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#E6DCC3] text-center shadow-xs">
          <span className="text-2xl sm:text-3xl block mb-1">🥕</span>
          <span className="text-xs font-bold text-[#6D4C41] block break-keep">누적 구출 무게</span>
          <span className="text-xl sm:text-2xl font-display text-[#E64A19] inline-flex items-baseline justify-center gap-1 flex-wrap mt-0.5">
            <span>{userImpact.totalRescuedKg.toFixed(1)}</span>
            <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">kg</span>
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#E6DCC3] text-center shadow-xs">
          <span className="text-2xl sm:text-3xl block mb-1">🌱</span>
          <span className="text-xs font-bold text-[#6D4C41] block break-keep">탄소 절감량</span>
          <span className="text-xl sm:text-2xl font-display text-[#2E7D32] inline-flex items-baseline justify-center gap-1 flex-wrap mt-0.5">
            <span>{userImpact.totalCarbonSavedKg.toFixed(1)}</span>
            <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">kg</span>
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#E6DCC3] text-center shadow-xs">
          <span className="text-2xl sm:text-3xl block mb-1">🌲</span>
          <span className="text-xs font-bold text-[#6D4C41] block break-keep">소나무 식재 환산</span>
          <span className="text-xl sm:text-2xl font-display text-[#2E7D32] inline-flex items-baseline justify-center gap-1 flex-wrap mt-0.5">
            <span className="whitespace-nowrap">약 {userImpact.pineTreesPlanted.toFixed(1)}</span>
            <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">그루</span>
          </span>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#E6DCC3] text-center shadow-xs">
          <span className="text-2xl sm:text-3xl block mb-1">💰</span>
          <span className="text-xs font-bold text-[#6D4C41] block break-keep">절약한 식비</span>
          <span className="text-lg sm:text-2xl font-display text-[#5D4037] inline-flex items-baseline justify-center gap-1 flex-wrap mt-0.5">
            <span className="whitespace-nowrap">{userImpact.moneySavedKrw.toLocaleString()}</span>
            <span className="text-xs font-sans font-bold whitespace-nowrap">원</span>
          </span>
        </div>
      </div>

      {/* Pine Tree Forest Visualization */}
      <div className="bg-emerald-50/70 p-5 sm:p-8 rounded-3xl border-2 border-emerald-200 mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <h4 className="font-display text-lg text-[#2E7D32] flex items-center gap-2 break-keep">
            <TreePine className="w-5 h-5 shrink-0" />
            <span>내가 심은 작은 소나무 숲</span>
          </h4>
          <span className="text-xs font-bold text-[#2E7D32] bg-white px-3 py-1 rounded-full border border-emerald-300 whitespace-nowrap shrink-0">
            {userImpact.pineTreesPlanted.toFixed(1)}그루 자라는 중
          </span>
        </div>
        
        <p className="text-xs sm:text-sm text-[#5D4037] mb-4 break-keep leading-relaxed">
          음식물 쓰레기 매립 시 발생하는 메탄가스를 줄여, 30년생 소나무가 흡수하는 탄소량만큼 지구를 지켰습니다.
        </p>

        {userImpact.pineTreesPlanted > 0 ? (
          <div className="flex flex-wrap gap-3 text-3xl bg-white/80 p-5 rounded-2xl border border-emerald-200">
            {Array.from({ length: Math.max(1, Math.floor(userImpact.pineTreesPlanted)) }).map((_, i) => (
              <span key={i} className="animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                🌲
              </span>
            ))}
            <span className="text-lg sm:text-xl opacity-70 flex items-center gap-1 whitespace-nowrap">🌱 (자라는 중)</span>
          </div>
        ) : (
          <div className="text-center py-6 px-4 bg-white/80 rounded-2xl border border-emerald-200">
            <span className="text-3xl block mb-2">🌱</span>
            <span className="text-sm font-bold text-[#2E7D32] block break-keep">아직 심겨진 소나무가 없습니다.</span>
            <span className="text-xs text-[#6D4C41] mt-1 block break-keep leading-relaxed">
              첫 번째 못난이 농산물을 식탁으로 구출하면 소나무 숲이 쑥쑥 자라납니다!
            </span>
          </div>
        )}
      </div>

      {/* Badges Collection Grid */}
      <div className="bg-[#FFFBF2] p-5 sm:p-8 rounded-3xl border-2 border-[#E6DCC3] shadow-xs mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h4 className="font-display text-lg sm:text-xl text-[#3E2723] flex items-center gap-2 break-keep">
            <span>🎖️</span>
            <span>디지털 배지 & 칭호 컬렉션</span>
          </h4>
          <span className="text-xs font-bold text-[#6D4C41] bg-white px-3 py-1 rounded-full border border-[#E6DCC3] whitespace-nowrap shrink-0">
            획득: {badges.filter(b => b.unlocked).length} / {badges.length}개
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
          {badges.map((badge) => {
            const isSelected = selectedBadge.id === badge.id;

            return (
              <div
                key={badge.id}
                onClick={() => setSelectedBadge(badge)}
                className={`p-3.5 sm:p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#E64A19] bg-white shadow-md ring-2 ring-[#E64A19]/20'
                    : badge.unlocked
                    ? 'border-[#E6DCC3] bg-white hover:border-[#E64A19]/50'
                    : 'border-[#E6DCC3]/60 bg-gray-100/70 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-2xl sm:text-3xl shrink-0">{badge.icon}</span>
                  {badge.unlocked ? (
                    <span className="text-[10px] font-bold text-[#2E7D32] bg-green-100 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                      해금 완료
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-gray-600 bg-gray-200 px-2 py-0.5 rounded-full flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Lock className="w-2.5 h-2.5 shrink-0" /> 잠김
                    </span>
                  )}
                </div>

                <h5 className="font-sans font-bold text-xs sm:text-sm text-[#3E2723] break-keep leading-snug">
                  {badge.title}
                </h5>

                {badge.unlocked ? (
                  <span className="text-[11px] text-[#6D4C41] block mt-0.5 whitespace-nowrap">
                    {badge.unlockedDate || '달성 완료'}
                  </span>
                ) : (
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#E64A19] h-full" style={{ width: `${badge.progress}%` }} />
                    </div>
                    <span className="text-[10px] text-[#6D4C41] block text-right mt-0.5 font-bold">
                      {badge.progress}%
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Badge Inspector */}
        <div className="bg-[#F8F4E6] p-4 sm:p-5 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <span className="text-3xl sm:text-4xl p-2 sm:p-2.5 rounded-xl bg-white shadow-xs border border-[#E6DCC3] shrink-0">
              {selectedBadge.icon}
            </span>
            <div className="min-w-0">
              <h5 className="font-sans font-bold text-sm sm:text-base text-[#3E2723] break-keep">
                {selectedBadge.title}
              </h5>
              <p className="text-xs text-[#5D4037] mt-1 break-keep leading-relaxed">
                {selectedBadge.description} <span className="text-[#6D4C41] font-medium">(조건: {selectedBadge.requirement})</span>
              </p>
            </div>
          </div>

          {selectedBadge.unlocked ? (
            <button
              onClick={() => onEquipTitle(userImpact.title === selectedBadge.title ? '칭호 미장착' : selectedBadge.title)}
              className={`py-2.5 px-5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                userImpact.title === selectedBadge.title
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-[#E64A19] text-white hover:bg-[#FF7043] btn-rescue'
              }`}
            >
              {userImpact.title === selectedBadge.title ? '착용 중 (해제하기) ✕' : '이 칭호 착용하기'}
            </button>
          ) : (
            <div className="px-3.5 py-2 rounded-xl bg-gray-200 text-gray-600 text-xs font-bold shrink-0 flex items-center justify-center gap-1.5 whitespace-nowrap">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>잠금 상태 (작전 완료 시 해금)</span>
            </div>
          )}
        </div>
      </div>

    </section>
  );
};
