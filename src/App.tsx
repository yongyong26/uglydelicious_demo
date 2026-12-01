import React, { useState, useEffect } from 'react';
import { Header, NavTabType } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LiveImpactBanner } from './components/LiveImpactBanner';
import { WeeklyPickSection } from './components/WeeklyPickSection';
import { ItemDetailModal } from './components/ItemDetailModal';
import { SubscriptionSection } from './components/SubscriptionSection';
import { RescueTrainDrawer } from './components/RescueTrainDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CertificateModal } from './components/CertificateModal';
import { ImpactDashboardModal } from './components/ImpactDashboardModal';
import { ImpactSection } from './components/ImpactSection';
import { CommunityRecipeSection } from './components/CommunityRecipeSection';
import { AddRecipeModal } from './components/AddRecipeModal';
import { AuthModal } from './components/AuthModal';
import { EditProfileModal } from './components/EditProfileModal';
import { Footer } from './components/Footer';

import {
  RESCUE_ITEMS,
  INITIAL_RECIPES,
  INITIAL_BADGES,
  INITIAL_USER_IMPACT
} from './data/mockData';
import { RescueItem, CartItem, SubscriptionBox, Recipe, Badge, UserImpact, UserProfile } from './types';
import { ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation Tab State (Zero endless scrolling!)
  const [currentTab, setCurrentTab] = useState<NavTabType>('home');

  // Authentication State (null by default on initial visit as requested)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('ud_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Local state with localStorage fallback
  const [items] = useState<RescueItem[]>(RESCUE_ITEMS);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ud_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const saved = localStorage.getItem('ud_recipes');
      if (saved) {
        const parsed: Recipe[] = JSON.parse(saved);
        const existingMap = new Map<string, Recipe>();
        const cleaned = parsed
          .filter(r => !r.title.includes('ㅇ이오이오오이') && !r.title.includes('냠냠이'))
          .map(r => {
            const template = INITIAL_RECIPES.find(init => init.id === r.id);
            let cleanAuthor = r.author
              .replace(/\s*\(구출[^)]*\)/g, '')
              .replace(/\s*\([^)]*러\)/g, '')
              .trim();
            if (r.author.includes('지수님')) cleanAuthor = '당근밭파수꾼';
            else if (r.author.includes('혜진님')) cleanAuthor = '포슬감자덕후';
            else if (r.author.includes('민호님')) cleanAuthor = '사과홈베이커';
            else if (r.author.includes('서연님')) cleanAuthor = '오이탕탕마스터';

            const merged = {
              ...r,
              author: cleanAuthor,
              description: r.description || template?.description || '',
              ingredients: r.ingredients || template?.ingredients,
              steps: r.steps && r.steps.length > 0 ? r.steps : template?.steps
            };
            existingMap.set(merged.id, merged);
            return merged;
          });

        const newTemplates = INITIAL_RECIPES.filter(init => !existingMap.has(init.id));
        return [...cleaned, ...newTemplates];
      }
      return INITIAL_RECIPES;
    } catch {
      return INITIAL_RECIPES;
    }
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    try {
      const userSaved = localStorage.getItem('ud_user');
      if (!userSaved) {
        localStorage.removeItem('ud_badges');
        return INITIAL_BADGES;
      }
      const saved = localStorage.getItem('ud_badges');
      return saved ? JSON.parse(saved) : INITIAL_BADGES;
    } catch {
      return INITIAL_BADGES;
    }
  });

  const [userImpact, setUserImpact] = useState<UserImpact>(() => {
    try {
      const userSaved = localStorage.getItem('ud_user');
      if (!userSaved) {
        localStorage.removeItem('ud_impact');
        return INITIAL_USER_IMPACT;
      }
      const saved = localStorage.getItem('ud_impact');
      return saved ? JSON.parse(saved) : INITIAL_USER_IMPACT;
    } catch {
      return INITIAL_USER_IMPACT;
    }
  });

  const [currentLiveKg, setCurrentLiveKg] = useState<number>(1540);

  // Modal controls
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<RescueItem | null>(null);
  const [isTrainOpen, setIsTrainOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);
  const [isImpactOpen, setIsImpactOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [pendingCheckoutAfterLogin, setPendingCheckoutAfterLogin] = useState<boolean>(false);
  const [isAddRecipeOpen, setIsAddRecipeOpen] = useState<boolean>(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState<boolean>(false);
  const [lastRescueData, setLastRescueData] = useState<{
    name: string;
    weight: number;
    amount: number;
    usedPoints?: number;
    earnedPoints?: number;
  } | null>(null);

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem('ud_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('ud_impact', JSON.stringify(userImpact));
    } catch (e) {
      console.error(e);
    }
  }, [userImpact]);

  useEffect(() => {
    try {
      localStorage.setItem('ud_recipes', JSON.stringify(recipes));
    } catch (e) {
      console.error(e);
    }
  }, [recipes]);

  useEffect(() => {
    try {
      localStorage.setItem('ud_badges', JSON.stringify(badges));
    } catch (e) {
      console.error(e);
    }
  }, [badges]);

  const persistUserRecord = (updatedUser: UserProfile) => {
    setCurrentUser(updatedUser);
    try {
      localStorage.setItem('ud_user', JSON.stringify(updatedUser));
      const registeredUsersRaw = localStorage.getItem('ud_registered_users');
      if (registeredUsersRaw) {
        const users: UserProfile[] = JSON.parse(registeredUsersRaw);
        const nextUsers = users.map(u =>
          (u.id === updatedUser.id || u.email.toLowerCase() === updatedUser.email.toLowerCase()) ? updatedUser : u
        );
        localStorage.setItem('ud_registered_users', JSON.stringify(nextUsers));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Auth Operations
  const handleLoginSuccess = (user: UserProfile, isNewUser?: boolean) => {
    const restoredPoints = user.points ?? user.impact?.points ?? 0;
    const restoredImpact: UserImpact = user.impact
      ? {
          ...user.impact,
          name: user.name,
          title: user.impact.title || user.title || '칭호 미장착',
          points: restoredPoints
        }
      : {
          name: user.name,
          title: user.title || '칭호 미장착',
          totalRescuedKg: 0,
          totalCarbonSavedKg: 0,
          pineTreesPlanted: 0,
          moneySavedKrw: 0,
          rescuedMissionsCount: 0,
          points: restoredPoints
        };
    const restoredBadges = user.badges && user.badges.length > 0 ? user.badges : INITIAL_BADGES;

    const syncedUser: UserProfile = {
      ...user,
      title: restoredImpact.title,
      points: restoredPoints,
      impact: restoredImpact,
      badges: restoredBadges
    };

    persistUserRecord(syncedUser);
    setUserImpact(restoredImpact);
    setBadges(restoredBadges);

    if (isNewUser) {
      setToastMessage(`🎉 ${user.name} 대원님, 환영합니다! 신규 가입 3,000원 쿠폰이 발급되었습니다.`);
    } else if (restoredImpact.rescuedMissionsCount > 0) {
      setToastMessage(`🥕 ${user.name} 대원님, 다시 오셨군요! 누적 ${restoredImpact.totalRescuedKg.toFixed(1)}kg 구출 기록을 불러왔습니다.`);
    } else {
      setToastMessage(`🥕 ${user.name} 대원님, 로그인되었습니다. 첫 번째 구출 작전에 참여해보세요!`);
    }

    if (pendingCheckoutAfterLogin && cartItems.length > 0) {
      setPendingCheckoutAfterLogin(false);
      setIsCheckoutOpen(true);
    }

    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('ud_user');
      localStorage.removeItem('ud_impact');
      localStorage.removeItem('ud_badges');
    } catch (e) {
      console.error(e);
    }
    setUserImpact(INITIAL_USER_IMPACT);
    setBadges(INITIAL_BADGES);
    setCurrentTab('home');
    setToastMessage('안전하게 로그아웃되었습니다. 언제든 다시 로그인해 구출을 이어가세요!');
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleUpdateProfile = (updatedProfile: Partial<UserProfile>) => {
    if (!currentUser) return;
    const nextImpact: UserImpact = updatedProfile.name
      ? { ...userImpact, name: updatedProfile.name }
      : userImpact;

    const updated: UserProfile = {
      ...currentUser,
      ...updatedProfile,
      impact: nextImpact
    };
    persistUserRecord(updated);

    if (updatedProfile.name && updatedProfile.name !== userImpact.name) {
      setUserImpact(nextImpact);
    }
    setToastMessage('대원 정보(전화번호·배송지·비밀번호)가 성공적으로 수정되었습니다.');
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Train Cart Operations
  const handleAddToCart = (item: RescueItem, quantity: number = 1) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { item, quantity }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(i => {
          if (i.item.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter((i): i is CartItem => i !== null)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(i => i.item.id !== id));
  };

  // Subscription box into train
  const handleSubscribe = (
    box: SubscriptionBox,
    cycle: string,
    excluded: string[],
    bonus: string
  ) => {
    const subscriptionItem: RescueItem = {
      id: `${box.id}-${Date.now()}`,
      name: `${box.title} (${cycle})`,
      subtitle: `제외: ${excluded.length > 0 ? excluded.join(', ') : '없음'} | 무료 덤: ${bonus}`,
      type: 'carrot',
      emoji: box.emoji,
      sadFace: '🥺',
      happyFace: '🥰',
      farmLocation: '전국 친환경 로컬 연합',
      farmerName: '상생 농부 연합',
      farmerMessage: '제철 가장 맛있는 못난이 채소를 새벽 수확하여 보냅니다.',
      reason: '가구 맞춤 정기 구출',
      tasteRating: '산지 새벽 직송 최고 신선도',
      originalPrice: box.price + 8000,
      rescuePrice: box.price,
      discountRate: 35,
      unit: `${box.weight} (${box.itemCount})`,
      targetBoxes: 100,
      rescuedBoxes: 82,
      urgency: '긴급',
      carbonSavedPerUnit: box.id === 'box-family' ? 3.5 : 2.0,
      weightPerUnit: box.id === 'box-family' ? 5.0 : 2.5,
      tags: ['정기구독', '무료배송', '편식방지'],
      recommendedRecipe: '다채로운 제철 채소 요리'
    };

    handleAddToCart(subscriptionItem, 1);
    setIsTrainOpen(true);
  };

  // Complete Order (requires login)
  const handleStartCheckout = () => {
    setIsTrainOpen(false);
    if (!currentUser) {
      setPendingCheckoutAfterLogin(true);
      setIsAuthOpen(true);
      setToastMessage('🔒 주문/결제는 구출대원 로그인 후 이용하실 수 있습니다.');
      setTimeout(() => setToastMessage(null), 3500);
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleCompleteRescue = (details: {
    name: string;
    phone: string;
    address: string;
    weight: number;
    amount: number;
    originalAmount: number;
    usedPoints: number;
    earnedPoints: number;
  }) => {
    setIsCheckoutOpen(false);

    // Update user stats
    const weightGained = details.weight || 2.5;
    const carbonGained = Number((weightGained * 0.22).toFixed(1));
    const treesGained = Number((carbonGained * 1.1).toFixed(1));
    const savingsGained = Math.round(details.originalAmount * 0.4) + details.usedPoints;

    const currentPoints = currentUser ? (currentUser.points ?? userImpact.points ?? 0) : (userImpact.points ?? 0);
    const nextPoints = Math.max(0, currentPoints - details.usedPoints) + details.earnedPoints;

    const updatedImpact: UserImpact = {
      ...userImpact,
      name: currentUser?.name || details.name || userImpact.name,
      totalRescuedKg: Number((userImpact.totalRescuedKg + weightGained).toFixed(1)),
      totalCarbonSavedKg: Number((userImpact.totalCarbonSavedKg + carbonGained).toFixed(1)),
      pineTreesPlanted: Number((userImpact.pineTreesPlanted + treesGained).toFixed(1)),
      moneySavedKrw: userImpact.moneySavedKrw + savingsGained,
      rescuedMissionsCount: userImpact.rescuedMissionsCount + 1,
      points: nextPoints
    };

    setUserImpact(updatedImpact);
    setCurrentLiveKg(prev => prev + Math.round(weightGained));

    // Compute updated Badges unlock conditions synchronously so they can be persisted
    const nextBadges = badges.map(b => {
      // 1st mission unlocks '새싹 구출대원'
      if (b.id === 'badge-seed' && updatedImpact.rescuedMissionsCount >= 1) {
        return {
          ...b,
          unlocked: true,
          progress: 100,
          unlockedDate: b.unlockedDate || new Date().toISOString().split('T')[0].replace(/-/g, '.')
        };
      }
      // 10kg unlocks '열정의 당근 기사'
      if (b.id === 'badge-carrot-knight') {
        const prog = Math.min(Math.round((updatedImpact.totalRescuedKg / 10) * 100), 100);
        return {
          ...b,
          unlocked: prog >= 100,
          progress: prog,
          unlockedDate: prog >= 100 ? (b.unlockedDate || new Date().toISOString().split('T')[0].replace(/-/g, '.')) : undefined
        };
      }
      // 3 trees unlocks '숲을 가꾸는 손길'
      if (b.id === 'badge-forest-keeper') {
        const prog = Math.min(Math.round((updatedImpact.pineTreesPlanted / 3) * 100), 100);
        return {
          ...b,
          unlocked: prog >= 100,
          progress: prog,
          unlockedDate: prog >= 100 ? (b.unlockedDate || new Date().toISOString().split('T')[0].replace(/-/g, '.')) : undefined
        };
      }
      // 30kg unlocks '대지의 수호자'
      if (b.id === 'badge-earth-guardian') {
        const prog = Math.min(Math.round((updatedImpact.totalRescuedKg / 30) * 100), 100);
        return {
          ...b,
          unlocked: prog >= 100,
          progress: prog,
          unlockedDate: prog >= 100 ? (b.unlockedDate || new Date().toISOString().split('T')[0].replace(/-/g, '.')) : undefined
        };
      }
      return b;
    });
    setBadges(nextBadges);

    if (currentUser) {
      persistUserRecord({
        ...currentUser,
        points: nextPoints,
        impact: updatedImpact,
        badges: nextBadges
      });
    }

    if (updatedImpact.rescuedMissionsCount === 1) {
      setToastMessage(`🎉 첫 구출 성공! [🌱 새싹 구출대원] 칭호 해금 & ${details.earnedPoints.toLocaleString()}P 적립!`);
      setTimeout(() => setToastMessage(null), 4000);
    } else if (details.earnedPoints > 0) {
      setToastMessage(`🪙 결제 완료! 결제 금액의 1%(+${details.earnedPoints.toLocaleString()}P)가 적립되었습니다.`);
      setTimeout(() => setToastMessage(null), 4000);
    }

    // Record last rescue data & clear cart
    setLastRescueData({
      name: details.name,
      weight: weightGained,
      amount: details.amount,
      usedPoints: details.usedPoints,
      earnedPoints: details.earnedPoints
    });
    setCartItems([]);

    // Open certificate modal
    setIsCertificateOpen(true);
  };

  // Recipe Operations
  const handleLikeRecipe = (recipeId: string, delta: number = 1) => {
    setRecipes(prev =>
      prev.map(r => (r.id === recipeId ? { ...r, likes: Math.max(0, r.likes + delta) } : r))
    );
  };

  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes(prev => [newRecipe, ...prev]);
    setToastMessage('✨ 나만의 구출 레시피가 성공적으로 등록되었습니다!');
    setTimeout(() => setToastMessage(null), 3500);

    const nextBadges = badges.map(b => {
      if (b.id === 'badge-zero-waste') {
        return {
          ...b,
          unlocked: true,
          progress: 100,
          unlockedDate: b.unlockedDate || new Date().toISOString().split('T')[0].replace(/-/g, '.')
        };
      }
      return b;
    });
    setBadges(nextBadges);

    if (currentUser) {
      persistUserRecord({
        ...currentUser,
        badges: nextBadges
      });
    }
  };

  const handleEquipTitle = (newTitle: string) => {
    const nextImpact = { ...userImpact, title: newTitle };
    setUserImpact(nextImpact);
    if (currentUser) {
      persistUserRecord({
        ...currentUser,
        title: newTitle,
        impact: nextImpact
      });
    }
  };

  const totalTrainCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const switchTab = (tab: NavTabType) => {
    if (tab === 'impact' && !currentUser) {
      setIsAuthOpen(true);
      setToastMessage('🔒 내 정보는 구출대원 로그인 후 이용하실 수 있습니다.');
      setTimeout(() => setToastMessage(null), 3500);
      return;
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F4E6] text-[#3E2723] flex flex-col font-sans selection:bg-[#388E3C] selection:text-white relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#3E2723] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 text-xs sm:text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <span>✨</span>
          <span>{toastMessage}</span>
          <button 
            onClick={() => setToastMessage(null)}
            className="ml-2 text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* 1. Header Navigation */}
      <Header
        currentTab={currentTab}
        onSelectTab={switchTab}
        trainItemCount={totalTrainCount}
        onOpenTrain={() => setIsTrainOpen(true)}
        onOpenImpact={() => switchTab('impact')}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        userImpact={userImpact}
        currentUser={currentUser}
      />

      <main className="flex-1">
        
        {/* VIEW A: HOME TAB */}
        {currentTab === 'home' && (
          <div className="animate-in fade-in duration-200">
            {/* Hero Section with Interactive 2D Characters */}
            <HeroSection
              items={items}
              rescuedItemIds={cartItems.map(c => c.item.id)}
              onRescueItem={(item) => {
                handleAddToCart(item, 1);
              }}
              onCancelRescueItem={(itemId) => {
                handleRemoveItem(itemId);
              }}
              onExploreWeekly={() => switchTab('weekly')}
              onNavigateTab={(tab) => switchTab(tab)}
            />

            {/* Live Impact Gauge Bar */}
            <LiveImpactBanner
              currentKg={currentLiveKg}
              targetKg={2000}
            />

            {/* Hub Fast Jump Cards: Direct Click to View */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="text-xs font-bold text-[#E64A19] block mb-1">
                  서비스 한눈에 보기
                </span>
                <h3 className="text-2xl sm:text-3xl font-display text-[#3E2723] break-keep">
                  원하시는 서비스를 바로 둘러보세요
                </h3>
                <p className="text-xs sm:text-sm text-[#6D4C41] mt-1.5 break-keep leading-relaxed max-w-md mx-auto">
                  클릭하시면 해당 화면으로 즉시 이동하여 편리하게 이용하실 수 있습니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Hub Card 1: Weekly */}
                <div 
                  onClick={() => switchTab('weekly')}
                  className="bento-card bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#E6DCC3] hover:border-[#E64A19] cursor-pointer flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                      🚨
                    </div>
                    <h4 className="font-sans font-bold text-lg text-[#3E2723] mb-1.5 break-keep">
                      이주의 못난이 품목
                    </h4>
                    <p className="text-xs text-[#6D4C41] leading-relaxed break-keep">
                      우박 맞은 안동 사과, 제주 노지 감귤, 해남 꿀고구마 등 최대 45% 할인된 신선 농산물 둘러보기
                    </p>
                  </div>
                  <div className="pt-4 mt-3 border-t border-[#E6DCC3]/60 flex items-center justify-between text-xs font-bold text-[#E64A19]">
                    <span>품목 보러가기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Hub Card 2: Subscription */}
                <div 
                  onClick={() => switchTab('subscription')}
                  className="bento-card bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#E6DCC3] hover:border-[#388E3C] cursor-pointer flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                      📦
                    </div>
                    <h4 className="font-sans font-bold text-lg text-[#3E2723] mb-1.5 break-keep">
                      맞춤 구출 박스 선택
                    </h4>
                    <p className="text-xs text-[#6D4C41] leading-relaxed break-keep">
                      가구원 수에 맞는 박스 선택 및 원치 않는 채소 최대 2개 제외 설정하기
                    </p>
                  </div>
                  <div className="pt-4 mt-3 border-t border-[#E6DCC3]/60 flex items-center justify-between text-xs font-bold text-[#2E7D32]">
                    <span>박스 설정하기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Hub Card 3: Recipes */}
                <div 
                  onClick={() => switchTab('recipes')}
                  className="bento-card bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#E6DCC3] hover:border-[#5D4037] cursor-pointer flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                      🍽️
                    </div>
                    <h4 className="font-sans font-bold text-lg text-[#3E2723] mb-1.5 break-keep">
                      구출 레시피 & 생생 후기
                    </h4>
                    <p className="text-xs text-[#6D4C41] leading-relaxed break-keep">
                      당근 카레, 감자 샐러드 등 대원들의 실제 요리 비법과 나만의 레시피 공유
                    </p>
                  </div>
                  <div className="pt-4 mt-3 border-t border-[#E6DCC3]/60 flex items-center justify-between text-xs font-bold text-[#5D4037]">
                    <span>레시피 보러가기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Hub Card 4: Impact Dashboard */}
                <div 
                  onClick={() => switchTab('impact')}
                  className="bento-card bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#E6DCC3] hover:border-[#E64A19] cursor-pointer flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                      🌲
                    </div>
                    <h4 className="font-sans font-bold text-lg text-[#3E2723] mb-1.5 break-keep">
                      내 정보
                    </h4>
                    <p className="text-xs text-[#6D4C41] leading-relaxed break-keep">
                      구출한 누적 무게와 소나무 숲 시각화, 그리고 칭호 장착 시스템
                    </p>
                  </div>
                  <div className="pt-4 mt-3 border-t border-[#E6DCC3]/60 flex items-center justify-between text-xs font-bold text-[#2E7D32]">
                    <span>내 정보 보기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* VIEW B: WEEKLY PICK TAB */}
        {currentTab === 'weekly' && (
          <div className="animate-in fade-in duration-200">
            <WeeklyPickSection
              items={items}
              onSelectItem={(item) => setSelectedItemForDetail(item)}
              onAddToCart={(item) => {
                handleAddToCart(item, 1);
                setIsTrainOpen(true);
              }}
            />
          </div>
        )}

        {/* VIEW C: SUBSCRIPTION TAB */}
        {currentTab === 'subscription' && (
          <div className="animate-in fade-in duration-200">
            <SubscriptionSection
              onSubscribe={handleSubscribe}
            />
          </div>
        )}

        {/* VIEW D: RECIPES TAB */}
        {currentTab === 'recipes' && (
          <div className="animate-in fade-in duration-200">
            <CommunityRecipeSection
              recipes={recipes}
              onOpenAddModal={() => {
                if (!currentUser) {
                  setIsAuthOpen(true);
                  setToastMessage('🔒 나만의 구출 레시피 공유는 구출대원 로그인 후 이용하실 수 있습니다.');
                  setTimeout(() => setToastMessage(null), 3500);
                  return;
                }
                setIsAddRecipeOpen(true);
              }}
              onLikeRecipe={handleLikeRecipe}
            />
          </div>
        )}

        {/* VIEW E: IMPACT TAB */}
        {currentTab === 'impact' && (
          <div className="animate-in fade-in duration-200">
            <ImpactSection
              userImpact={userImpact}
              badges={badges}
              currentUser={currentUser}
              onEquipTitle={handleEquipTitle}
              onOpenAuth={() => setIsAuthOpen(true)}
              onOpenEditProfile={() => setIsEditProfileOpen(true)}
              onLogout={handleLogout}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer onNavigateTab={switchTab} />

      {/* Floating Train Shortcut Button for Mobile/Desktop */}
      {totalTrainCount > 0 && !isTrainOpen && (
        <aside aria-label="구출대 열차 바로가기" className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsTrainOpen(true)}
            className="flex items-center gap-3 bg-[#E64A19] hover:bg-[#FF7043] text-white px-5 py-3.5 rounded-full shadow-2xl font-sans font-bold text-base border-2 border-white/60 btn-rescue animate-bounce-slow cursor-pointer"
          >
            <span className="text-2xl animate-wiggle">🚂</span>
            <span>구출대 열차</span>
            <span className="bg-white text-[#E64A19] text-xs font-bold font-sans px-2 py-0.5 rounded-full">
              {totalTrainCount}개
            </span>
          </button>
        </aside>
      )}

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => {
          setIsAuthOpen(false);
          setPendingCheckoutAfterLogin(false);
        }}
        onLoginSuccess={handleLoginSuccess}
      />

      <ItemDetailModal
        item={selectedItemForDetail}
        onClose={() => setSelectedItemForDetail(null)}
        onAddToCart={(item, qty) => {
          handleAddToCart(item, qty);
          setIsTrainOpen(true);
        }}
      />

      <RescueTrainDrawer
        isOpen={isTrainOpen}
        onClose={() => setIsTrainOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onStartCheckout={handleStartCheckout}
        onGoRescue={() => switchTab('weekly')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currentUser={currentUser}
        availablePoints={currentUser ? (currentUser.points ?? userImpact.points ?? 0) : (userImpact.points ?? 0)}
        onCompleteRescue={handleCompleteRescue}
      />

      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        onGoToDashboard={() => {
          setIsCertificateOpen(false);
          switchTab('impact');
        }}
        rescueData={lastRescueData}
      />

      <ImpactDashboardModal
        isOpen={isImpactOpen}
        onClose={() => setIsImpactOpen(false)}
        userImpact={userImpact}
        badges={badges}
        currentUser={currentUser}
        onEquipTitle={handleEquipTitle}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenEditProfile={() => setIsEditProfileOpen(true)}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        currentUser={currentUser}
        onUpdateProfile={handleUpdateProfile}
      />

      <AddRecipeModal
        isOpen={isAddRecipeOpen}
        onClose={() => setIsAddRecipeOpen(false)}
        onAddRecipe={handleAddRecipe}
        userTitle={userImpact.title}
        currentUser={currentUser}
      />

    </div>
  );
}
