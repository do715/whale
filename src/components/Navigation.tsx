/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Heart, Globe, Compass, Menu, X } from 'lucide-react';

interface NavigationProps {
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onOpenJoinModal: () => void;
  bookmarkCount: number;
  onSelectTab: (tab: 'species' | 'comparator' | 'quiz' | 'bookmarks') => void;
  activeTab: 'species' | 'comparator' | 'quiz' | 'bookmarks';
}

export default function Navigation({
  onSearchChange,
  searchQuery,
  onOpenJoinModal,
  bookmarkCount,
  onSelectTab,
  activeTab
}: NavigationProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  const navItems = [
    { id: 'species', label: '고래 도감' },
    { id: 'comparator', label: '크기 비교소' },
    { id: 'quiz', label: '지식 퀴즈' },
    { id: 'bookmarks', label: '내 도감 컬렉션' },
  ] as const;

  return (
    <header className="fixed z-40 bg-white/95 backdrop-blur-md top-0 left-0 right-0 border-b border-secondary/25 shadow-sm transition-all w-full select-none">
      <div className="flex justify-between items-center px-4 md:px-6 py-4 w-full max-w-7xl mx-auto">
        
        {/* Logo and Brand */}
        <div 
          onClick={() => { onSelectTab('species'); setShowMobileMenu(false); }}
          className="font-serif text-2xl font-black tracking-tight text-primary hover:text-secondary transition-colors cursor-pointer flex items-center space-x-1.5"
        >
          <Compass className="w-5 h-5 text-coral animate-spin-slow animate-pulse" />
          <span>CETACEA</span>
        </div>

        {/* Desktop Navigation Link Toggles */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`text-sm font-semibold tracking-wide transition-all pb-1 border-b-2 hover:text-coral cursor-pointer ${
                  isActive
                    ? 'border-coral text-coral font-bold'
                    : 'border-transparent text-on-surface-variant hover:border-coral/40'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'bookmarks' && bookmarkCount > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white leading-none">
                    {bookmarkCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Toolbar Accessories (Search, Action Call) */}
        <div className="flex items-center space-x-3.5">
          {/* Quick Search Slider */}
          <div className="relative flex items-center">
            {showSearchBar && (
              <input
                type="text"
                placeholder="고래 이름 검색..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="text-xs px-3 py-1.5 rounded-lg border border-secondary/25 outline-none focus:border-coral mr-2 w-32 md:w-44 transition-all"
              />
            )}
            <button
              onClick={() => {
                setShowSearchBar(!showSearchBar);
                if (showSearchBar) onSearchChange('');
              }}
              className="text-primary hover:text-coral transition-colors p-1"
              title="도감 실시간 검색"
            >
              {showSearchBar ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          </div>

          {/* Call-to-action Join button */}
          <button
            onClick={onOpenJoinModal}
            className="hidden sm:inline-block bg-[#FF7F50] text-[#ffffff] font-semibold text-xs px-5 py-2 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
          >
            Join Us
          </button>

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden text-primary hover:text-secondary p-1"
          >
            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu list */}
      {showMobileMenu && (
        <div className="md:hidden bg-white border-t border-secondary/15 py-3 px-4 space-y-2.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setShowMobileMenu(false);
                }}
                className={`w-full text-left text-sm font-semibold py-2 px-3 rounded-lg flex items-center justify-between ${
                  isActive 
                    ? 'bg-sky-50 text-coral font-bold' 
                    : 'text-on-surface-variant hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'bookmarks' && bookmarkCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white leading-none">
                    {bookmarkCount}
                  </span>
                )}
              </button>
            );
          })}
          <button
            onClick={() => {
              onOpenJoinModal();
              setShowMobileMenu(false);
            }}
            className="w-full bg-[#FF7F50] text-[#ffffff] font-bold text-xs py-2.5 rounded-lg text-center shadow-sm"
          >
            Join Us
          </button>
        </div>
      )}
    </header>
  );
}
