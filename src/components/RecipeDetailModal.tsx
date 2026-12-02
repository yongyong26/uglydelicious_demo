import React, { useState, useEffect } from 'react';
import { X, Clock, ChefHat, Utensils, Heart, CheckCircle2, Sparkles } from 'lucide-react';
import { Recipe } from '../types';
import { VeggieVisual } from './VeggieVisual';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  isLiked: boolean;
  onClose: () => void;
  onToggleLike: (recipeId: string) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  isLiked,
  onClose,
  onToggleLike
}) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedSteps({});
  }, [recipe?.id]);

  if (!recipe) return null;

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const displayAuthor = recipe.author
    .replace(/\s*\(구출[^)]*\)/g, '')
    .replace(/\s*\([^)]*러\)/g, '')
    .trim();

  const displayIngredients =
    recipe.ingredients?.trim() ||
    `${recipe.veggieName} 적당량, 기본 양념(소금, 후추, 식용유 또는 참기름 등)`;

  const displaySteps: string[] =
    recipe.steps && recipe.steps.length > 0
      ? recipe.steps
      : [
          `${recipe.veggieName}의 겉면을 깨끗하게 씻고 흠집 부위만 가볍게 정리해 손질합니다.`,
          recipe.description?.trim()
            ? recipe.description.trim()
            : '먹기 좋은 크기로 썰어 팬이나 냄비에서 재료가 부드럽게 어우러지도록 조리합니다.',
          '접시에 정성껏 담아 따뜻할 때 맛있게 즐겨보세요.'
        ];

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFBF2] w-full max-w-2xl rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden flex flex-col relative my-6 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#F8F4E6] px-5 sm:px-7 py-4 border-b border-[#E6DCC3] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-white border border-[#E6DCC3] flex items-center justify-center text-lg">
              👩‍🍳
            </span>
            <div>
              <span className="font-bold text-xs sm:text-sm text-[#3E2723] block">
                {displayAuthor}
              </span>
              <span className="text-[11px] font-bold text-[#E64A19]">
                {recipe.authorBadge}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-[#E6DCC3] text-xs font-bold text-[#5D4037]">
              <VeggieVisual emoji={recipe.veggieEmoji} name={recipe.veggieName} className="w-4 h-4" />
              <span>{recipe.veggieName}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#E6DCC3]/70 text-[#5D4037] transition-colors cursor-pointer"
              aria-label="레시피 닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {/* Title & Meta */}
          <div className="flex items-start gap-4">
            <div className="text-5xl sm:text-6xl p-3 sm:p-4 rounded-2xl bg-[#F8F4E6] border border-[#E6DCC3] shrink-0">
              {recipe.dishEmoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="sm:hidden inline-flex items-center gap-1 bg-[#F8F4E6] px-2.5 py-0.5 rounded-full border border-[#E6DCC3] text-[11px] font-bold text-[#5D4037] mb-2">
                <VeggieVisual emoji={recipe.veggieEmoji} name={recipe.veggieName} className="w-3.5 h-3.5" />
                <span>{recipe.veggieName}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#3E2723] leading-snug break-keep">
                {recipe.title}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#8D6E63] mt-2 font-bold">
                <span className="flex items-center gap-1 text-[#E64A19]">
                  <Clock className="w-4 h-4" />
                  조리 시간: {recipe.prepTime}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <ChefHat className="w-4 h-4 text-[#5D4037]" />
                  난이도: {recipe.difficulty}
                </span>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F4E6] border border-[#E6DCC3]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#3E2723] mb-2">
              <Utensils className="w-4 h-4 text-[#E64A19]" />
              <span>필요한 재료 & 양념</span>
            </div>
            <p className="text-xs sm:text-sm text-[#5D4037] leading-relaxed break-keep">
              {displayIngredients}
            </p>
          </div>

          {/* Step-by-Step Instructions (Interactive checklist) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm sm:text-base font-bold text-[#3E2723] flex items-center gap-1.5">
                <span>🍳</span>
                <span>상세 조리 순서 (총 {displaySteps.length}단계)</span>
              </h4>
              <span className="text-[11px] font-bold text-[#8D6E63]">
                단계를 클릭하면 체크할 수 있어요 ({completedCount}/{displaySteps.length})
              </span>
            </div>

            <div className="space-y-2.5">
              {displaySteps.map((step, idx) => {
                const isDone = !!checkedSteps[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50/80 border-emerald-300 text-[#388E3C]'
                        : 'bg-white hover:bg-[#F8F4E6]/60 border-[#E6DCC3] text-[#3E2723]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isDone
                          ? 'bg-[#388E3C] text-white'
                          : 'bg-[#E64A19] text-white'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </span>
                    <span
                      className={`flex-1 text-xs sm:text-sm leading-relaxed break-keep ${
                        isDone ? 'line-through opacity-75' : ''
                      }`}
                    >
                      {step}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cooking Tip */}
          {recipe.description && (
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#E64A19] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-[#E64A19] block mb-1">
                  맛의 비결 & 못난이 활용 꿀팁
                </span>
                <p className="text-xs sm:text-sm text-[#5D4037] leading-relaxed break-keep">
                  {recipe.description}
                </p>
              </div>
            </div>
          )}

          {/* Tags */}
          {recipe.tags && recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {recipe.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs font-bold text-[#8D6E63] bg-white px-2.5 py-1 rounded-lg border border-[#E6DCC3]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Footer */}
        <div className="bg-[#F8F4E6] px-5 sm:px-7 py-4 border-t border-[#E6DCC3] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLike(recipe.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all active:scale-95 cursor-pointer ${
              isLiked
                ? 'bg-red-50 text-red-600 border-red-300 ring-2 ring-red-200/50 shadow-xs'
                : 'bg-white hover:bg-red-50 text-[#5D4037] hover:text-red-500 border-[#E6DCC3]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'
              }`}
            />
            <span>{isLiked ? '공감 완료' : '레시피 공감하기'}</span>
            <span className="font-sans">({recipe.likes})</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#3E2723] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
