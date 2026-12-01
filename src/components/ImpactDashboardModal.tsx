import React, { useState, useEffect } from 'react';
import { X, Award, TreePine, Leaf, Sparkles, Check, ChevronRight, Lock, Phone, MapPin, Settings } from 'lucide-react';
import { UserImpact, Badge, UserProfile } from '../types';

interface ImpactDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  userImpact: UserImpact;
  badges: Badge[];
  currentUser: UserProfile | null;
  onEquipTitle: (title: string) => void;
  onOpenAuth: () => void;
  onOpenEditProfile: () => void;
}

export const ImpactDashboardModal: React.FC<ImpactDashboardModalProps> = ({
  isOpen,
  onClose,
  userImpact,
  badges,
  currentUser,
  onEquipTitle,
  onOpenAuth,
  onOpenEditProfile
}) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(badges[0] ?? null);

  useEffect(() => {
    if (!selectedBadge && badges.length > 0) {
      setSelectedBadge(badges[0]);
      return;
    }
    if (selectedBadge) {
      const latest = badges.find(b => b.id === selectedBadge.id);
      if (latest && latest !== selectedBadge) {
        setSelectedBadge(latest);
      }
    }
  }, [badges, selectedBadge]);

  if (!isOpen) return null;

  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div 
          className="bg-[#FFFBF2] w-full max-w-md rounded-3xl border-2 border-[#E6DCC3] shadow-2xl p-8 text-center flex flex-col items-center relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037]"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl mb-4 border border-amber-200">
            🔒
          </div>
          <h3 className="font-display text-xl text-[#3E2723] mb-2 break-keep">
            구출대원 로그인이 필요합니다
          </h3>
          <p className="text-xs text-[#6D4C41] leading-relaxed mb-6 break-keep">
            내 정보는 로그인 후 이용하실 수 있습니다.
            <br className="hidden sm:inline" />{' '}
            로그인하시면 나만의 소나무 숲과 구출 배지가 실시간으로 기록됩니다.
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenAuth();
            }}
            className="w-full py-3.5 rounded-xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-sm sm:text-base btn-rescue flex items-center justify-center gap-2 whitespace-nowrap break-keep cursor-pointer"
          >
            로그인 / 회원가입하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#FFFBF2] w-full max-w-2xl rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-[#F8F4E6] px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <h3 className="font-display text-lg sm:text-xl text-[#3E2723]">
                내 정보
              </h3>
              <p className="text-[11px] text-[#8D6E63]">
                내가 환경과 로컬 농가에 미친 기분 좋은 변화
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* User Profile Banner */}
          <div className="bg-gradient-to-r from-[#5D4037] to-[#3E2723] text-white p-5 rounded-3xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 text-center sm:text-left min-w-0">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-3xl shadow-xs border border-amber-200 shrink-0">
                👩‍🌾
              </div>
              <div className="min-w-0">
                <span className="text-xs text-amber-200 font-bold block whitespace-nowrap">
                  Ugly Delicious 정회원
                </span>
                <h4 className="text-xl font-display text-white break-keep">
                  {userImpact.name} 대원님
                </h4>
                <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5 mt-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-sans font-bold text-amber-100">
                  <span className="whitespace-nowrap">현재 착용 칭호:</span>
                  <span className="text-white font-sans font-bold whitespace-nowrap">
                    {userImpact.title === '칭호 미장착' ? '칭호 없음 (미장착)' : userImpact.title}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-center border border-white/10 whitespace-nowrap">
                <span className="text-[11px] text-amber-100 block whitespace-nowrap">총 구출 작전 참여</span>
                <span className="font-display text-2xl text-white whitespace-nowrap">
                  {userImpact.rescuedMissionsCount}회
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenEditProfile}
                className="py-2.5 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#3E2723] font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95 whitespace-nowrap"
              >
                <Settings className="w-3.5 h-3.5 shrink-0" />
                <span>내 정보 수정</span>
              </button>
            </div>
          </div>

          {/* Member Contact & Shipping Address Quick Card */}
          <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-xs shadow-xs">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#5D4037]">
                <span className="font-bold text-[#3E2723] flex items-center gap-1 shrink-0 whitespace-nowrap">
                  <span>🪙</span>
                  보유 포인트:
                </span>
                <span className="font-bold text-[#E64A19] whitespace-nowrap">
                  {(currentUser.points ?? userImpact.points ?? 0).toLocaleString()} P
                </span>
                <span className="text-[11px] text-[#6D4C41] break-keep">(결제 시 1% 적립 · 주문 시 사용 가능)</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#5D4037]">
                <span className="font-bold text-[#3E2723] flex items-center gap-1 shrink-0 whitespace-nowrap">
                  <Phone className="w-3.5 h-3.5 text-[#E64A19]" />
                  전화번호:
                </span>
                <span className="font-medium text-[#5D4037] whitespace-nowrap">{currentUser.phone || '미등록'}</span>
              </div>
              <div className="flex items-start gap-2 text-[#5D4037]">
                <span className="font-bold text-[#3E2723] flex items-center gap-1 shrink-0 whitespace-nowrap mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E64A19]" />
                  주소:
                </span>
                <span className="flex-1 min-w-0 break-keep leading-relaxed text-[#5D4037]">{currentUser.address || '미등록'}</span>
              </div>
            </div>
          </div>

          {/* 4 Impact Gauges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-center">
              <span className="text-2xl block mb-1">🥕</span>
              <span className="text-[11px] font-bold text-[#6D4C41] block whitespace-nowrap">누적 구출 무게</span>
              <span className="text-xl font-display text-[#E64A19] inline-flex items-baseline justify-center gap-1 flex-wrap">
                <span>{userImpact.totalRescuedKg.toFixed(1)}</span>
                <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">kg</span>
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-center">
              <span className="text-2xl block mb-1">🌱</span>
              <span className="text-[11px] font-bold text-[#6D4C41] block whitespace-nowrap">탄소 절감량</span>
              <span className="text-xl font-display text-[#388E3C] inline-flex items-baseline justify-center gap-1 flex-wrap">
                <span>{userImpact.totalCarbonSavedKg.toFixed(1)}</span>
                <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">kg</span>
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-center">
              <span className="text-2xl block mb-1">🌲</span>
              <span className="text-[11px] font-bold text-[#6D4C41] block whitespace-nowrap">소나무 식재 환산</span>
              <span className="text-xl font-display text-[#388E3C] inline-flex items-baseline justify-center gap-1 flex-wrap">
                <span className="whitespace-nowrap">약 {userImpact.pineTreesPlanted.toFixed(1)}</span>
                <span className="text-xs font-sans font-bold text-[#5D4037] whitespace-nowrap">그루</span>
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-center">
              <span className="text-2xl block mb-1">💰</span>
              <span className="text-[11px] font-bold text-[#6D4C41] block whitespace-nowrap">절약한 식비</span>
              <span className="text-lg sm:text-xl font-display text-[#5D4037] inline-flex items-baseline justify-center gap-1 flex-wrap">
                <span>{userImpact.moneySavedKrw.toLocaleString()}</span>
                <span className="text-xs font-sans font-bold whitespace-nowrap">원</span>
              </span>
            </div>

          </div>

          {/* Visual Forest Plantation Visualization */}
          <div className="bg-emerald-50/70 p-5 rounded-3xl border border-emerald-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h5 className="font-display text-base text-[#388E3C] flex items-center gap-1.5 break-keep">
                <TreePine className="w-4 h-4 shrink-0" />
                내가 심은 작은 소나무 숲
              </h5>
              <span className="text-xs font-bold text-[#388E3C] whitespace-nowrap">
                {userImpact.pineTreesPlanted.toFixed(1)}그루 자라는 중
              </span>
            </div>
            
            <p className="text-xs text-[#5D4037] mb-3 break-keep leading-relaxed">
              음식물 쓰레기 매립 시 발생하는 메탄가스를 줄여, 30년생 소나무가 흡수하는 탄소량만큼 지구를 지켰습니다.
            </p>

            {userImpact.pineTreesPlanted > 0 ? (
              <div className="flex flex-wrap items-center gap-2 text-2xl bg-white/70 p-3 rounded-2xl border border-emerald-200">
                {Array.from({ length: Math.max(1, Math.floor(userImpact.pineTreesPlanted)) }).map((_, i) => (
                  <span key={i} className="animate-float" style={{ animationDelay: `${i * 0.3}s` }}>
                    🌲
                  </span>
                ))}
                <span className="text-sm sm:text-base font-bold text-[#2E7D32] opacity-80 whitespace-nowrap">🌱 (자라는 중)</span>
              </div>
            ) : (
              <div className="text-center py-4 px-3 bg-white/70 rounded-2xl border border-emerald-200">
                <span className="text-2xl block mb-1">🌱</span>
                <span className="text-xs font-bold text-[#388E3C] block break-keep">아직 심겨진 소나무가 없습니다.</span>
                <span className="text-[11px] text-[#6D4C41] break-keep">첫 번째 못난이 농산물을 구출하면 소나무 숲이 쑥쑥 자라납니다!</span>
              </div>
            )}
          </div>

          {/* Digital Badge System */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="font-display text-lg text-[#3E2723] flex items-center gap-1.5 break-keep">
                <span>🎖️</span> 디지털 배지 & 칭호 컬렉션
              </h4>
              <span className="text-xs font-bold text-[#6D4C41] whitespace-nowrap">
                획득: {badges.filter(b => b.unlocked).length} / {badges.length}개
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {badges.map((badge) => {
                const isSelected = selectedBadge?.id === badge.id;

                return (
                  <div
                    key={badge.id}
                    onClick={() => setSelectedBadge(badge)}
                    className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#E64A19] bg-white shadow-sm ring-2 ring-[#E64A19]/20'
                        : badge.unlocked
                        ? 'border-[#E6DCC3] bg-white hover:border-[#E64A19]/50'
                        : 'border-[#E6DCC3]/50 bg-gray-100/60 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl">{badge.icon}</span>
                      {badge.unlocked ? (
                        <span className="text-[10px] font-bold text-[#388E3C] bg-green-100 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0">
                          획득
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded flex items-center gap-0.5 whitespace-nowrap shrink-0">
                          <Lock className="w-2.5 h-2.5" /> 잠김
                        </span>
                      )}
                    </div>

                    <h5 className="font-sans font-bold text-xs sm:text-sm text-[#3E2723] break-keep leading-snug">
                      {badge.title}
                    </h5>

                    {badge.unlocked ? (
                      <span className="text-[10px] text-[#6D4C41] block mt-0.5 whitespace-nowrap">
                        {badge.unlockedDate || '달성 완료'}
                      </span>
                    ) : (
                      <div className="mt-1">
                        <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-[#E64A19] h-full" 
                            style={{ width: `${badge.progress}%` }} 
                          />
                        </div>
                        <span className="text-[9px] text-[#6D4C41] block text-right mt-0.5">
                          {badge.progress}%
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Badge Detail Inspector */}
          {selectedBadge && (
            <div className="bg-[#F8F4E6] p-4 rounded-2xl border border-[#E6DCC3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <span className="text-3xl p-2 rounded-xl bg-white shadow-xs shrink-0">
                  {selectedBadge.icon}
                </span>
                <div className="min-w-0">
                  <h5 className="font-display text-base text-[#3E2723] break-keep">
                    {selectedBadge.title}
                  </h5>
                  <p className="text-xs text-[#5D4037] break-keep leading-relaxed">
                    {selectedBadge.description} (조건: {selectedBadge.requirement})
                  </p>
                </div>
              </div>

              {selectedBadge.unlocked ? (
                <button
                  onClick={() => onEquipTitle(userImpact.title === selectedBadge.title ? '칭호 미장착' : selectedBadge.title)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap self-start sm:self-center ${
                    userImpact.title === selectedBadge.title
                      ? 'bg-[#388E3C] text-white'
                      : 'bg-[#E64A19] text-white hover:bg-[#FF7043]'
                  }`}
                >
                  {userImpact.title === selectedBadge.title ? '착용 중 (해제하기) ✕' : '이 칭호 착용하기'}
                </button>
              ) : (
                <div className="px-3 py-1.5 rounded-xl bg-gray-200 text-gray-600 text-xs font-bold shrink-0 flex items-center gap-1 whitespace-nowrap self-start sm:self-center">
                  <Lock className="w-3.5 h-3.5" />
                  잠금 상태 (작전 완료 필요)
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
