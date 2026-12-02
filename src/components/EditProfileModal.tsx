import React, { useState, useEffect } from 'react';
import { X, User, Phone, MapPin, Lock, Save, CheckCircle2, AlertCircle, ShieldCheck, Search } from 'lucide-react';
import { UserProfile } from '../types';
import { AddressSearchModal, AddressResult } from './AddressSearchModal';
import { VeggieVisual } from './VeggieVisual';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

const parseAddressParts = (rawAddress: string) => {
  const trimmed = (rawAddress || '').trim();
  if (!trimmed) {
    return { zonecode: '', baseAddress: '', detailAddress: '' };
  }
  const match = trimmed.match(/^(?:\[([^\]]+)\]\s*)?(.+?(?:대로|로|길)\s+\d+(?:-\d+)?(?:\s*\([^)]+\))?)\s+(.+)$/);
  if (match) {
    return {
      zonecode: match[1] || '',
      baseAddress: match[2].trim(),
      detailAddress: match[3].trim()
    };
  }
  const zoneOnlyMatch = trimmed.match(/^(?:\[([^\]]+)\]\s*)?(.*)$/);
  return {
    zonecode: zoneOnlyMatch?.[1] || '',
    baseAddress: zoneOnlyMatch?.[2]?.trim() || trimmed,
    detailAddress: ''
  };
};

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateProfile
}) => {
  const initialParts = parseAddressParts(currentUser?.address || '');

  const [realName, setRealName] = useState(currentUser?.realName || '');
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [zonecode, setZonecode] = useState(initialParts.zonecode);
  const [baseAddress, setBaseAddress] = useState(initialParts.baseAddress);
  const [detailAddress, setDetailAddress] = useState(initialParts.detailAddress);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [favoriteVeggie, setFavoriteVeggie] = useState(currentUser?.favoriteVeggie || '🥕 당근');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isAddressSearchOpen, setIsAddressSearchOpen] = useState(false);

  const handleSelectAddress = (result: AddressResult) => {
    setZonecode(result.zonecode === '입력도로명' ? '' : result.zonecode);
    setBaseAddress(result.roadAddress);
    setDetailAddress('');
    setErrorMessage(null);
  };

  // Sync state if currentUser changes
  useEffect(() => {
    if (currentUser && isOpen) {
      const parsed = parseAddressParts(currentUser.address || '');
      setRealName(currentUser.realName || '');
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setZonecode(parsed.zonecode);
      setBaseAddress(parsed.baseAddress);
      setDetailAddress(parsed.detailAddress);
      setFavoriteVeggie(currentUser.favoriteVeggie || '🥕 당근');
      setNewPassword('');
      setConfirmPassword('');
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  }, [currentUser, isOpen]);

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!baseAddress.trim()) {
      setErrorMessage('주소 찾기 버튼을 눌러 기본 주소를 선택해 주세요.');
      return;
    }

    if (!detailAddress.trim()) {
      setErrorMessage('상세 주소를 입력해 주세요.');
      return;
    }

    // Password validation if changed
    if (newPassword.trim()) {
      if (newPassword.length < 6) {
        setErrorMessage('비밀번호는 6자리 이상으로 입력해 주세요.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMessage('새 비밀번호와 비밀번호 확인이 일치하지 않습니다.');
        return;
      }
    }

    const fullAddress = zonecode
      ? `[${zonecode}] ${baseAddress.trim()} ${detailAddress.trim()}`
      : `${baseAddress.trim()} ${detailAddress.trim()}`;

    const updates: Partial<UserProfile> = {
      realName: realName.trim(),
      name: name.trim(),
      phone: phone.trim(),
      address: fullAddress,
      favoriteVeggie
    };

    if (newPassword.trim()) {
      updates.password = newPassword.trim();
    }

    onUpdateProfile(updates);

    setSuccessMessage('내 정보가 안전하게 저장되었습니다!');
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#FFFBF2] w-full max-w-lg rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden flex flex-col relative max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F8F4E6] px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚙️</span>
            <div>
              <h3 className="font-display text-lg text-[#3E2723]">
                내 정보 수정
              </h3>
              <p className="text-[11px] text-[#8D6E63]">
                배송지, 연락처 및 비밀번호를 변경합니다
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          
          {/* Notification Banners */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-300 p-3 rounded-2xl text-xs text-red-600 font-bold flex items-center gap-2 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-2xl text-xs text-[#388E3C] font-bold flex items-center gap-2 animate-in fade-in duration-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Account Email (Read-only ID) */}
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1">
                이메일
              </label>
              <div className="flex items-center gap-2 bg-stone-100/80 px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs text-[#6D4C41] min-w-0">
                <ShieldCheck className="w-4 h-4 text-stone-400 shrink-0" />
                <span className="font-mono font-medium truncate min-w-0 flex-1">{currentUser.email}</span>
                <span className="text-[10px] ml-auto bg-stone-200 text-stone-600 px-2 py-0.5 rounded-md font-bold whitespace-nowrap shrink-0">인증 계정</span>
              </div>
            </div>

            {/* Real Name */}
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1">
                본인 이름
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={realName}
                  onChange={(e) => setRealName(e.target.value)}
                  placeholder="성함을 입력하세요"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                />
              </div>
            </div>

            {/* Member Name */}
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1">
                닉네임
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="닉네임을 입력하세요"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1">
                전화번호
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01012345678"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                />
              </div>
            </div>

            {/* Shipping Address - Read-only Basic Address via Address Search + Editable Detail Address */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#5D4037] block">
                주소
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    readOnly
                    value={zonecode}
                    onClick={() => setIsAddressSearchOpen(true)}
                    placeholder="우편번호"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-stone-50 text-xs font-bold text-[#3E2723] cursor-pointer focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddressSearchOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>주소 찾기</span>
                </button>
              </div>

              <input
                type="text"
                readOnly
                value={baseAddress}
                onClick={() => setIsAddressSearchOpen(true)}
                placeholder="주소 찾기를 눌러 기본 주소를 입력하세요"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-stone-50 text-xs font-bold text-[#3E2723] cursor-pointer focus:outline-none"
              />

              <input
                type="text"
                required
                value={detailAddress}
                onChange={(e) => setDetailAddress(e.target.value)}
                placeholder="상세 주소를 입력하세요"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
              />
            </div>

            {/* Password Modification Section */}
            <div className="pt-2 border-t border-[#E6DCC3]/80">
              <div className="flex items-center gap-1.5 mb-2">
                <Lock className="w-4 h-4 text-[#E64A19]" />
                <span className="text-xs font-bold text-[#3E2723]">비밀번호 변경</span>
              </div>
              <p className="text-[11px] text-[#8D6E63] mb-3">
                비밀번호를 변경하려면 아래에 새로운 비밀번호를 입력해 주세요.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-[#5D4037] block mb-1">
                    새 비밀번호
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="6자리 이상 비밀번호"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#5D4037] block mb-1">
                    새 비밀번호 확인
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="비밀번호 다시 입력"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                  />
                </div>
              </div>
            </div>

            {/* Favorite Veggie */}
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1">
                나의 최애 못난이 친구
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['🥕 당근', '🥔 감자', '🍎 사과', '🥒 오이', '🎃 단호박', '🫑 파프리카'].map((v) => {
                  const [vEmoji, vLabel] = v.split(' ');
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setFavoriteVeggie(v)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${
                        favoriteVeggie === v
                          ? 'bg-amber-100 border-[#E64A19] text-[#E64A19]'
                          : 'bg-white border-[#E6DCC3] text-[#5D4037]'
                      }`}
                    >
                      <VeggieVisual emoji={vEmoji} name={vLabel} className="w-4 h-4" />
                      <span>{vLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-3 border-t border-[#E6DCC3]">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-[#E6DCC3] bg-white hover:bg-stone-50 text-xs font-bold text-[#5D4037] cursor-pointer transition-colors whitespace-nowrap"
              >
                닫기
              </button>
              <button
                type="submit"
                className="flex-2 py-3 rounded-xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-sm flex items-center justify-center gap-1.5 shadow-md btn-rescue cursor-pointer whitespace-nowrap"
              >
                <Save className="w-4 h-4 shrink-0" />
                <span>수정사항 저장하기</span>
              </button>
            </div>

          </form>

        </div>
      </div>

      <AddressSearchModal
        isOpen={isAddressSearchOpen}
        onClose={() => setIsAddressSearchOpen(false)}
        onSelectAddress={handleSelectAddress}
      />
    </div>
  );
};
