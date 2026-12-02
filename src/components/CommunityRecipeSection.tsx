import React, { useState } from 'react';
import { Heart, Plus, Clock, AlertCircle, Utensils, ArrowRight } from 'lucide-react';
import { Recipe } from '../types';
import { RecipeDetailModal } from './RecipeDetailModal';
import { VeggieVisual } from './VeggieVisual';

interface CommunityRecipeSectionProps {
  recipes: Recipe[];
  onOpenAddModal: () => void;
  onLikeRecipe: (recipeId: string, delta?: number) => void;
}

export const CommunityRecipeSection: React.FC<CommunityRecipeSectionProps> = ({
  recipes,
  onOpenAddModal,
  onLikeRecipe
}) => {
  // Track which recipes the user has already liked (persisted in localStorage)
  const [likedRecipeIds, setLikedRecipeIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ud_liked_recipes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Currently opened recipe detail modal ID (looked up live so likes stay synced)
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const selectedRecipe = recipes.find((r) => r.id === selectedRecipeId) || null;

  // Notice message for a specific recipe when clicked
  const [noticeMessage, setNoticeMessage] = useState<{ id: string; text: string } | null>(null);

  const handleLikeClick = (recipeId: string) => {
    // If already liked: cancel the like (toggle off)
    if (likedRecipeIds[recipeId]) {
      const updated = { ...likedRecipeIds };
      delete updated[recipeId];
      setLikedRecipeIds(updated);
      try {
        localStorage.setItem('ud_liked_recipes', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }

      onLikeRecipe(recipeId, -1);

      setNoticeMessage({
        id: recipeId,
        text: '공감을 취소했습니다.'
      });
      setTimeout(() => {
        setNoticeMessage((prev) => (prev?.id === recipeId ? null : prev));
      }, 1800);
      return;
    }

    // First time liking this recipe: toggle on (+1)
    const updated = { ...likedRecipeIds, [recipeId]: true };
    setLikedRecipeIds(updated);
    try {
      localStorage.setItem('ud_liked_recipes', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    onLikeRecipe(recipeId, 1);

    // Show temporary feedback message
    setNoticeMessage({
      id: recipeId,
      text: '레시피에 공감(하트)을 남겼습니다! ❤️'
    });
    setTimeout(() => {
      setNoticeMessage((prev) => (prev?.id === recipeId ? null : prev));
    }, 2000);
  };

  // Category filter for diverse recipes
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: '전체 레시피' },
    { id: 'easy', label: '⚡ 초간단 뚝딱 (쉬움)' },
    { id: 'meal', label: '🍚 든든한 한 끼' },
    { id: 'dessert', label: '🍯 간식·디저트·브런치' },
    { id: 'healthy', label: '🥗 샐러드·비건·건강식' }
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'easy') return recipe.difficulty === '쉬움';
    if (selectedFilter === 'meal') {
      return ['🍛', '🍜', '🍳', '🍲', '🥢', '🥘'].includes(recipe.dishEmoji) ||
        recipe.tags.some(t => ['간단한끼', '10분요리', '양파스프', '따뜻한국물', '파티요리'].includes(t));
    }
    if (selectedFilter === 'dessert') {
      return ['🥪', '🥞', '🍯', '🍵', '🧀'].includes(recipe.dishEmoji) ||
        recipe.tags.some(t => ['브런치', '홈카페', '주말간식', '전통디저트'].includes(t));
    }
    if (selectedFilter === 'healthy') {
      return ['🥗', '🥢', '🧀'].includes(recipe.dishEmoji) ||
        recipe.tags.some(t => ['다이어트식단', '비건요리', '저속노화', '비타민C'].includes(t));
    }
    return true;
  });

  return (
    <section id="recipes" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-[#3E2723]">
              구출된 친구들의 식탁
            </h2>
            <p className="text-base sm:text-lg text-[#5D4037] mt-2 max-w-xl">
              모양은 달라도 솜씨와 정성이 더해져 가장 빛나는 한 끼가 되었습니다.<br className="hidden sm:inline" />
              카드를 클릭하면 필요한 재료와 단계별 상세 레시피를 확인하실 수 있어요.
            </p>
          </div>

          <button
            onClick={onOpenAddModal}
            className="self-start md:self-auto py-3.5 px-6 rounded-2xl bg-[#5D4037] hover:bg-[#3E2723] text-white font-sans font-bold text-sm sm:text-base flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-5 h-5 text-amber-300" />
            나만의 구출 레시피 자랑하기
          </button>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedFilter(opt.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedFilter === opt.id
                  ? 'bg-[#E64A19] text-white shadow-xs'
                  : 'bg-[#FFFBF2] text-[#5D4037] border border-[#E6DCC3] hover:border-[#E64A19]/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredRecipes.map((recipe) => {
            const isLiked = !!likedRecipeIds[recipe.id];
            const hasNotice = noticeMessage?.id === recipe.id;
            const stepCount = recipe.steps?.length || 0;

            return (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipeId(recipe.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedRecipeId(recipe.id);
                  }
                }}
                className="bento-card bg-[#FFFBF2] rounded-3xl border-2 border-[#E6DCC3] p-6 sm:p-7 flex flex-col justify-between hover:border-[#E64A19] hover:shadow-lg transition-all relative cursor-pointer group text-left"
              >
                <div>
                  {/* Header author line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DCC3]/60 pb-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#F8F4E6] flex items-center justify-center text-lg border border-[#E6DCC3] shrink-0">
                        👩‍🍳
                      </span>
                      <div className="min-w-0">
                        <span className="font-bold text-xs sm:text-sm text-[#3E2723] block truncate">
                          {recipe.author.replace(/\s*\(구출[^)]*\)/g, '').replace(/\s*\([^)]*러\)/g, '').trim()}
                        </span>
                        <span className="text-[10px] font-bold text-[#E64A19] block truncate">
                          {recipe.authorBadge}
                        </span>
                      </div>
                    </div>

                    {/* Veggie & Dish Icons */}
                    <div className="flex items-center gap-1.5 bg-[#F8F4E6] px-3 py-1 rounded-full border border-[#E6DCC3] text-xs font-bold text-[#5D4037] shrink-0 whitespace-nowrap">
                      <VeggieVisual emoji={recipe.veggieEmoji} name={recipe.veggieName} className="w-4 h-4" />
                      <span>{recipe.veggieName}</span>
                    </div>
                  </div>

                  {/* Recipe Main Title & Cooking info */}
                  <div className="flex items-start gap-3 my-2">
                    <span className="text-4xl p-2.5 rounded-2xl bg-[#F8F4E6] border border-[#E6DCC3] shrink-0 group-hover:scale-105 transition-transform">
                      {recipe.dishEmoji}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#3E2723] group-hover:text-[#E64A19] transition-colors">
                        {recipe.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-[#8D6E63] mt-1.5 font-bold">
                        <span className="flex items-center gap-1 text-[#E64A19]">
                          <Clock className="w-3.5 h-3.5" />
                          {recipe.prepTime}
                        </span>
                        <span>·</span>
                        <span>난이도: {recipe.difficulty}</span>
                        {stepCount > 0 && (
                          <>
                            <span>·</span>
                            <span>{stepCount}단계</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Ingredients Preview */}
                  {recipe.ingredients && (
                    <div className="mt-4 mb-3.5 p-3.5 rounded-2xl bg-[#F8F4E6] border border-[#E6DCC3]/80">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#5D4037] mb-1.5">
                        <Utensils className="w-3.5 h-3.5 text-[#E64A19]" />
                        <span>필요한 재료 & 양념</span>
                      </div>
                      <p className="text-xs text-[#6D4C41] leading-relaxed break-keep line-clamp-2">
                        {recipe.ingredients}
                      </p>
                    </div>
                  )}

                  {/* Step-by-Step Cooking Steps Preview (first 2 steps) */}
                  {recipe.steps && recipe.steps.length > 0 ? (
                    <div className="my-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#5D4037]">
                          상세 조리 순서 미리보기
                        </span>
                        <span className="text-[11px] font-bold text-[#E64A19] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                          전체 레시피 보기 <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {recipe.steps.slice(0, 2).map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-[#5D4037] leading-relaxed bg-white/70 p-2.5 rounded-xl border border-[#E6DCC3]/60">
                            <span className="w-4 h-4 rounded-full bg-[#E64A19] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="flex-1 break-keep line-clamp-2">{step}</span>
                          </div>
                        ))}
                        {recipe.steps.length > 2 && (
                          <div className="text-[11px] font-bold text-[#8D6E63] pl-1">
                            + 나머지 {recipe.steps.length - 2}단계 더 보기 (클릭)
                          </div>
                        )}
                      </div>
                    </div>
                  ) : null}

                  {/* Description / Cooking Tip */}
                  {recipe.description && (
                    <p className="text-xs sm:text-sm text-[#6D4C41] leading-relaxed my-3 bg-[#FFFBF2] p-2 rounded-xl line-clamp-2">
                      💡 {recipe.description}
                    </p>
                  )}
                </div>

                {/* Bottom Row: Tags & Heart Button + Warning Notice */}
                <div className="pt-3 border-t border-[#E6DCC3]/60 relative mt-3">
                  
                  {/* Floating Warning or Success Notice when clicked */}
                  {hasNotice && (
                    <div className={`mb-2 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150 ${
                      noticeMessage.text.includes('취소')
                        ? 'bg-stone-100 text-[#5D4037] border border-stone-300'
                        : 'bg-emerald-100 text-[#388E3C] border border-emerald-300'
                    }`}>
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{noticeMessage.text}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {recipe.tags.map((t, i) => (
                        <span key={i} className="text-[11px] font-bold text-[#8D6E63] bg-white px-2 py-0.5 rounded-md border border-[#E6DCC3]/60">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-[#E64A19] hidden sm:inline-flex items-center gap-1 group-hover:underline">
                        자세히 보기
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>

                      {/* Like Heart Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLikeClick(recipe.id);
                        }}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                          isLiked
                            ? 'bg-red-50 text-red-600 border-red-300 ring-2 ring-red-200/50 shadow-xs'
                            : 'bg-white hover:bg-red-50 text-[#5D4037] hover:text-red-500 border-[#E6DCC3]'
                        }`}
                        title={isLiked ? '공감 취소하기' : '이 레시피에 공감하기'}
                      >
                        <Heart 
                          className={`w-4 h-4 transition-transform ${
                            isLiked ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400 hover:text-red-500'
                          }`} 
                        />
                        <span>{recipe.likes}</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Detailed Recipe Modal */}
      <RecipeDetailModal
        recipe={selectedRecipe}
        isLiked={selectedRecipe ? !!likedRecipeIds[selectedRecipe.id] : false}
        onClose={() => setSelectedRecipeId(null)}
        onToggleLike={handleLikeClick}
      />
    </section>
  );
};
