/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhaleCard from './components/WhaleCard';
import WhaleModal from './components/WhaleModal';
import SizeComparator from './components/SizeComparator';
import EcosystemQuiz from './components/EcosystemQuiz';
import MyBookmarks from './components/MyBookmarks';
import SubscriptionModal from './components/SubscriptionModal';
import { WHALES } from './data';
import { Whale } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Waterplay, Droplet, Activity, LifeBuoy, Heart, Search, HelpCircle, ArrowRight, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'species' | 'comparator' | 'quiz' | 'bookmarks'>('species');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWhale, setSelectedWhale] = useState<Whale | null>(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  
  const speciesSectionRef = useRef<HTMLDivElement>(null);

  // Sync bookmarks key-values with client LocalStorage securely
  useEffect(() => {
    const cached = localStorage.getItem('cetacea_bookmarks');
    if (cached) {
      try {
        setBookmarkedIds(JSON.parse(cached));
      } catch (err) {
        console.error('Failed to parse bookmarks from storage', err);
      }
    }
  }, []);

  const handleToggleBookmark = (id: string) => {
    let updated: string[];
    if (bookmarkedIds.includes(id)) {
      updated = bookmarkedIds.filter((item) => item !== id);
    } else {
      updated = [...bookmarkedIds, id];
    }
    setBookmarkedIds(updated);
    localStorage.setItem('cetacea_bookmarks', JSON.stringify(updated));
  };

  const scrollToSpecies = () => {
    setActiveTab('species');
    setTimeout(() => {
      speciesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (activeTab !== 'species' && query.trim() !== '') {
      setActiveTab('species');
    }
  };

  // Filter whales matching the ongoing search query
  const filteredWhales = WHALES.filter((whale) => {
    const val = searchQuery.toLowerCase().trim();
    if (!val) return true;
    return (
      whale.nameKo.toLowerCase().includes(val) ||
      whale.nameEn.toLowerCase().includes(val) ||
      whale.shortDesc.toLowerCase().includes(val) ||
      whale.scientificName.toLowerCase().includes(val)
    );
  });

  const largeWhales = filteredWhales.filter((w) => w.category === 'large');
  const mediumWhales = filteredWhales.filter((w) => w.category === 'medium');
  const smallWhales = filteredWhales.filter((w) => w.category === 'small');

  return (
    <div className="bg-[#f0faff] min-h-screen text-[#191c21] font-sans antialiased flex flex-col justify-between">
      
      {/* Sticky Main Header Navigation */}
      <Navigation
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        bookmarkCount={bookmarkedIds.length}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'species') {
            setTimeout(() => {
              speciesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
          } else {
            window.scrollTo({ top: 350, behavior: 'smooth' });
          }
        }}
      />

      {/* Main Container bodies */}
      <main className="flex-1 pb-16">
        
        {/* Full Interactive Hero Billboard */}
        <Hero onExploreClick={scrollToSpecies} />

        {/* Tab contents / Inner Dynamic App Layout Wrapper */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          
          <AnimatePresence mode="wait">
            
            {/* 1. Primary Tab: Species Dictionary */}
            {activeTab === 'species' && (
              <motion.div
                key="species-dictionary"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                ref={speciesSectionRef}
                className="space-y-16 scroll-mt-24"
              >
                
                {/* Search query feedback, info helper bar */}
                {searchQuery && (
                  <div className="bg-sky-50 border border-secondary/25 p-4 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary">
                      검색어 &ldquo;<strong className="text-coral">{searchQuery}</strong>&rdquo; 필터 적용 결과: 총 {filteredWhales.length}마리 고래 발견
                    </span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-[#FF7F50] hover:underline font-bold"
                    >
                      검색 초기화
                    </button>
                  </div>
                )}

                {filteredWhales.length === 0 && (
                  <div className="bg-white rounded-2xl border border-secondary/15 p-12 text-center max-w-md mx-auto ambient-shadow">
                    <div className="p-3 bg-rose-50 rounded-full inline-block text-rose-500 mb-3">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif text-lg font-bold text-primary mb-1">검색 결과가 없습니다</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                      검색하신 고래 이름이나 세부 정보를 찾을 수 없습니다. 철자를 확인하거나 아래 다른 명칭을 검색해 보세요 (예: 혹등고래, 범고래 등).
                    </p>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="bg-primary hover:bg-[#002e5c] text-white text-xs px-4 py-2 rounded-lg font-bold"
                    >
                      전체 고래 보기
                    </button>
                  </div>
                )}

                {/* CATEGORY 1: Large Whales */}
                {largeWhales.length > 0 && (
                  <section className="space-y-6">
                    <div className="flex items-center space-x-2 border-b border-[#00658d]/30 pb-3">
                      <Droplet className="w-5 h-5 text-[#00658d] fill-[#00658d]" />
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary flex items-baseline gap-2">
                        대형 고래
                        <span className="text-xs md:text-sm text-[#00658d] font-sans font-normal">(Large - over 15m)</span>
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {largeWhales.map((whale) => (
                        <WhaleCard
                          key={whale.id}
                          whale={whale}
                          onOpenDetails={setSelectedWhale}
                          isBookmarked={bookmarkedIds.includes(whale.id)}
                          onToggleBookmark={handleToggleBookmark}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* CATEGORY 2: Medium Whales */}
                {mediumWhales.length > 0 && (
                  <section className="space-y-6">
                    <div className="flex items-center space-x-2 border-b border-[#00658d]/30 pb-3">
                      <Activity className="w-5 h-5 text-[#00658d]" />
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary flex items-baseline gap-2">
                        중형 고래
                        <span className="text-xs md:text-sm text-[#00658d] font-sans font-normal">(Medium - 5m to 15m)</span>
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {mediumWhales.map((whale) => (
                        <div key={whale.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-secondary/15 hover:border-secondary/40 transition-shadow duration-300 flex flex-col md:flex-row group">
                          {/* Image split panel */}
                          <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
                            <img
                              src={whale.image}
                              alt={whale.nameKo}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-[#e6f5ff] text-secondary font-semibold text-[10px] px-3 py-1 rounded-full border border-secondary/20 shadow">
                              중형
                            </div>
                          </div>
                          {/* Details split panel */}
                          <div className="p-6 md:w-1/2 flex flex-col justify-between">
                            <div>
                              <div className="flex items-baseline justify-between mb-0.5">
                                <h3 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                                  {whale.nameKo}
                                </h3>
                                <span className="text-[10px] font-semibold text-secondary font-mono">{whale.maxLength}m limit</span>
                              </div>
                              <span className="text-xs text-on-surface-variant font-medium block mb-3">{whale.nameEn}</span>
                              <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-4">
                                {whale.longDesc}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => setSelectedWhale(whale)}
                                className="flex-1 flex items-center justify-between py-2.5 px-4 rounded-xl border border-secondary/20 hover:border-coral hover:bg-coral/5 text-xs text-secondary hover:text-coral font-bold transition-all cursor-pointer"
                              >
                                <span>상세 정보 탐방</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleToggleBookmark(whale.id)}
                                className={`p-2.5 rounded-xl border shadow-sm transition-all cursor-pointer ${
                                  bookmarkedIds.includes(whale.id)
                                    ? 'bg-rose-500 text-white border-rose-500'
                                    : 'bg-white hover:bg-slate-50 text-secondary border-secondary/20 hover:text-rose-500'
                                }`}
                                title="즐겨찾기"
                              >
                                <Heart className={`w-3.5 h-3.5 ${bookmarkedIds.includes(whale.id) ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* CATEGORY 3: Small Whales */}
                {smallWhales.length > 0 && (
                  <section className="space-y-6">
                    <div className="flex items-center space-x-2 border-b border-[#00658d]/30 pb-3">
                      <LifeBuoy className="w-5 h-5 text-[#00658d]" />
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary flex items-baseline gap-2">
                        소형 고래 및 돌고래류
                        <span className="text-xs md:text-sm text-[#00658d] font-sans font-normal">(Small - under 5m)</span>
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {smallWhales.map((whale) => (
                        <div key={whale.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-secondary/15 hover:border-secondary/40 transition-shadow p-3 duration-300">
                          <div className="relative h-64 overflow-hidden rounded-xl">
                            <img
                              src={whale.image}
                              alt={whale.nameKo}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <button
                              onClick={() => handleToggleBookmark(whale.id)}
                              className={`absolute top-3 right-3 p-2 rounded-full border shadow backdrop-blur-sm transition-all cursor-pointer ${
                                bookmarkedIds.includes(whale.id)
                                  ? 'bg-rose-500 text-white border-rose-500'
                                  : 'bg-white/90 hover:bg-white text-secondary border-secondary/15 hover:text-rose-500'
                              }`}
                            >
                              <Heart className={`w-3.5 h-3.5 ${bookmarkedIds.includes(whale.id) ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                          <div className="p-4 flex flex-col justify-between">
                            <div className="mb-4">
                              <div className="flex items-baseline justify-between mb-1">
                                <h3 className="font-serif text-lg font-bold text-primary">
                                  {whale.nameKo} <span className="font-sans text-xs text-on-surface-variant block font-semibold md:inline-block md:ml-1">({whale.nameEn})</span>
                                </h3>
                                <span className="text-[10px] font-mono font-bold text-secondary bg-sky-50 px-2 py-0.5 rounded border border-secondary/10">소형</span>
                              </div>
                              <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                                {whale.longDesc}
                              </p>
                            </div>
                            <button
                              onClick={() => setSelectedWhale(whale)}
                              className="w-full flex items-center justify-between text-xs py-2 px-4 rounded-xl border border-secondary/20 hover:border-coral hover:bg-coral/5 text-secondary hover:text-coral font-bold transition-all cursor-pointer"
                            >
                              <span>생태 도감 열기</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              </motion.div>
            )}

            {/* 2. Secondary Tab: Interactive Physical Comparator Tool */}
            {activeTab === 'comparator' && (
              <motion.div
                key="scale-comparator-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <SizeComparator />
              </motion.div>
            )}

            {/* 3. Tertiary Tab: Biological Quiz challenge */}
            {activeTab === 'quiz' && (
              <motion.div
                key="biological-quiz-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <EcosystemQuiz />
              </motion.div>
            )}

            {/* 4. Quaternary Tab: Curated Bookmarks list */}
            {activeTab === 'bookmarks' && (
              <motion.div
                key="my-bookmarks-library"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <MyBookmarks
                  bookmarkedIds={bookmarkedIds}
                  onOpenDetails={setSelectedWhale}
                  onToggleBookmark={handleToggleBookmark}
                />
              </motion.div>
            )}

          </AnimatePresence>

          {/* Infographic block of Whales (replicated exactly from original mockup) */}
          <section className="bg-[#e6f5ff] rounded-2xl p-8 border border-[#00658d]/20 ambient-shadow">
            <h2 className="font-serif text-2xl md:text-3xl text-primary mb-10 text-center font-bold">
              고래의 주요 특징 (Key Characteristics of Whales)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Characteristic 1 */}
              <div className="flex flex-col items-center text-center space-y-4 p-5 bg-white/50 rounded-xl border border-secondary/5 shadow-sm">
                <div className="w-14 h-14 bg-[#d6e3ff] rounded-full flex items-center justify-center mb-1 shadow-sm border border-[#00658d]/10">
                  <Droplet className="w-6 h-6 text-primary fill-primary/20" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary">포유류 (Mammals)</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  고래는 물고기와 달리 아가미가 아닌 폐로 호흡하며, 새끼를 낳아 따뜻한 젖을 먹여 키우는 온혈 포유동물입니다.
                </p>
              </div>

              {/* Characteristic 2 */}
              <div className="flex flex-col items-center text-center space-y-4 p-5 bg-white/50 rounded-xl border border-secondary/5 shadow-sm">
                <div className="w-14 h-14 bg-[#d6e3ff] rounded-full flex items-center justify-center mb-1 shadow-sm border border-[#00658d]/10">
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary">초음파 대화 (Echolocation)</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  빛이 통하지 않는 극단의 심해에서도 정교한 초음파(클릭음)를 방출하고 되돌아오는 신호를 해석해 눈처럼 지형을 통찰합니다.
                </p>
              </div>

              {/* Characteristic 3 */}
              <div className="flex flex-col items-center text-center space-y-4 p-5 bg-white/50 rounded-xl border border-secondary/5 shadow-sm">
                <div className="w-14 h-14 bg-[#d6e3ff] rounded-full flex items-center justify-center mb-1 shadow-sm border border-[#00658d]/10">
                  <LifeBuoy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary">긴 수명 (Longevity)</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  수많은 종들이 전방 수십 년에서 최고 100년 이상, 북극고래의 경우 200년 가까이 평화롭게 생존하는 위대한 생명력을 지녔습니다.
                </p>
              </div>

            </div>
          </section>

        </div>
      </main>

      {/* Footer (Replicated from original design parameters) */}
      <footer className="bg-white border-t border-[#00658d]/20 mt-16 select-none">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 py-8 w-full max-w-7xl mx-auto space-y-4 md:space-y-0">
          <div className="font-serif text-xl font-black text-primary">
            CETACEA
          </div>
          <div className="text-xs text-secondary text-center md:text-left font-medium">
            &copy; 2026 CETACEA Marine Research Institute. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a className="text-on-surface-variant font-medium text-xs hover:text-[#00509d] underline transition-all" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant font-medium text-xs hover:text-[#00509d] underline transition-all" href="#">Terms of Service</a>
            <a className="text-on-surface-variant font-medium text-xs hover:text-[#00509d] underline transition-all" href="#">Contact</a>
            <a className="text-on-surface-variant font-medium text-xs hover:text-[#00509d] underline transition-all" href="#">Data Access</a>
          </div>
        </div>
      </footer>

      {/* Shared Modals Portal Overlay lists */}
      <AnimatePresence>
        
        {/* Dynamic Details Modal overlay */}
        {selectedWhale && (
          <WhaleModal
            whale={selectedWhale}
            onClose={() => setSelectedWhale(null)}
            isBookmarked={bookmarkedIds.includes(selectedWhale.id)}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {/* Global Action Support Newsletter Modal */}
        <SubscriptionModal
          isOpen={isJoinModalOpen}
          onClose={() => setIsJoinModalOpen(false)}
        />

      </AnimatePresence>

    </div>
  );
}

