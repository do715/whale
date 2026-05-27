/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Whale } from '../types';
import { motion } from 'motion/react';
import { X, Heart, ShieldAlert, Navigation, Compass, Hourglass, Scale, Sparkles, BookOpen } from 'lucide-react';

interface WhaleModalProps {
  whale: Whale | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export default function WhaleModal({ whale, onClose, isBookmarked, onToggleBookmark }: WhaleModalProps) {
  if (!whale) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative bg-white w-full max-w-4xl max-h-[85vh] rounded-2xl shadow-2xl overflow-y-auto border border-secondary/10 flex flex-col md:flex-row z-10"
      >
        {/* Header Visual Image Section */}
        <div className="relative md:w-2/5 h-64 md:h-auto bg-slate-100 shrink-0">
          <img
            src={whale.image}
            alt={whale.nameKo}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950/40 via-transparent to-transparent"></div>
          
          {/* Tags */}
          <div className="absolute top-4 left-4 flex flex-col space-y-2 z-10">
            <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider text-white uppercase shadow-sm ${
              whale.category === 'large' 
                ? 'bg-sky-600/90' 
                : whale.category === 'medium' 
                ? 'bg-blue-500/90' 
                : 'bg-indigo-400/90'
            }`}>
              {whale.category === 'large' ? '대형' : whale.category === 'medium' ? '중형' : '소형'}
            </span>
          </div>

          {/* Mobile close button inside image panel */}
          <button
            onClick={onClose}
            className="md:hidden absolute top-4 right-4 bg-black/40 text-white rounded-full p-1.5 backdrop-blur-sm hover:bg-black/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details Specifications Panel */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            {/* Title Details Header */}
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest text-[#00658d] uppercase block">
                  {whale.scientificName}
                </span>
                <h3 className="font-serif text-3xl font-bold text-primary mt-0.5">
                  {whale.nameKo}
                </h3>
                <span className="text-sm font-semibold text-on-surface-variant block">
                  {whale.nameEn}
                </span>
              </div>
              
              {/* Desktop Close/Bookmark toolbar */}
              <div className="hidden md:flex items-center space-x-2">
                <button
                  onClick={() => onToggleBookmark(whale.id)}
                  className={`p-2 rounded-full border transition-all ${
                    isBookmarked 
                      ? 'bg-rose-50 border-rose-200 text-rose-500' 
                      : 'border-secondary/20 hover:border-rose-300 text-on-surface-variant hover:text-rose-500'
                  }`}
                  title={isBookmarked ? '즐겨찾기 해제' : '즐겨찾기 추가'}
                >
                  <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500' : ''}`} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full border border-secondary/20 text-on-surface-variant hover:border-secondary hover:text-primary transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* General biology info grids */}
            <div className="grid grid-cols-2 gap-4 my-6 bg-sky-50/50 p-4 rounded-xl border border-secondary/5">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100">
                  <Compass className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-medium">학명 / 종분류</span>
                  <span className="text-xs font-semibold font-mono text-primary truncate max-w-[120px] block">
                    {whale.scientificName}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-sky-50 border border-sky-100">
                  <Scale className="w-4 h-4 text-sky-600" />
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-medium">크기 및 몸무게</span>
                  <span className="text-xs font-semibold text-primary block">
                    {whale.sizeRange} / {whale.avgWeight}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-emerald-50 border border-emerald-100">
                  <Hourglass className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-medium">평균 기대 수명</span>
                  <span className="text-xs font-semibold text-primary block">
                    {whale.lifespan}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-rose-50 border border-rose-100">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-medium">보존 상태 (IUCN)</span>
                  <span className="text-xs font-semibold text-red-700 block text-ellipsis overflow-hidden whitespace-nowrap">
                    {whale.conservationStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Comprehensive details descriptors */}
            <div className="space-y-4">
              <div>
                <span className="flex items-center space-x-1 text-xs font-bold text-secondary uppercase tracking-wider mb-1">
                  <BookOpen className="w-3.5 h-3.5 mr-1" />
                  <span>진화 및 생태학적 특징</span>
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed font-normal">
                  {whale.longDesc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-3 border-t border-secondary/10">
                <div>
                  <span className="font-bold text-primary block mb-0.5">서식지 영토:</span>
                  <span className="text-on-surface-variant text-[11px] block text-ellipsis overflow-hidden whitespace-nowrap">{whale.habitat}</span>
                </div>
                <div>
                  <span className="font-bold text-primary block mb-0.5">선호 주식:</span>
                  <span className="text-on-surface-variant text-[11px] block text-ellipsis overflow-hidden whitespace-nowrap">{whale.diet}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive fun facts and bookmarks */}
          <div className="mt-8 pt-4 border-t border-secondary/10">
            <div className="bg-amber-50 rounded-lg p-3 border border-amber-200/50 flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block">알고 계셨나요? (Whale Trivia)</span>
                <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                  {whale.funFact}
                </p>
              </div>
            </div>

            {/* Mobile bookmark toolbar */}
            <div className="flex md:hidden items-center justify-between mt-4">
              <button
                onClick={() => onToggleBookmark(whale.id)}
                className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-lg font-semibold text-xs border mr-2 transition-all ${
                  isBookmarked
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-white border-secondary/20 text-on-surface-variant'
                }`}
              >
                <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
                <span>{isBookmarked ? '즐겨찾기 보존됨' : '도감에 등록하기'}</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 border border-secondary/20 text-on-surface-variant rounded-lg font-semibold text-xs text-center"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
