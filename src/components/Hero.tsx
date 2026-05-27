/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HERO_IMAGE } from '../data';
import { motion } from 'motion/react';
import { Anchor, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden mb-16 select-none">
      {/* Background Visual parallax */}
      <div className="absolute inset-0 z-0">
        <img
          alt="바다의 거인들"
          className="w-full h-full object-cover object-center transform scale-105"
          src={HERO_IMAGE}
          referrerPolicy="no-referrer"
        />
        {/* Soft immersive dark underwater ambient gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-secondary/65"></div>
      </div>

      {/* Centered Floating Core Billboard */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', damping: 20 }}
          className="glass-panel p-8 md:p-12 rounded-2xl ambient-shadow border border-secondary/20 relative"
        >
          {/* Subtle accent badge */}
          <div className="inline-flex items-center space-x-1 mb-3.5 bg-sky-50/70 border border-secondary/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[#00658d] uppercase">
            <Anchor className="w-3.5 h-3.5 text-coral animate-bounce" />
            <span>Deep Ocean Exploration</span>
          </div>

          <h1 className="font-serif text-3xl md:text-5xl text-primary font-black tracking-tight leading-tight md:leading-snug">
            바다의 거인들: <br />크기별로 보는 고래의 세계
          </h1>
          
          <p className="text-sm md:text-base text-on-surface-variant font-medium mt-4 mb-8">
            신비롭고 웅장한 바다의 경이로움, 고래의 빛나는 생태 다양성을 한눈에 만나보세요.
          </p>

          <button
            onClick={onExploreClick}
            className="bg-[#FF7F50] text-[#ffffff] font-semibold text-xs py-3.5 px-10 rounded-xl hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg active:scale-95 duration-200 cursor-pointer"
          >
            탐험 시작하기
          </button>
        </motion.div>
      </div>
    </section>
  );
}
