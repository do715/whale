/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Whale } from '../types';
import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';

interface WhaleCardProps {
  whale: Whale;
  onOpenDetails: (whale: Whale) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export default function WhaleCard({ whale, onOpenDetails, isBookmarked, onToggleBookmark }: WhaleCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-secondary/15 hover:border-secondary/40 transition-shadow duration-300 group flex flex-col justify-between"
    >
      <div className="relative h-64 overflow-hidden">
        {/* Main interactive whale landscape */}
        <img
          src={whale.image}
          alt={whale.nameKo}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

        {/* Categories indicator badge */}
        <div className="absolute top-4 left-4 flex space-x-1.5 z-10">
          <span className={`text-[10px] uppercase font-bold tracking-wider text-slate-900 bg-white/90 backdrop-blur-sm shadow shadow-black/5 px-2.5 py-1 rounded-full border border-secondary/10`}>
            {whale.category === 'large' ? '대형 고래' : whale.category === 'medium' ? '중형 고래' : '소형 고래 및 돌고래'}
          </span>
        </div>

        {/* Quick Save collection bookmarks button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(whale.id);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full border shadow backdrop-blur-sm transition-all focus:outline-none cursor-pointer ${
            isBookmarked
              ? 'bg-rose-500 text-white border-rose-500 hover:bg-rose-600'
              : 'bg-white/90 hover:bg-white text-secondary border-secondary/10 hover:text-rose-500'
          }`}
          title={isBookmarked ? '성역 즐겨찾기 해제' : '성역 즐겨찾기 보류'}
        >
          <Heart className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Description bodies and interactive buttons */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="mb-4">
          <div className="flex items-baseline justify-between">
            <h4 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors truncate">
              {whale.nameKo}
            </h4>
            <span className="text-[10px] font-semibold text-secondary font-mono tracking-widest pl-2">
              {whale.maxLength}m max
            </span>
          </div>
          <span className="text-xs text-on-surface-variant font-medium block mb-2">{whale.nameEn}</span>
          <p className="text-[13px] text-on-surface-variant line-clamp-2 leading-relaxed font-normal">
            {whale.shortDesc}
          </p>
        </div>

        <button
          onClick={() => onOpenDetails(whale)}
          className="w-full flex items-center justify-between text-left py-2.5 px-4 rounded-xl border border-secondary/20 hover:border-coral hover:bg-coral/5 text-xs text-secondary hover:text-coral font-bold transition-all group/btn cursor-pointer"
        >
          <span>생태학적 상세 혜택 탐방</span>
          <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
