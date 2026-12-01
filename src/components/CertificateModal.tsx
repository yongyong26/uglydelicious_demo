import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Award, Share2, Download, TreePine, Leaf, Sparkles, CheckCircle2, Check } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToDashboard: () => void;
  rescueData: {
    name: string;
    weight: number;
    amount: number;
    usedPoints?: number;
    earnedPoints?: number;
  } | null;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  onGoToDashboard,
  rescueData
}) => {
  const [certNumber, setCertNumber] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (isOpen) {
      setCertNumber(`UD-2026-${Math.floor(100000 + Math.random() * 900000)}`);
      setCopyStatus('idle');
      // Confetti explosion
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E64A19', '#4CAF50', '#FFD54F', '#8D6E63']
        });
      } catch (err) {
        console.error('Confetti error:', err);
      }
    }
  }, [isOpen]);

  if (!isOpen || !rescueData) return null;

  const carbonSaved = (rescueData.weight * 0.22).toFixed(1);
  const pineTrees = (Number(carbonSaved) * 1.1).toFixed(1);
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setCopyStatus('copied');
      } else {
        setCopyStatus('failed');
      }
    } catch {
      setCopyStatus('failed');
    }
    setTimeout(() => setCopyStatus('idle'), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#FFFBF2] w-full max-w-lg rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#5D4037] shadow-sm transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-center">
          
          <div className="inline-block mx-auto">
            <span className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-4xl shadow-xs border border-amber-200 animate-bounce">
              🎊
            </span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-display text-[#3E2723]">
              농산물 구출 작전 완료!
            </h3>
            <p className="text-xs sm:text-sm text-[#8D6E63] mt-1">
              버려질 뻔했던 소중한 식재료가 당신 덕분에 빛나는 식탁으로 향합니다.
            </p>
          </div>

          {/* Official Rescue Certificate Paper Frame */}
          <div className="bg-[#F8F4E6] p-6 rounded-3xl border-4 border-double border-[#D8CCA8] shadow-inner space-y-4 text-left relative paper-tape">
            
            {/* Header Stamp */}
            <div className="flex justify-between items-start border-b border-[#E6DCC3] pb-3">
              <div>
                <span className="text-[11px] font-bold text-[#6D4C41] block">
                  공식 구출 인증
                </span>
                <h4 className="font-display text-xl text-[#3E2723]">
                  못난이 농산물 구출 인증서
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold text-[#8D6E63] bg-white px-2 py-0.5 rounded border border-[#E6DCC3]">
                #{certNumber}
              </span>
            </div>

            {/* Recipient Notice */}
            <div className="py-2 text-xs sm:text-sm text-[#5D4037] leading-relaxed">
              위 <b className="text-[#E64A19] text-base">{rescueData.name}</b> 님은 외형의 차이보다 본질의 맛과 생명의 가치를 존중하며, 총 <b>{rescueData.weight.toFixed(1)}kg</b>의 못난이 농산물을 무사히 구출하여 지구와 로컬 농가에 따뜻한 온기를 전하였기에 이 증서를 수여합니다.
            </div>

            {/* Impact Highlights */}
            <div className="grid grid-cols-2 gap-3 py-2 text-center">
              <div className="bg-white/80 p-3 rounded-xl border border-[#E6DCC3]">
                <span className="text-[11px] text-[#8D6E63] block">절감 탄소 배출량</span>
                <span className="font-display text-lg text-[#388E3C]">
                  {carbonSaved} kg CO₂
                </span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-[#E6DCC3]">
                <span className="text-[11px] text-[#8D6E63] block">소나무 식재 기여</span>
                <span className="font-display text-lg text-[#388E3C]">
                  약 {pineTrees} 그루 🌲
                </span>
              </div>
            </div>

            {/* Points Summary */}
            <div className="bg-amber-50/90 p-3 rounded-xl border border-amber-200 flex items-center justify-between text-xs">
              <span className="font-bold text-[#5D4037]">
                🪙 구출 포인트 적립 (1%)
                {rescueData.usedPoints && rescueData.usedPoints > 0
                  ? ` · ${rescueData.usedPoints.toLocaleString()}P 사용`
                  : ''}
              </span>
              <span className="font-bold text-[#E64A19]">
                + {(rescueData.earnedPoints ?? Math.round(rescueData.amount * 0.01)).toLocaleString()} P 적립
              </span>
            </div>

            {/* Certificate Footer Signature & Seal */}
            <div className="flex justify-between items-end pt-3 border-t border-[#E6DCC3] text-xs text-[#8D6E63]">
              <div>
                <span className="block font-mono text-[11px]">{today}</span>
                <span className="font-bold text-[#3E2723]">어글리 딜리셔스 로컬 마켓 본부</span>
              </div>
              
              {/* Red Korean Stamp Seal */}
              <div className="w-14 h-14 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center font-display text-[10px] leading-tight text-center rotate-[-8deg] shadow-xs select-none">
                농산물<br />구출대인
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <button
              onClick={onGoToDashboard}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#388E3C] hover:bg-[#2e7d32] text-white font-display text-base btn-leaf flex items-center justify-center gap-2 shadow-md"
            >
              <span>🏆</span>
              내 정보에서 배지 확인하기
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className={`w-full py-3 px-6 rounded-2xl font-bold text-xs sm:text-sm border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                copyStatus === 'copied'
                  ? 'bg-emerald-50 text-[#388E3C] border-emerald-300'
                  : 'bg-white hover:bg-[#F8F4E6] text-[#5D4037] border-[#E6DCC3]'
              }`}
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-[#388E3C]" />
                  <span>구출 인증서 링크가 복사되었습니다!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-[#E64A19]" />
                  <span>구출 인증서 링크 복사 & 자랑하기</span>
                </>
              )}
            </button>
            {copyStatus === 'failed' && (
              <p className="text-[11px] text-red-600 font-bold">
                클립보드 복사를 지원하지 않는 환경입니다. 주소창 링크를 직접 복사해 주세요.
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
