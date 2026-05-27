/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Whale } from '../types';
import { WHALES } from '../data';
import WhaleCard from './WhaleCard';
import { FolderHeart, Sparkles } from 'lucide-react';

interface MyBookmarksProps {
  bookmarkedIds: string[];
  onOpenDetails: (whale: Whale) => void;
  onToggleBookmark: (id: string) => void;
}

export default function MyBookmarks({ bookmarkedIds, onOpenDetails, onToggleBookmark }: MyBookmarksProps) {
  const bookmarkedWhales = WHALES.filter((w) => bookmarkedIds.includes(w.id));

  return (
    <div id="my-bookmarks" className="scroll-mt-24">
      <div className="flex items-center space-x-2 text-rose-500 mb-2">
        <FolderHeart className="w-5 h-5 text-rose-500" />
        <span className="font-bold text-xs uppercase tracking-wider text-rose-500">나의 생태 탐구함</span>
      </div>
      <h3 className="font-serif text-3xl font-bold text-primary mb-1">내 도감 컬렉션</h3>
      <p className="text-on-surface-variant text-sm mt-0.5 mb-8">
        관심 고래의 카드에서 즐겨찾기를 누른 소중한 고래들이 보관되는 내 소유의 학술 연구첩입니다.
      </p>

      {bookmarkedWhales.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedWhales.map((whale) => (
            <WhaleCard
              key={whale.id}
              whale={whale}
              onOpenDetails={onOpenDetails}
              isBookmarked={true}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="bg-sky-50/50 rounded-2xl border-2 border-dashed border-secondary/20 p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center mb-4">
            <FolderHeart className="w-6 h-6 text-rose-400" />
          </div>
          <h4 className="font-serif text-lg font-bold text-primary mb-1.5">아직 저장된 고래가 없습니다</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
            고래 도감을 둘러보는 중 하트 모양 버튼을 클릭하면 나만의 학술 도감 컬렉션에 등록되어 언제든 빠르게 열람하실 수 있어요.
          </p>
          <div className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-800 text-[10px] font-bold py-1.5 px-3 rounded-full border border-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>도감 탭에서 즐겨찾기를 등록해 보세요!</span>
          </div>
        </div>
      )}
    </div>
  );
}
