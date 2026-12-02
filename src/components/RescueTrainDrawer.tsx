import React from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, TreePine, Leaf, Sparkles } from 'lucide-react';
import { CartItem } from '../types';
import { VeggieVisual } from './VeggieVisual';

interface RescueTrainDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onStartCheckout: () => void;
  onGoRescue: () => void;
}

export const RescueTrainDrawer: React.FC<RescueTrainDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onStartCheckout,
  onGoRescue
}) => {
  if (!isOpen) return null;

  const totalOriginalPrice = cartItems.reduce(
    (sum, item) => sum + item.item.originalPrice * item.quantity,
    0
  );
  const totalRescuePrice = cartItems.reduce(
    (sum, item) => sum + item.item.rescuePrice * item.quantity,
    0
  );
  const totalSavings = totalOriginalPrice - totalRescuePrice;
  const totalWeight = cartItems.reduce(
    (sum, item) => sum + item.item.weightPerUnit * item.quantity,
    0
  );
  const totalCarbon = (totalWeight * 0.22).toFixed(1);
  const totalPineTrees = (Number(totalCarbon) * 1.1).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#FFFBF2] h-full shadow-2xl flex flex-col border-l-2 border-[#E6DCC3] relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Train Header Banner */}
        <div className="bg-gradient-to-r from-[#E64A19] to-[#FF7043] text-white p-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-wiggle inline-block">🚂</span>
            <div>
              <h3 className="font-display text-xl text-white">
                구출대 열차 (Rescue Train)
              </h3>
              <p className="text-xs text-amber-100 font-sans">
                탑승 중인 못난이 친구들: <b>{cartItems.length}종</b>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white"
            aria-label="닫기"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Train Visual Track Animation */}
        <div className="bg-[#5D4037] text-amber-200/80 px-4 py-2 text-[11px] font-bold flex items-center justify-between border-b border-[#3E2723]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            열차 운행 중: 산지 직송 친환경 레일 달리는 중 🛤️
          </span>
          <span>전 품목 무료배송</span>
        </div>

        {/* Scrollable Cart Items (Train Cars) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="w-24 h-24 rounded-full bg-[#F8F4E6] flex items-center justify-center text-5xl text-gray-300">
                🚃
              </div>
              <div>
                <h4 className="font-display text-xl text-[#3E2723]">
                  열차 탑승칸이 비어 있어요
                </h4>
                <p className="text-xs sm:text-sm text-[#8D6E63] mt-1 max-w-xs">
                  버려질 위기의 못난이 채소를 구출대 열차에 태워 당신의 식탁으로 데려가 주세요!
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onGoRescue();
                }}
                className="mt-2 py-3 px-6 rounded-xl bg-[#E64A19] text-white font-display text-sm hover:bg-[#FF7043] transition-colors cursor-pointer shadow-md"
              >
                🥕 구출하러 가기
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="bg-white rounded-2xl p-4 border border-[#E6DCC3] shadow-xs flex items-center gap-4 relative group hover:border-[#E64A19]/50 transition-colors"
                >
                  {/* Train Car Numbering Badge */}
                  <span className="absolute -top-2 left-4 text-[10px] font-bold bg-[#5D4037] text-white px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <span>화물칸</span>
                    <VeggieVisual
                      emoji={cartItem.item.emoji}
                      type={cartItem.item.type}
                      name={cartItem.item.name}
                      className="w-3.5 h-3.5"
                    />
                  </span>

                  {/* Veggie Icon */}
                  <div className="w-16 h-16 rounded-xl bg-[#F8F4E6] flex items-center justify-center text-4xl shrink-0 border border-[#E6DCC3]/60 relative">
                    <VeggieVisual
                      emoji={cartItem.item.emoji}
                      type={cartItem.item.type}
                      name={cartItem.item.name}
                      className="w-12 h-10"
                    />
                    <span className="absolute -top-1 -right-1 text-sm">
                      {cartItem.item.happyFace}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-base text-[#3E2723] truncate">
                      {cartItem.item.name}
                    </h4>
                    <p className="text-[11px] text-[#8D6E63] truncate">
                      {cartItem.item.farmLocation} · {cartItem.item.unit}
                    </p>
                    
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-display text-[#E64A19]">
                        {(cartItem.item.rescuePrice * cartItem.quantity).toLocaleString()}원
                      </span>
                      <span className="text-[11px] text-[#8D6E63] line-through">
                        {(cartItem.item.originalPrice * cartItem.quantity).toLocaleString()}원
                      </span>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      onClick={() => onRemoveItem(cartItem.item.id)}
                      className="text-gray-400 hover:text-red-500 p-1"
                      title="구출 취소"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-[#E6DCC3] rounded-lg bg-[#F8F4E6] overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                        className="px-2 py-1 text-xs font-bold text-[#5D4037] hover:bg-[#E6DCC3]/50"
                      >
                        -
                      </button>
                      <span className="px-2 font-display text-xs text-[#3E2723]">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                        className="px-2 py-1 text-xs font-bold text-[#5D4037] hover:bg-[#E6DCC3]/50"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Impact & Checkout */}
        {cartItems.length > 0 && (
          <div className="bg-[#F8F4E6] p-5 border-t border-[#E6DCC3] space-y-4">
            
            {/* Environmental Impact Preview */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center justify-between text-xs text-[#388E3C] font-bold">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                <span>예상 구출 무게: <b>{totalWeight.toFixed(1)}kg</b></span>
              </div>
              <div className="flex items-center gap-2">
                <TreePine className="w-4 h-4" />
                <span>탄소 절감: <b>{totalCarbon}kg</b> (소나무 {totalPineTrees}그루)</span>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-[#5D4037]">
              <div className="flex justify-between">
                <span>정상 소비자가</span>
                <span className="line-through">{totalOriginalPrice.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-[#E64A19] font-bold">
                <span>못난이 구출 할인</span>
                <span>-{totalSavings.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between">
                <span>배송비</span>
                <span className="text-[#388E3C] font-bold">0원 (전국 무료)</span>
              </div>
              
              <div className="flex justify-between items-baseline pt-2 border-t border-[#E6DCC3] text-base">
                <span className="font-bold text-[#3E2723]">최종 결제 금액</span>
                <span className="text-2xl font-display text-[#E64A19]">
                  {totalRescuePrice.toLocaleString()}원
                </span>
              </div>
            </div>

            {/* Big Action Button */}
            <button
              onClick={onStartCheckout}
              className="w-full py-4 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-display text-xl btn-rescue flex items-center justify-center gap-2 shadow-lg"
            >
              <span>🚂</span>
              농산물 구출 작전 완료하기
              <ArrowRight className="w-5 h-5" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
