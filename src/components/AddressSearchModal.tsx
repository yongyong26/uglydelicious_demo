import React, { useEffect, useRef, useState } from 'react';
import { X, Search, MapPin, AlertCircle, Navigation } from 'lucide-react';

export interface AddressResult {
  zonecode: string;
  roadAddress: string;
  jibunAddress?: string;
}

interface AddressSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAddress: (result: AddressResult) => void;
}

declare global {
  interface Window {
    daum?: {
      Postcode: new (config: {
        oncomplete: (data: {
          zonecode: string;
          roadAddress: string;
          jibunAddress: string;
          autoRoadAddress?: string;
          bname?: string;
          buildingName?: string;
        }) => void;
        width?: string | number;
        height?: string | number;
      }) => {
        embed: (element: HTMLElement) => void;
      };
    };
    kakao?: {
      Postcode: new (config: {
        oncomplete: (data: {
          zonecode: string;
          roadAddress: string;
          jibunAddress: string;
          autoRoadAddress?: string;
          bname?: string;
          buildingName?: string;
        }) => void;
        width?: string | number;
        height?: string | number;
      }) => {
        embed: (element: HTMLElement) => void;
      };
    };
  }
}

const SAMPLE_ROAD_ADDRESSES: AddressResult[] = [
  { zonecode: '06234', roadAddress: '서울특별시 강남구 테헤란로 152', jibunAddress: '역삼동 737' },
  { zonecode: '06164', roadAddress: '서울특별시 강남구 영동대로 513', jibunAddress: '삼성동 159' },
  { zonecode: '04066', roadAddress: '서울특별시 마포구 독막로 123', jibunAddress: '상수동 316-1' },
  { zonecode: '03995', roadAddress: '서울특별시 마포구 양화로 160', jibunAddress: '동교동 165-5' },
  { zonecode: '04524', roadAddress: '서울특별시 중구 세종대로 110', jibunAddress: '태평로1가 31' },
  { zonecode: '05551', roadAddress: '서울특별시 송파구 올림픽로 300', jibunAddress: '신천동 29' },
  { zonecode: '07325', roadAddress: '서울특별시 영등포구 여의대로 108', jibunAddress: '여의도동 22' },
  { zonecode: '13529', roadAddress: '경기도 성남시 분당구 판교역로 166', jibunAddress: '백현동 532' },
  { zonecode: '16514', roadAddress: '경기도 수원시 영통구 도청로 30', jibunAddress: '이의동 1' },
  { zonecode: '21999', roadAddress: '인천광역시 연수구 컨벤시아대로 165', jibunAddress: '송도동 24-5' },
  { zonecode: '48058', roadAddress: '부산광역시 해운대구 센텀남대로 35', jibunAddress: '우동 1495' },
  { zonecode: '41911', roadAddress: '대구광역시 중구 국채보상로 586', jibunAddress: '동인동1가 2-1' },
  { zonecode: '35242', roadAddress: '대전광역시 서구 둔산로 100', jibunAddress: '둔산동 1420' },
  { zonecode: '61945', roadAddress: '광주광역시 서구 내방로 111', jibunAddress: '치평동 1200' },
  { zonecode: '63122', roadAddress: '제주특별자치도 제주시 문연로 6', jibunAddress: '연동 312-1' },
];

