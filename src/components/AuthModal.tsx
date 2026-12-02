import React, { useState, useEffect } from 'react';
import { X, Sparkles, User, Lock, Mail, CheckCircle2, KeyRound, ArrowLeft, Phone, MapPin, AlertCircle, Search } from 'lucide-react';
import { UserProfile } from '../types';
import { AddressSearchModal, AddressResult } from './AddressSearchModal';
import { VeggieVisual } from './VeggieVisual';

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
  const [signupRealName, setSignupRealName] = useState('');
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
  const [forgotStep, setForgotStep] = useState<'email' | 'verify'>('email');
  const [issuedCode, setIssuedCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetPasswordConfirm, setResetPasswordConfirm] = useState('');
  const [forgotError, setForgotError] = useState<string | null>(null);
  const [forgotInfoMessage, setForgotInfoMessage] = useState<string | null>(null);

  // Signup success banner state
  const [signupSuccessBanner, setSignupSuccessBanner] = useState<string | null>(null);

  // When modal is opened, always initialize to login-only mode with empty inputs
  useEffect(() => {
    if (isOpen) {
      setMode('login');
      setLoginEmail('');
      setLoginPassword('');
      setLoginError(null);
      setSignupRealName('');
      setSignupName('');
      setSignupError(null);
      setSignupSuccessBanner(null);
      setForgotStep('email');
      setIssuedCode('');
      setVerificationCode('');
      setResetPassword('');
      setResetPasswordConfirm('');
      setForgotError(null);
      setForgotInfoMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const normalizedEmail = loginEmail.trim().toLowerCase();
    let matchedUser: UserProfile | null = null;
    try {
      const savedUsersRaw = localStorage.getItem('ud_registered_users');
      if (savedUsersRaw) {
        const users: UserProfile[] = JSON.parse(savedUsersRaw);
        matchedUser = users.find(u => u.email.toLowerCase() === normalizedEmail) || null;
      }
    } catch (err) {
      console.error(err);
    }

    if (!matchedUser || matchedUser.password !== loginPassword) {
      setLoginError('가입된 계정이 없거나 비밀번호가 일치하지 않습니다. 이메일과 비밀번호가 올바른지 확인해 주세요.');
      return;
    }

    const user: UserProfile = {
      ...matchedUser,
      title: matchedUser.title || '칭호 미장착'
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

    const normalizedEmail = signupEmail.trim().toLowerCase();

    try {
      const existingUsersRaw = localStorage.getItem('ud_registered_users');
      const users: UserProfile[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
      const alreadyExists = users.some(u => u.email.toLowerCase() === normalizedEmail);
      if (alreadyExists) {
        setSignupError('이미 가입된 이메일 주소입니다. 로그인하거나 비밀번호 찾기를 이용해 주세요.');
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
        realName: signupRealName.trim(),
        phone: signupPhone.trim(),
        address: fullAddress,
        title: '칭호 미장착',
        favoriteVeggie: favoriteVeggie,
        createdAt: new Date().toISOString().split('T')[0].replace(/-/g, '.')
      };

      users.push(newUser);
      localStorage.setItem('ud_registered_users', JSON.stringify(users));
    } catch (err) {
      console.error(err);
      setSignupError('회원가입 저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
      return;
    }

    // Clear login inputs so email/password are NOT pre-filled after signup
    setLoginEmail('');
    setLoginPassword('');
    setLoginError(null);

    // Clear signup inputs
    setSignupRealName('');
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

  const issueVerificationCode = (emailToVerify: string) => {
    const normalized = emailToVerify.trim().toLowerCase();
    setForgotError(null);
    setForgotInfoMessage(null);

    try {
      const savedUsersRaw = localStorage.getItem('ud_registered_users');
      const users: UserProfile[] = savedUsersRaw ? JSON.parse(savedUsersRaw) : [];
      const matched = users.find(u => u.email.toLowerCase() === normalized);

      if (!matched) {
        setForgotError('가입되지 않은 이메일입니다. 이메일 주소를 다시 확인하거나 회원가입을 진행해 주세요.');
        return;
      }

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setIssuedCode(code);
      setVerificationCode('');
      setResetPassword('');
      setResetPasswordConfirm('');
      setForgotStep('verify');
      setForgotInfoMessage(`${matched.email} 주소로 6자리 인증번호가 발송되었습니다.`);
    } catch (err) {
      console.error(err);
      setForgotError('계정 조회 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError(null);

    if (forgotStep === 'email') {
      issueVerificationCode(forgotEmail);
      return;
    }

    if (verificationCode.trim() !== issuedCode) {
      setForgotError('인증번호가 일치하지 않습니다. 수신함의 6자리 번호를 확인해 주세요.');
      return;
    }

    if (resetPassword.length < 6) {
      setForgotError('새 비밀번호는 6자리 이상으로 입력해 주세요.');
      return;
    }

    if (resetPassword !== resetPasswordConfirm) {
      setForgotError('새 비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    try {
      const normalized = forgotEmail.trim().toLowerCase();
      const savedUsersRaw = localStorage.getItem('ud_registered_users');
      const users: UserProfile[] = savedUsersRaw ? JSON.parse(savedUsersRaw) : [];
      const nextUsers = users.map(u =>
        u.email.toLowerCase() === normalized ? { ...u, password: resetPassword } : u
      );
      localStorage.setItem('ud_registered_users', JSON.stringify(nextUsers));
    } catch (err) {
      console.error(err);
      setForgotError('비밀번호 변경 저장 중 오류가 발생했습니다.');
      return;
    }

    setLoginEmail(forgotEmail.trim());
    setLoginPassword('');
    setLoginError(null);
    setForgotStep('email');
    setIssuedCode('');
    setVerificationCode('');
    setResetPassword('');
    setResetPasswordConfirm('');
    setForgotInfoMessage(null);
    setSignupSuccessBanner('✅ 이메일 인증 및 비밀번호 변경이 완료되었습니다! 새 비밀번호로 로그인해 주세요.');
    setMode('login');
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
                  <div className="bg-red-50 border border-red-300 p-3 rounded-2xl text-xs text-red-600 font-bold flex items-start gap-2 animate-in fade-in duration-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="break-keep leading-relaxed">{loginError}</p>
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
                      onChange={(e) => {
                        setLoginEmail(e.target.value);
                        if (loginError) setLoginError(null);
                      }}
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
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (loginError) setLoginError(null);
                      }}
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
                        setForgotStep('email');
                        setIssuedCode('');
                        setVerificationCode('');
                        setResetPassword('');
                        setResetPasswordConfirm('');
                        setForgotError(null);
                        setForgotInfoMessage(null);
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
                    <span>로그인 화면으로 돌아가기</span>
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
                    본인 이름
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={signupRealName}
                      onChange={(e) => setSignupRealName(e.target.value)}
                      placeholder="성함을 입력하세요"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                    />
                  </div>
                </div>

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
                    {['🥕 당근', '🥔 감자', '🍎 사과', '🥒 오이', '🎃 단호박', '🫑 파프리카'].map((v) => {
                      const [vEmoji, vLabel] = v.split(' ');
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setFavoriteVeggie(v)}
                          className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1 cursor-pointer ${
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
              /* 3. Forgot Password Form (Email Verification + Password Reset) */
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-[#5D4037] mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (forgotStep === 'verify') {
                        setForgotStep('email');
                        setForgotError(null);
                        setForgotInfoMessage(null);
                      } else {
                        setMode('login');
                      }
                    }}
                    className="p-1 rounded-lg hover:bg-[#E6DCC3]/50 text-[#5D4037] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h4 className="font-sans font-bold text-base text-[#3E2723]">
                    비밀번호 찾기 · 이메일 인증
                  </h4>
                </div>

                {forgotError && (
                  <div className="bg-red-50 border border-red-300 p-3 rounded-2xl text-xs text-red-600 font-bold flex items-start gap-2 animate-in fade-in duration-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p className="break-keep leading-relaxed">{forgotError}</p>
                  </div>
                )}

                {forgotStep === 'email' ? (
                  <>
                    <p className="text-xs text-[#8D6E63] leading-relaxed break-keep">
                      가입하신 이메일 주소를 입력해 주세요. 본인 확인용 6자리 인증번호를 발송한 뒤 새 비밀번호를 설정할 수 있습니다.
                    </p>

                    <div>
                      <label className="text-xs font-bold text-[#5D4037] block mb-1">
                        가입한 이메일
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                        <input
                          type="email"
                          required
                          value={forgotEmail}
                          onChange={(e) => {
                            setForgotEmail(e.target.value);
                            if (forgotError) setForgotError(null);
                          }}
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
                      이메일 인증번호 받기
                    </button>
                  </>
                ) : (
                  <>
                    {forgotInfoMessage && (
                      <div className="bg-emerald-50 border border-emerald-300 p-3.5 rounded-2xl text-xs space-y-2">
                        <div className="flex items-center gap-1.5 text-[#388E3C] font-bold">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{forgotInfoMessage}</span>
                        </div>
                        <div className="bg-white border border-emerald-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-[#5D4037]">
                            📧 데모 인증 메일 수신함
                          </span>
                          <span className="font-mono font-bold text-sm tracking-widest text-[#E64A19]">
                            {issuedCode}
                          </span>
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-bold text-[#5D4037]">
                          인증번호 6자리
                        </label>
                        <button
                          type="button"
                          onClick={() => issueVerificationCode(forgotEmail)}
                          className="text-[11px] font-bold text-[#E64A19] hover:underline cursor-pointer"
                        >
                          인증번호 재발송
                        </button>
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={verificationCode}
                        onChange={(e) => {
                          setVerificationCode(e.target.value.replace(/\D/g, ''));
                          if (forgotError) setForgotError(null);
                        }}
                        placeholder="6자리 숫자를 입력하세요"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-mono font-bold tracking-widest text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#5D4037] block mb-1">
                        새 비밀번호
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={resetPassword}
                          onChange={(e) => {
                            setResetPassword(e.target.value);
                            if (forgotError) setForgotError(null);
                          }}
                          placeholder="6자리 이상 새 비밀번호"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#5D4037] block mb-1">
                        새 비밀번호 확인
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-3" />
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={resetPasswordConfirm}
                          onChange={(e) => {
                            setResetPasswordConfirm(e.target.value);
                            if (forgotError) setForgotError(null);
                          }}
                          placeholder="새 비밀번호를 한 번 더 입력하세요"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#388E3C] hover:bg-[#2e7d32] text-white font-sans font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      인증 완료 및 비밀번호 변경
                    </button>
                  </>
                )}

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-xs text-[#8D6E63] hover:text-[#3E2723] underline cursor-pointer"
                  >
                    로그인으로 돌아가기
                  </button>
                </div>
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
