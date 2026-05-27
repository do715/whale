/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Whale } from '../types';
import { WHALES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeftRight, Check, RefreshCw } from 'lucide-react';

interface CompareItem {
  id: string;
  name: string;
  length: number; // in meters
  color: string;
  type: 'whale' | 'reference';
}

const REFERENCE_ITEMS: CompareItem[] = [
  { id: 'human', name: '사람 (Human)', length: 1.8, color: 'bg-amber-400 border-amber-600', type: 'reference' },
  { id: 'boat', name: '다이빙 요트 (Boat)', length: 8, color: 'bg-slate-400 border-slate-600', type: 'reference' },
  { id: 'bus', name: '스쿨 버스 (School Bus)', length: 12, color: 'bg-yellow-400 border-yellow-500', type: 'reference' },
];

export default function SizeComparator() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['human', 'blue-whale', 'orca', 'humpback-whale']);

  const allItems: CompareItem[] = [
    ...REFERENCE_ITEMS,
    ...WHALES.map((w) => ({
      id: w.id,
      name: `${w.nameKo} (${w.nameEn})`,
      length: w.maxLength,
      color: w.category === 'large' 
        ? 'bg-sky-600 border-sky-800' 
        : w.category === 'medium' 
        ? 'bg-blue-500 border-blue-700' 
        : 'bg-indigo-400 border-indigo-600',
      type: 'whale' as const
    }))
  ];

  const handleToggle = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleReset = () => {
    setSelectedIds(['human', 'blue-whale']);
  };

  const activeItems = allItems
    .filter((item) => selectedIds.includes(item.id))
    .sort((a, b) => b.length - a.length); // Desending order to see the largest first

  const maxLengthVal = Math.max(...activeItems.map(item => item.length), 30);

  return (
    <div id="size-comparator" className="bg-white rounded-2xl border border-secondary/15 p-6 md:p-8 ambient-shadow overflow-hidden scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 md:mb-8 pb-4 border-b border-secondary/10">
        <div>
          <div className="flex items-center space-x-2 text-secondary mb-1">
            <ArrowLeftRight className="w-5 h-5 text-coral" />
            <span className="font-semibold text-sm uppercase tracking-wider text-coral">시각 실험실</span>
          </div>
          <h3 className="font-serif text-3xl text-primary font-bold">실시간 크기 비교 스마트 자</h3>
          <p className="text-on-surface-variant text-sm mt-1">
            원하는 고래와 일상 사물을 클릭해 바다의 거인들이 얼마나 거대한지 시각적인 크기 비율로 비교해 보세요.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center justify-center space-x-2 self-start md:self-center stroke-1 font-semibold text-xs border border-secondary/20 hover:border-coral hover:text-coral transition-all px-4 py-2 rounded-lg"
          title="초기화"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>초기화</span>
        </button>
      </div>

      {/* Selection Grid */}
      <div className="mb-8">
        <span className="block text-xs font-bold text-secondary mb-3 uppercase tracking-wider">비교 선박 및 고래 선택:</span>
        <div className="flex flex-wrap gap-2">
          {allItems.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleToggle(item.id)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-sky-50/50 text-secondary border-secondary/20 hover:bg-sky-100/50'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5" />}
                <span>{item.name} ({item.length}m)</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Virtual Ruler Diagram Canvas */}
      <div className="bg-slate-900 rounded-xl p-6 relative overflow-hidden transition-all duration-300 min-h-[300px]">
        {/* Background depth waves pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e1e2e9_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        
        {/* Measurement Grid Lines */}
        <div className="absolute left-6 right-6 top-0 bottom-0 pointer-events-none flex justify-between z-0">
          {[0, 25, 50, 75, 100].map((percent) => (
            <div key={percent} className="h-full border-l border-white/5 relative flex flex-col justify-end pb-2">
              <span className="text-[10px] text-white/40 font-mono translate-x-1/2 block">
                {Math.round((percent / 100) * maxLengthVal)}m
              </span>
            </div>
          ))}
        </div>

        {/* Dynamic Scale Items */}
        <div className="space-y-5 relative z-10 select-none">
          <AnimatePresence mode="popLayout">
            {activeItems.map((item, index) => {
              const percentageWidth = (item.length / maxLengthVal) * 100;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                  className="flex flex-col space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-medium px-1">
                    <span className="text-slate-200 flex items-center space-x-1">
                      <span className={`w-2 h-2 rounded-full ${item.color.split(' ')[0]}`}></span>
                      <span>{item.name}</span>
                    </span>
                    <span className="text-slate-400 font-mono text-[11px] bg-slate-800/80 px-2 py-0.5 rounded border border-white/[0.04]">
                      {item.length} 미터
                    </span>
                  </div>

                  {/* Visual Bar representing length */}
                  <div className="w-full h-8 bg-slate-800/50 rounded-lg relative overflow-hidden border border-white/[0.03]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentageWidth}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full border-r-4 rounded-l-md flex items-center pl-3 relative overflow-hidden transition-colors ${item.color}`}
                    >
                      {/* Internal shadow texture or water ripple style */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                      
                      {/* Display length label inside bar if enough space */}
                      {percentageWidth > 15 && (
                        <span className="text-[11px] font-bold text-white relative z-10 tracking-tight drop-shadow-sm whitespace-nowrap">
                          {item.id === 'human' ? '👤 ' : item.type === 'reference' ? '🚢 ' : '🐋 '}
                          {item.length}m
                        </span>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Fun educational commentary on sizes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-secondary/10 bg-sky-50/40 p-4 rounded-xl text-xs text-on-surface-variant leading-relaxed">
        <div>
          <span className="font-bold text-primary block mb-1">상상 그 이상의 스케일:</span>
          가장 거대한 <strong className="text-secondary font-bold">대왕고래(30m)</strong>는 일반인 16명이 세로로 곧게 똑바로 어깨 위에 서 있는 높이보다도 깁니다. 아파트 10층 높이에 해당하지요!
        </div>
        <div>
          <span className="font-bold text-primary block mb-1">바다의 포식자 비례도:</span>
          엄청난 사냥 실력을 뽐내는 <strong className="text-secondary font-bold">범고래(8m)</strong> 역시 다이빙 요트 한 대만한 놀라운 몸길이를 자랑하며 인간에 비해 무척 우람합니다.
        </div>
      </div>
    </div>
  );
}
