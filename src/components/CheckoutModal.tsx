import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Coins } from 'lucide-react';
import { CartItem, UserProfile } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentUser?: UserProfile | null;
  availablePoints: number;
  onCompleteRescue: (details: {
    name: string;
    phone: string;
    address: string;
    weight: number;
    amount: number;
    originalAmount: number;
    usedPoints: number;
    earnedPoints: number;
  }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentUser,
  availablePoints,
  onCompleteRescue
}) => {
  const [name, setName] = useState(currentUser?.realName || currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [payMethod, setPayMethod] = useState<'card' | 'kakao' | 'toss' | 'naver'>('card');
  const [usedPoints, setUsedPoints] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName(currentUser?.realName || currentUser?.name || '');
      setPhone(currentUser?.phone || '');
      setAddress(currentUser?.address || '');
      setDeliveryNote('');
      setUsedPoints(0);
    }
  }, [isOpen, currentUser]);

  if (!isOpen || !currentUser) return null;

  const totalRescuePrice = cartItems.reduce(
    (sum, item) => sum + item.item.rescuePrice * item.quantity,
    0
  );
  const totalWeight = cartItems.reduce(
    (sum, item) => sum + item.item.weightPerUnit * item.quantity,
    0
  );

  const maxUsablePoints = Math.min(Math.max(0, availablePoints), totalRescuePrice);
  const validUsedPoints = Math.min(Math.max(0, Math.floor(usedPoints || 0)), maxUsablePoints);
  const finalPayAmount = Math.max(0, totalRescuePrice - validUsedPoints);
  const earnedPoints = Math.round(finalPayAmount * 0.01);

  const handlePointsChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '');
    if (!digitsOnly) {
      setUsedPoints(0);
      return;
    }
    const parsed = parseInt(digitsOnly, 10);
    setUsedPoints(Math.min(parsed, maxUsablePoints));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      onCompleteRescue({
        name: name.trim() || currentUser?.realName || currentUser?.name || '구출대원',
        phone: phone.trim(),
        address: address.trim(),
        weight: totalWeight,
        amount: finalPayAmount,
        originalAmount: totalRescuePrice,
        usedPoints: validUsedPoints,
        earnedPoints
      });
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#FFFBF2] w-full max-w-lg rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-[#F8F4E6] px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-wiggle">🚂</span>
            <div>
              <h3 className="font-display text-lg text-[#3E2723]">
                농산물 구출 작전 완료 (주문/결제)
              </h3>
              <p className="text-[11px] text-[#8D6E63]">
                구출된 농산물은 100% 무표백 크라프트 박스에 안전 포장됩니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          
          {/* Order Summary Pill */}
          <div className="bg-white p-4 rounded-2xl border border-[#E6DCC3] text-xs space-y-2">
            <div className="flex justify-between font-bold text-[#3E2723]">
              <span>구출 품목 총 {cartItems.length}종</span>
              <span className="font-bold text-[#3E2723]">
                {totalRescuePrice.toLocaleString()}원
              </span>
            </div>
            <div className="text-[#8D6E63] flex justify-between">
              <span>총 구출 예상 무게</span>
              <span className="font-bold text-[#388E3C]">{totalWeight.toFixed(1)} kg</span>
            </div>
          </div>

          {/* Recipient Info */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#5D4037] block">
              주문자 정보
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="성함"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01012345678"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#5D4037] block">
              배송지 주소
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="배송 받으실 주소를 입력하세요"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
            />
            <input
              type="text"
              value={deliveryNote}
              onChange={(e) => setDeliveryNote(e.target.value)}
              placeholder="상세 요청사항"
              className="w-full px-3.5 py-2 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] placeholder:text-[#8D6E63] focus:outline-none focus:border-[#E64A19]"
            />
          </div>

          {/* Points Usage Card */}
          <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3E2723] flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-[#E64A19]" />
                구출 포인트 사용
              </span>
              <span className="text-xs font-bold text-[#E64A19] bg-white px-2.5 py-0.5 rounded-full border border-amber-200">
                보유: {availablePoints.toLocaleString()} P
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={availablePoints <= 0}
                  value={validUsedPoints > 0 ? String(validUsedPoints) : ''}
                  onChange={(e) => handlePointsChange(e.target.value)}
                  placeholder={availablePoints > 0 ? `최대 ${maxUsablePoints.toLocaleString()} P 사용 가능` : '사용 가능한 포인트가 없습니다'}
                  className="w-full pl-3.5 pr-8 py-2 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19] disabled:bg-stone-100 disabled:text-stone-400"
                />
                <span className="absolute right-3 top-2 text-xs font-bold text-[#8D6E63]">P</span>
              </div>

              <button
                type="button"
                disabled={availablePoints <= 0 || validUsedPoints === maxUsablePoints}
                onClick={() => setUsedPoints(maxUsablePoints)}
                className="px-3 py-2 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white text-xs font-bold shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                전액 사용
              </button>

              {validUsedPoints > 0 && (
                <button
                  type="button"
                  onClick={() => setUsedPoints(0)}
                  className="px-2.5 py-2 rounded-xl bg-white hover:bg-stone-100 text-[#5D4037] border border-[#E6DCC3] text-xs font-bold shrink-0 cursor-pointer"
                >
                  취소
                </button>
              )}
            </div>

            <p className="text-[11px] text-[#8D6E63]">
              • 1P = 1원 할인 적용 · 결제 완료 시 최종 결제 금액의 1%가 포인트로 적립됩니다.
            </p>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#5D4037] block">
              간편 결제 수단
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'card', name: '신용/체크', icon: '💳' },
                { id: 'kakao', name: '카카오페이', icon: '🟡' },
                { id: 'toss', name: '토스페이', icon: '🔵' },
                { id: 'naver', name: '네이버페이', icon: '🟢' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPayMethod(m.id as any)}
                  className={`py-2 px-1.5 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                    payMethod === m.id
                      ? 'bg-amber-100/60 border-[#E64A19] text-[#E64A19] shadow-xs'
                      : 'bg-white border-[#E6DCC3] text-[#5D4037]'
                  }`}
                >
                  <span className="block text-base">{m.icon}</span>
                  <span className="text-[11px] whitespace-nowrap">{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Final Price & Earned Point Summary */}
          <div className="bg-white p-4 rounded-2xl border-2 border-[#E6DCC3] space-y-2 text-xs">
            <div className="flex justify-between text-[#5D4037]">
              <span>상품 금액</span>
              <span>{totalRescuePrice.toLocaleString()}원</span>
            </div>
            <div className="flex justify-between text-[#388E3C] font-bold">
              <span>포인트 할인</span>
              <span>- {validUsedPoints.toLocaleString()}원</span>
            </div>
            <div className="pt-2 border-t border-[#E6DCC3] flex justify-between items-center">
              <span className="font-bold text-sm text-[#3E2723]">최종 결제 금액</span>
              <span className="font-display text-xl text-[#E64A19]">
                {finalPayAmount.toLocaleString()}원
              </span>
            </div>
            <div className="flex justify-between text-[11px] text-[#8D6E63] pt-1">
              <span>적립 예정 포인트 (결제 금액의 1%)</span>
              <span className="font-bold text-[#E64A19]">+ {earnedPoints.toLocaleString()} P</span>
            </div>
          </div>

          {/* Eco Pledge Note */}
          <div className="bg-[#F8F4E6] p-3 rounded-xl border border-[#E6DCC3] flex items-center gap-2 text-[11px] text-[#5D4037]">
            <ShieldCheck className="w-4 h-4 text-[#388E3C] shrink-0" />
            <span>결제 시 농가에 정당한 수매가가 즉시 정산 지급됩니다.</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-display text-lg btn-rescue flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            {isProcessing ? (
              <span>구출 작전 승인 중... 🚂</span>
            ) : (
              <>
                <span>🎉</span>
                {finalPayAmount.toLocaleString()}원 결제하고 구출 작전 완료
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
