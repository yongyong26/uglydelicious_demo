import React, { useState, useEffect } from 'react';
import { X, ChefHat, Plus, Trash2, Clock, Sparkles } from 'lucide-react';
import { Recipe, UserProfile } from '../types';

interface AddRecipeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRecipe: (newRecipe: Recipe) => void;
  userTitle: string;
  currentUser: UserProfile | null;
}

export const AddRecipeModal: React.FC<AddRecipeModalProps> = ({
  isOpen,
  onClose,
  onAddRecipe,
  userTitle,
  currentUser
}) => {
  const [title, setTitle] = useState('');
  const [veggieName, setVeggieName] = useState('제주 두 다리 당근');
  const [difficulty, setDifficulty] = useState<'쉬움' | '보통' | '요리왕'>('쉬움');

  // Prep time: freely editable string allowing both minutes and hours
  const [prepTime, setPrepTime] = useState('20분');

  // Detailed cooking recipe fields
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState<string[]>([
    '',
    '',
    ''
  ]);
  const [tipDescription, setTipDescription] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setVeggieName('제주 두 다리 당근');
      setDifficulty('쉬움');
      setPrepTime('20분');
      setIngredients('');
      setSteps(['', '', '']);
      setTipDescription('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStepChange = (index: number, value: string) => {
    const updated = [...steps];
    updated[index] = value;
    setSteps(updated);
  };

  const handleAddStep = () => {
    setSteps([...steps, '']);
  };

  const handleRemoveStep = (index: number) => {
    if (steps.length <= 1) return;
    setSteps(steps.filter((_, i) => i !== index));
  };

  const handleQuickTimeSelect = (val: string) => {
    setPrepTime(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const filteredSteps = steps.map(s => s.trim()).filter(Boolean);
    const finalSteps = filteredSteps.length > 0 
      ? filteredSteps 
      : ['못난이 채소를 깨끗이 손질하여 조리합니다.'];

    const authorName = currentUser?.name || '열정 구출대원';

    const recipe: Recipe = {
      id: `recipe-${Date.now()}`,
      title,
      author: `${authorName} 대원님`,
      authorBadge: userTitle || '🌱 새싹 구출대원',
      veggieName,
      veggieEmoji: veggieName.includes('당근')
        ? '🥕'
        : veggieName.includes('고구마')
        ? '🍠'
        : veggieName.includes('감자')
        ? '🥔'
        : veggieName.includes('사과')
        ? '🍎'
        : veggieName.includes('오이')
        ? '🥒'
        : veggieName.includes('파프리카')
        ? '🫑'
        : veggieName.includes('토마토')
        ? '🍅'
        : veggieName.includes('양파')
        ? '🧅'
        : veggieName.includes('배')
        ? '🍐'
        : veggieName.includes('감귤') || veggieName.includes('귤')
        ? '🍊'
        : veggieName.includes('버섯') || veggieName.includes('표고')
        ? '🍄'
        : '🎃',
      dishEmoji: '🍲',
      description: tipDescription || `${authorName} 대원님이 공유해주신 정성 가득한 구출 요리 레시피입니다.`,
      ingredients: ingredients.trim() || `${veggieName}, 기본 양념`,
      steps: finalSteps,
      prepTime: prepTime.trim() || '20분',
      difficulty,
      likes: 1,
      tags: ['나만의레시피', '구출요리', '제로웨이스트']
    };

    onAddRecipe(recipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="bg-[#FFFBF2] w-full max-w-xl rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden flex flex-col relative my-6 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F8F4E6] px-5 sm:px-6 py-4 border-b border-[#E6DCC3] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">👩‍🍳</span>
            <div>
              <h3 className="font-display text-lg text-[#3E2723]">
                나만의 구출 레시피 자랑하기
              </h3>
              <p className="text-[11px] text-[#8D6E63]">
                작성자: <span className="font-bold text-[#E64A19]">{currentUser?.name || '구출대원'}</span> ({userTitle || '새싹 구출대원'})
              </p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="p-1.5 rounded-full hover:bg-[#E6DCC3]/60 text-[#5D4037] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          {/* 1. 요리 이름 */}
          <div>
            <label className="text-xs font-bold text-[#5D4037] block mb-1.5">
              요리 이름 <span className="text-[#E64A19]">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 꼬부랑 오이 들기름 비빔밥, 2다리 당근 크림스프"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
            />
          </div>

          {/* 2. 구출한 채소 & 난이도 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1.5">
                구출한 못난이 채소 <span className="text-[#E64A19]">*</span>
              </label>
              <select
                value={veggieName}
                onChange={(e) => setVeggieName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
              >
                <option value="제주 두 다리 당근">제주 두 다리 당근 🥕</option>
                <option value="평창 주근깨 감자">평창 주근깨 감자 🥔</option>
                <option value="안동 우박 사과">안동 우박 사과 🍎</option>
                <option value="천안 꼬부랑 청오이">천안 꼬부랑 청오이 🥒</option>
                <option value="김제 꼬마 파프리카">김제 꼬마 파프리카 🫑</option>
                <option value="해남 미니 밤호박">해남 미니 밤호박 🎃</option>
                <option value="부여 완숙 못난이 토마토">부여 완숙 못난이 토마토 🍅</option>
                <option value="무안 알몸 양파">무안 알몸 양파 🧅</option>
                <option value="해남 꿀고구마">해남 꿀고구마 🍠</option>
                <option value="나주 신고배">나주 신고배 🍐</option>
                <option value="제주 노지 감귤">제주 노지 감귤 🍊</option>
                <option value="청양 생표고 버섯">청양 생표고 버섯 🍄</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#5D4037] block mb-1.5">
                난이도
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['쉬움', '보통', '요리왕'] as const).map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      difficulty === diff
                        ? 'bg-[#E64A19] text-white border-[#E64A19]'
                        : 'bg-white text-[#5D4037] border-[#E6DCC3] hover:bg-[#F8F4E6]'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. 조리 시간 (분/시간 자유 입력 및 원클릭 버튼) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-[#5D4037] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#E64A19]" />
                조리 시간 <span className="text-xs font-normal text-[#8D6E63]">('분' 또는 '시간' 단위 자유 입력 가능)</span>
              </label>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                required
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                placeholder="예: 20분, 45분, 1시간, 1시간 30분"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
              />
              <div className="flex items-center gap-1 shrink-0 overflow-x-auto pb-1 sm:pb-0">
                {['15분', '30분', '1시간', '1시간 30분'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handleQuickTimeSelect(time)}
                    className={`px-2.5 py-1.5 text-[11px] font-bold rounded-lg border transition-colors whitespace-nowrap ${
                      prepTime === time
                        ? 'bg-[#5D4037] text-white border-[#5D4037]'
                        : 'bg-white text-[#8D6E63] border-[#E6DCC3] hover:bg-[#F8F4E6]'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. 필요한 재료 목록 */}
          <div>
            <label className="text-xs font-bold text-[#5D4037] block mb-1.5">
              필요한 재료 및 분량 (주재료 & 양념/소스) <span className="text-[#E64A19]">*</span>
            </label>
            <textarea
              required
              rows={2}
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="예: 못난이 당근 2개, 양파 1개, 감자 1알, 고형 카레 1팩, 버터 1큰술, 물 650ml"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm text-[#3E2723] leading-relaxed focus:outline-none focus:border-[#E64A19]"
            />
          </div>

          {/* 5. 단계별 상세 조리 순서 (Step-by-step) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-[#5D4037] block">
                상세 조리 방법 (단계별 순서) <span className="text-[#E64A19]">*</span>
              </label>
              <button
                type="button"
                onClick={handleAddStep}
                className="text-xs font-bold text-[#E64A19] hover:text-[#D84315] flex items-center gap-1 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                단계 추가
              </button>
            </div>

            <div className="space-y-2">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#E64A19] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-2">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    required={idx === 0}
                    value={step}
                    onChange={(e) => handleStepChange(idx, e.target.value)}
                    placeholder={
                      idx === 0
                        ? "1단계: 못난이 채소를 깨끗이 세척하고 알맞은 크기로 썰어줍니다."
                        : idx === 1
                        ? "2단계: 팬에 기름이나 버터를 두르고 채소를 볶아줍니다."
                        : `${idx + 1}단계 조리 순서를 자세히 적어주세요.`
                    }
                    className="flex-1 px-3 py-2 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                  />
                  {steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(idx)}
                      className="p-2 text-[#A1887F] hover:text-red-500 rounded-lg transition-colors shrink-0"
                      title="이 단계 삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 6. 맛의 비결 및 요리 꿀팁 */}
          <div>
            <label className="text-xs font-bold text-[#5D4037] block mb-1.5">
              맛의 비결 & 못난이 채소 활용 꿀팁 <span className="text-xs font-normal text-[#8D6E63]">(선택)</span>
            </label>
            <textarea
              rows={2}
              value={tipDescription}
              onChange={(e) => setTipDescription(e.target.value)}
              placeholder="예: 갈라진 틈새 사이로 양념이 쏙 배어 더 맛있어요! 껍질째 조리하면 영양가가 풍부합니다."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs sm:text-sm text-[#3E2723] leading-relaxed focus:outline-none focus:border-[#E64A19]"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#E64A19] hover:bg-[#FF7043] text-white font-sans font-bold text-base shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
            >
              <ChefHat className="w-5 h-5 text-amber-300" />
              <span>식탁에 정성 레시피 공유하기 ✨</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
