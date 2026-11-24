import React, { useState, useEffect } from 'react';
import { X, Sparkles, User, Lock, Mail, CheckCircle2, KeyRound, ArrowLeft, Phone, MapPin, AlertCircle, Search } from 'lucide-react';
import { UserProfile } from '../types';
import { AddressSearchModal, AddressResult } from './AddressSearchModal';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile, isNewUser?: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  
  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupZonecode, setSignupZonecode] = useState('');
  const [signupRoadAddress, setSignupRoadAddress] = useState('');
  const [signupDetailAddress, setSignupDetailAddress] = useState('');
  const [favoriteVeggie, setFavoriteVeggie] = useState('🥕 당근');
  const [signupError, setSignupError] = useState<string | null>(null);

  // Address Search Modal state
  const [isAddressSearchOpen, setIsAddressSearchOpen] = useState(false);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccessMessage, setForgotSuccessMessage] = useState<string | null>(null);

  // Signup success banner state
  const [signupSuccessBanner, setSignupSuccessBanner] = useState<string | null>(null);

  // When modal is opened, always initialize to login-only mode with empty inputs
  useEffect(() => {
    if (isOpen) {
      setMode('login');
      setLoginEmail('');
      setLoginPassword('');
      setLoginError(null);
      setSignupError(null);
      setSignupSuccessBanner(null);
      setForgotSuccessMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    let matchedUser: UserProfile | null = null;
    try {
      const savedUsersRaw = localStorage.getItem('ud_registered_users');
      if (savedUsersRaw) {
        const users: UserProfile[] = JSON.parse(savedUsersRaw);
        matchedUser = users.find(u => u.email.toLowerCase() === loginEmail.trim().toLowerCase()) || null;
      }
    } catch (err) {
      console.error(err);
    }

    if (matchedUser && matchedUser.password && matchedUser.password !== loginPassword) {
      setLoginError('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
      return;
    }

    const user: UserProfile = matchedUser ? {
      ...matchedUser,
      title: matchedUser.title || '칭호 미장착'
    } : {
      id: `user-${Date.now()}`,
      email: loginEmail || 'hero@uglydelicious.kr',
      password: loginPassword,
      name: loginEmail.split('@')[0] || '신규구출대원',
      title: '칭호 미장착',
      phone: '',
      address: '',
      favoriteVeggie: '🥕 당근',
      createdAt: new Date().toISOString().split('T')[0].replace(/-/g, '.')
    };

    onLoginSuccess(user, false);
    onClose();
  };

  const handleSelectAddress = (result: AddressResult) => {
    setSignupZonecode(result.zonecode);
    setSignupRoadAddress(result.roadAddress);
    setSignupError(null);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError(null);

    if (!signupRoadAddress.trim()) {
      setSignupError('주소 찾기 버튼을 눌러 도로명 주소를 검색·선택해 주세요.');
      return;
    }

    if (!signupDetailAddress.trim()) {
      setSignupError('상세 주소를 입력해 주세요.');
      return;
    }

    const fullAddress =
      signupZonecode && signupZonecode !== '입력도로명'
        ? `[${signupZonecode}] ${signupRoadAddress.trim()} ${signupDetailAddress.trim()}`
        : `${signupRoadAddress.trim()} ${signupDetailAddress.trim()}`;

    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      email: signupEmail.trim(),
      password: signupPassword,
      name: signupName.trim(),
      phone: signupPhone.trim(),
      address: fullAddress,
      title: '칭호 미장착',
      favoriteVeggie: favoriteVeggie,
      createdAt: new Date().toISOString().split('T')[0].replace(/-/g, '.')
    };

    try {
      const existingUsersRaw = localStorage.getItem('ud_registered_users');
      const users: UserProfile[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
      const filtered = users.filter(u => u.email.toLowerCase() !== newUser.email.toLowerCase());
      filtered.push(newUser);
      localStorage.setItem('ud_registered_users', JSON.stringify(filtered));
    } catch (err) {
      console.error(err);
    }
    
    // Clear login inputs so email/password are NOT pre-filled after signup
    setLoginEmail('');
    setLoginPassword('');
    setLoginError(null);

    // Clear signup inputs
    setSignupName('');
    setSignupEmail('');
    setSignupPassword('');
    setSignupPhone('');
    setSignupZonecode('');
    setSignupRoadAddress('');
    setSignupDetailAddress('');
    
    // Set signup success notification banner
    setSignupSuccessBanner('✅ 회원가입이 완료되었습니다! 가입하신 이메일과 비밀번호로 로그인해 주세요.');
    
    // Switch to login screen
    setMode('login');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSuccessMessage(`가입하신 이메일(${forgotEmail})로 비밀번호 재설정 링크와 임시 인증코드가 발송되었습니다.`);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
        <div 
          className="bg-[#FFFBF2] w-full max-w-md rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden flex flex-col relative max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header - Dynamically adjusts based on current screen */}
          <div className="bg-[#F8F4E6] px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl animate-wiggle inline-block">
                {mode === 'signup' ? '🌱' : mode === 'forgot' ? '🔑' : '🥕'}
              </span>
              <div>
                <h3 className="font-display text-lg text-[#3E2723]">
                  {mode === 'signup' 
                    ? '신규 구출대원 회원가입' 
                    : mode === 'forgot' 
                    ? '비밀번호 찾기' 
                    : '구출대원 로그인'}
                </h3>
                <p className="text-[11px] text-[#8D6E63]">
                  {mode === 'signup'
                    ? '가입 후 로그인하시면 3,000원 웰컴 쿠폰이 지급됩니다!'
                    : mode === 'forgot'
                    ? '가입 이메일로 비밀번호 재설정 안내를 발송합니다.'
                    : '로그인하고 나의 못난이 구출 임팩트를 기록하세요!'}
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

          {/* Content Body */}
          <div className="p-6 overflow-y-auto">
            {mode === 'login' ? (
              /* 1. Login Form */
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                
                {/* Signup Success Banner Alert */}
                {signupSuccessBanner && (
                  <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-2xl text-xs text-[#388E3C] font-bold flex items-start gap-2 animate-in fade-in duration-200">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{signupSuccessBanner}</p>
                  </div>
                )}

                {/* Login Error Alert */}
                {loginError && (
                  <div className="bg-red-50 border border-red-300 p-3 rounded-2xl text-xs text-red-600 font-bold flex items-center gap-2 animate-in fade-in duration-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p>{loginError}</p>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    이메일
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="이메일을 입력하세요"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    비밀번호
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="비밀번호를 입력하세요"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-base btn-rescue flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span>🚂</span>
                  구출대원 로그인
                </button>

                {/* Signup & Forgot Password Links */}
                <div className="pt-3 border-t border-[#E6DCC3]/60 mt-4 space-y-2.5">
                  <div className="text-center">
                    <span className="text-xs text-[#8D6E63]">아직 구출대원이 아니신가요?</span>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setSignupSuccessBanner(null);
                      setSignupError(null);
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-[#E64A19] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer active:scale-98"
                  >
                    <span>🌱</span>
                    <span>회원가입</span>
                  </button>

                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setForgotEmail(loginEmail);
                        setForgotSuccessMessage(null);
                      }}
                      className="text-[11px] text-[#8D6E63] hover:text-[#E64A19] underline underline-offset-2 cursor-pointer"
                    >
                      비밀번호가 기억나지 않으시나요? 비밀번호 찾기
                    </button>
                  </div>
                </div>
              </form>
            ) : mode === 'signup' ? (
              /* 2. Signup Form */
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                
                {/* Back to Login link */}
                <div className="flex items-center justify-between pb-2 border-b border-[#E6DCC3]/60">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-xs text-[#5D4037] hover:text-[#E64A19] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>← 로그인 화면으로 돌아가기</span>
                  </button>
                  <span className="text-[11px] text-[#8D6E63]">신규 대원 가입</span>
                </div>

                {/* Welcome Badge Notice */}
                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-[#5D4037] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#E64A19]">
                    <Sparkles className="w-4 h-4" />
                    <span>신규 가입 웰컴 패키지 즉시 지급!</span>
                  </div>
                  <p className="text-[11px] text-[#8D6E63] leading-relaxed">
                    ✓ 가입 완료 후 직접 로그인하시면 웰컴 3,000원 쿠폰이 지급됩니다.<br />
                    ✓ 첫 구출 시 '🌱 새싹 구출대원' 칭호와 소나무 숲이 해금됩니다.
                  </p>
                </div>

                {/* Signup Error Alert */}
                {signupError && (
                  <div className="bg-red-50 border border-red-300 p-3 rounded-2xl text-xs text-red-600 font-bold flex items-center gap-2 animate-in fade-in duration-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p>{signupError}</p>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    닉네임
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="닉네임을 입력하세요"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    이메일
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="이메일을 입력하세요"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    비밀번호
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="6자리 이상 비밀번호"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    전화번호
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                      placeholder="01012345678"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

                {/* Road-name Address Search Section */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#5D4037] block">
                    주소
                  </label>

                  {/* Zonecode + Address Search Button */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <MapPin className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                      <input
                        type="text"
                        readOnly
                        value={signupZonecode}
                        onClick={() => setIsAddressSearchOpen(true)}
                        placeholder="우편번호"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-stone-50 text-xs font-bold text-[#3E2723] cursor-pointer focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsAddressSearchOpen(true)}
                      className="px-4 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors shadow-2xs"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>주소 찾기</span>
                    </button>
                  </div>

                  {/* Read-only Road Address */}
                  <input
                    type="text"
                    readOnly
                    value={signupRoadAddress}
                    onClick={() => setIsAddressSearchOpen(true)}
                    placeholder="주소 찾기를 눌러 기본 주소를 입력하세요"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-stone-50 text-xs font-bold text-[#3E2723] cursor-pointer focus:outline-none"
                  />

                  {/* Detailed Address Input */}
                  <input
                    type="text"
                    required
                    value={signupDetailAddress}
                    onChange={(e) => setSignupDetailAddress(e.target.value)}
                    placeholder="상세 주소를 입력하세요"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#5D4037] block mb-1">
                    나의 최애 못난이 친구
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['🥕 당근', '🥔 감자', '🍎 사과', '🥒 오이', '🎃 단호박', '🫑 파프리카'].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setFavoriteVeggie(v)}
                        className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                          favoriteVeggie === v
                            ? 'bg-amber-100 border-[#E64A19] text-[#E64A19]'
                            : 'bg-white border-[#E6DCC3] text-[#5D4037]'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#388E3C] hover:bg-[#2e7d32] text-white font-sans font-bold text-base btn-leaf flex items-center justify-center gap-2 shadow-md mt-2 cursor-pointer"
                >
                  <span>🌱</span>
                  구출대원 회원가입 완료
                </button>

                <div className="text-center pt-1">
                  <p className="text-xs text-[#8D6E63]">
                    이미 계정이 있으신가요?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setSignupSuccessBanner(null);
                      }}
                      className="text-[#E64A19] font-bold underline underline-offset-2 ml-1 cursor-pointer"
                    >
                      로그인하기
                    </button>
                  </p>
                </div>

              </form>
            ) : (
              /* 3. Forgot Password Form */
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-[#5D4037] mb-2">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="p-1 rounded-lg hover:bg-[#E6DCC3]/50 text-[#5D4037] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h4 className="font-sans font-bold text-base text-[#3E2723]">
                    비밀번호 찾기
                  </h4>
                </div>

                <p className="text-xs text-[#8D6E63] leading-relaxed">
                  가입하신 이메일을 입력하시면 비밀번호를 다시 설정할 수 있는 임시 안내를 발송해 드립니다.
                </p>

                {forgotSuccessMessage ? (
                  <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-2xl text-xs text-[#388E3C] font-bold space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>발송 완료!</span>
                    </div>
                    <p className="font-normal text-[#5D4037] leading-relaxed">
                      {forgotSuccessMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="w-full py-2.5 rounded-xl bg-[#388E3C] text-white font-sans font-bold text-xs mt-2 cursor-pointer"
                    >
                      로그인 화면으로 돌아가기
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="text-xs font-bold text-[#5D4037] block mb-1">
                        이메일
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                        <input
                          type="email"
                          required
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          placeholder="이메일을 입력하세요"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white font-sans font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <KeyRound className="w-4 h-4" />
                      비밀번호 재설정 링크 발송
                    </button>

                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setMode('login')}
                        className="text-xs text-[#8D6E63] hover:text-[#3E2723] underline cursor-pointer"
                      >
                        ← 로그인으로 돌아가기
                      </button>
                    </div>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Road-name Address Search Modal */}
      <AddressSearchModal
        isOpen={isAddressSearchOpen}
        onClose={() => setIsAddressSearchOpen(false)}
        onSelectAddress={handleSelectAddress}
      />
    </>
  );
};