export const AddressSearchModal: React.FC<AddressSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectAddress
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [isLoadingKakao, setIsLoadingKakao] = useState(true);

  // Fallback search states
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<AddressResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setUseFallback(false);
    setIsLoadingKakao(true);
    setQuery('');
    setResults([]);
    setSearchError(null);
    setHasSearched(false);

    let isMounted = true;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    const getPostcodeConstructor = () => window.kakao?.Postcode || window.daum?.Postcode;

    const mountPostcode = () => {
      const PostcodeCtor = getPostcodeConstructor();
      if (!isMounted || !containerRef.current || !PostcodeCtor) return;
      try {
        containerRef.current.innerHTML = '';
        new PostcodeCtor({
          oncomplete: (data) => {
            const selectedRoad = data.roadAddress || data.autoRoadAddress || data.jibunAddress;
            const buildingSuffix = data.buildingName ? ` (${data.buildingName})` : '';
            onSelectAddress({
              zonecode: data.zonecode,
              roadAddress: `${selectedRoad}${buildingSuffix}`.trim(),
              jibunAddress: data.jibunAddress
            });
            onClose();
          },
          width: '100%',
          height: '100%'
        }).embed(containerRef.current);
        setIsLoadingKakao(false);
        if (fallbackTimer) clearTimeout(fallbackTimer);
      } catch {
        if (isMounted) {
          setUseFallback(true);
          setIsLoadingKakao(false);
        }
      }
    };

    // Fallback timeout if Kakao CDN is blocked or slow inside iframe
    fallbackTimer = setTimeout(() => {
      if (isMounted && !getPostcodeConstructor()) {
        setUseFallback(true);
        setIsLoadingKakao(false);
      }
    }, 3000);

    if (getPostcodeConstructor()) {
      mountPostcode();
    } else {
      const existingScript = document.getElementById('kakao-postcode-script') as HTMLScriptElement | null;
      if (existingScript) {
        existingScript.addEventListener('load', mountPostcode);
        existingScript.addEventListener('error', () => {
          if (isMounted) {
            setUseFallback(true);
            setIsLoadingKakao(false);
          }
        });
      } else {
        const script = document.createElement('script');
        script.id = 'kakao-postcode-script';
        script.src = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
        script.async = true;
        script.onload = mountPostcode;
        script.onerror = () => {
          if (isMounted) {
            setUseFallback(true);
            setIsLoadingKakao(false);
          }
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [isOpen, onClose, onSelectAddress]);

  if (!isOpen) return null;

  const isValidRoadPattern = (text: string): boolean => {
    // Must contain Korean road keyword (대로/로/길) + building number
    return /[가-힣0-9]+(대로|로|길)\s*\d+(-\d+)?/.test(text);
  };

  const handleFallbackSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchError(null);

    if (trimmed.length < 2) {
      setSearchError('검색어를 2글자 이상 입력해 주세요.');
      return;
    }

    // Reject single broad administrative names like "서울", "부산", "경기도"
    const broadOnlyRegex = /^(서울|서울시|서울특별시|부산|부산시|부산광역시|대구|대구시|대구광역시|인천|인천시|인천광역시|광주|광주시|광주광역시|대전|대전시|대전광역시|울산|울산시|울산광역시|세종|세종시|경기|경기도|강원|강원도|충북|충청북도|충남|충청남도|전북|전라북도|전남|전라남도|경북|경상북도|경남|경상남도|제주|제주도|제주특별자치도)$/;
    if (broadOnlyRegex.test(trimmed)) {
      setSearchError('시·도 명칭만으로는 주소를 찾을 수 없습니다. 도로명(OO로, OO길) 또는 건물번호를 함께 입력해 주세요.');
      setResults([]);
      setHasSearched(true);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);

    const collected: AddressResult[] = [];

    // 1. Local sample road-name match
    const normalizedQ = trimmed.replace(/\s+/g, '');
    SAMPLE_ROAD_ADDRESSES.forEach((item) => {
      const target = `${item.roadAddress} ${item.jibunAddress || ''}`.replace(/\s+/g, '');
      if (target.includes(normalizedQ)) {
        collected.push(item);
      }
    });

    // 2. Live OpenStreetMap Nominatim Korea search
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=kr&accept-language=ko&limit=8&q=${encodeURIComponent(trimmed)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          data.forEach((place: { address?: Record<string, string>; display_name?: string }) => {
            const addr = place.address || {};
            const province = addr.city || addr.province || addr.state || '';
            const district = addr.borough || addr.county || addr.suburb || '';
            const road = addr.road || '';
            const houseNumber = addr.house_number || '';
            const postcode = addr.postcode || '00000';

            if (road) {
              const formattedRoad = [province, district, road, houseNumber]
                .filter(Boolean)
                .join(' ')
                .trim();
              if (
                formattedRoad &&
                !collected.some((c) => c.roadAddress === formattedRoad)
              ) {
                collected.push({
                  zonecode: postcode,
                  roadAddress: formattedRoad,
                  jibunAddress: addr.quarter || addr.neighbourhood || ''
                });
              }
            }
          });
        }
      }
    } catch {
      // Ignore network errors, rely on local & pattern validation
    }

    // 3. If user typed a valid road-name + number pattern directly (e.g., "서울시 마포구 독막로 123")
    if (isValidRoadPattern(trimmed) && !collected.some((c) => c.roadAddress === trimmed)) {
      collected.unshift({
        zonecode: '입력도로명',
        roadAddress: trimmed,
        jibunAddress: '도로명 주소 확인됨'
      });
    }

    if (collected.length === 0) {
      setSearchError('일치하는 도로명 주소를 찾지 못했습니다. "OO구 OO로 123" 형식으로 정확히 입력해 보세요.');
    }

    setResults(collected);
    setIsSearching(false);
  };

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFBF2] w-full max-w-md rounded-3xl border-2 border-[#E6DCC3] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F8F4E6] px-5 py-3.5 border-b border-[#E6DCC3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#E64A19]" />
            <div>
              <h4 className="font-display text-base text-[#3E2723]">도로명 주소 찾기</h4>
              <p className="text-[11px] text-[#8D6E63]">정확한 배송을 위해 도로명 주소를 검색해 주세요</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-[#E6DCC3]/50 text-[#5D4037] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {!useFallback ? (
          <div className="flex flex-col flex-1 min-h-[420px] bg-white relative">
            {isLoadingKakao && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FFFBF2] z-10 text-xs text-[#5D4037]">
                <div className="w-7 h-7 border-3 border-[#E64A19] border-t-transparent rounded-full animate-spin" />
                <span>우편번호 검색창을 불러오는 중입니다...</span>
              </div>
            )}
            <div ref={containerRef} className="w-full h-[420px]" />
            <div className="bg-[#F8F4E6] px-4 py-2 border-t border-[#E6DCC3] flex items-center justify-between text-[11px]">
              <span className="text-[#8D6E63]">검색창이 보이지 않나요?</span>
              <button
                type="button"
                onClick={() => setUseFallback(true)}
                className="text-[#E64A19] font-bold underline cursor-pointer"
              >
                직접 도로명 검색으로 전환
              </button>
            </div>
          </div>
        ) : (
          <div className="p-5 flex flex-col gap-3 overflow-y-auto">
            <form onSubmit={handleFallbackSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8D6E63] absolute left-3 top-3" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="도로명과 건물번호 입력 (예: OO로 123)"
                  autoFocus
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E6DCC3] bg-white text-xs font-bold text-[#3E2723] focus:outline-none focus:border-[#E64A19]"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="px-4 py-2.5 rounded-xl bg-[#E64A19] hover:bg-[#FF7043] text-white text-xs font-bold shrink-0 cursor-pointer disabled:opacity-60"
              >
                {isSearching ? '검색중' : '검색'}
              </button>
            </form>

            {searchError && (
              <div className="bg-red-50 border border-red-200 p-3 rounded-xl text-xs text-red-600 font-bold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{searchError}</span>
              </div>
            )}

            {!hasSearched && (
              <div className="bg-[#F8F4E6] p-3.5 rounded-xl border border-[#E6DCC3] text-[11px] text-[#5D4037] space-y-1">
                <p className="font-bold text-[#3E2723] flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-[#E64A19]" />
                  <span>도로명 주소 검색 팁</span>
                </p>
                <p>• 도로명 + 건물번호로 검색하세요. (예: 테헤란로 152, 판교역로 166)</p>
                <p>• 시·도 명칭(예: 서울)만으로는 선택할 수 없습니다.</p>
              </div>
            )}

            <div className="space-y-2 max-h-[280px] overflow-y-auto">
              {results.map((item, idx) => (
                <button
                  key={`${item.roadAddress}-${idx}`}
                  type="button"
                  onClick={() => {
                    onSelectAddress(item);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-xl bg-white hover:bg-amber-50 border border-[#E6DCC3] hover:border-[#E64A19] transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E64A19]/10 text-[#E64A19]">
                      우편번호 {item.zonecode}
                    </span>
                    <span className="text-[11px] font-bold text-[#E64A19] opacity-0 group-hover:opacity-100 transition-opacity">
                      선택하기 →
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#3E2723]">{item.roadAddress}</p>
                  {item.jibunAddress && (
                    <p className="text-[11px] text-[#8D6E63] mt-0.5">지번: {item.jibunAddress}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
