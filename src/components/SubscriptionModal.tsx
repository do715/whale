/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Sparkles, Check, CheckCircle2 } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubscriptionModal({ isOpen, onClose }: SubscriptionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !agreed) return;

    // Simulate persistent local session save or registration
    setSubmitted(true);
    setTimeout(() => {
      // Clear values on final submission
      setName('');
      setEmail('');
      setAgreed(false);
    }, 2000);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleReset}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-secondary/15 z-10 p-6 md:p-8"
      >
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-all p-1 hover:bg-slate-50 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="sign-up-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-6">
                <div className="inline-flex p-3 rounded-full bg-sky-50 border border-sky-100 mb-3 text-secondary">
                  <Mail className="w-6 h-6 text-coral" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary">CETACEA 멤버십 가입</h3>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                  고래 연구와 해양 생태계 보존 활동을 지지하고 최신 소식을 받아보세요.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="user-name" className="block text-xs font-bold text-secondary mb-1.5 uppercase">이름 (Name)</label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs px-4 py-3 rounded-xl border border-secondary/20 focus:border-coral focus:ring-1 focus:ring-coral/30 outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="user-email" className="block text-xs font-bold text-secondary mb-1.5 uppercase">이메일 주소 (Email)</label>
                  <input
                    id="user-email"
                    type="email"
                    required
                    placeholder="cetacea@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs px-4 py-3 rounded-xl border border-secondary/20 focus:border-coral focus:ring-1 focus:ring-coral/30 outline-none transition-all"
                  />
                </div>

                {/* Receive newsletter check? */}
                <div className="flex items-start space-x-2.5 pt-1.5">
                  <input
                    id="newsletter-chk"
                    type="checkbox"
                    checked={newsletter}
                    onChange={(e) => setNewsletter(e.target.checked)}
                    className="w-4 h-4 text-[#FF7F50] border-secondary/20 rounded focus:ring-coral cursor-pointer mt-0.5"
                  />
                  <label htmlFor="newsletter-chk" className="text-xs text-on-surface-variant leading-tight cursor-pointer">
                    매월 발행되는 <strong>고래 뉴스레터 및 탐사 보고서</strong>를 수신하는 데 동의합니다. (무료)
                  </label>
                </div>

                {/* Explicit Consent Required check */}
                <div className="flex items-start space-x-2.5 bg-sky-50/50 p-3 rounded-xl border border-secondary/5 mt-2">
                  <input
                    id="agreed-chk"
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 text-[#FF7F50] border-secondary/20 rounded focus:ring-coral cursor-pointer mt-0.5"
                  />
                  <label htmlFor="agreed-chk" className="text-[11px] text-on-surface-variant leading-snug cursor-pointer font-medium">
                    개인정보 수집 및 동의, 비영리 학술 연구 지원 규약을 준수하고 지지하는 데 절대 찬성합니다. (필수)
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={!name.trim() || !email.trim() || !agreed}
                  className="w-full bg-[#FF7F50] hover:bg-opacity-90 disabled:opacity-50 text-white font-semibold text-xs py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98] mt-3 cursor-pointer"
                >
                  보존 멤버십 가입 신청하기
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="sign-up-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-6 flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">신청 완료!</h3>
              <p className="text-sm font-semibold text-secondary mt-1">{name}님, 환영합니다!</p>
              
              <div className="bg-sky-50 rounded-xl p-4 text-xs text-on-surface-variant max-w-sm mt-5 leading-relaxed">
                <span className="font-bold text-primary block mb-1">📬 멤버십 가입 증서 메일 발송</span>
                기독하신 주소 <strong className="text-secondary">{email}</strong>(으)로 디지털 가입 축하 증서 및 첫 고래 레터를 즉시 편송해 드렸습니다. 고래 보존에 첫걸음을 힘차게 떼어 주셔서 대단히 감사합니다.
              </div>

              <button
                onClick={handleReset}
                className="w-full bg-primary hover:bg-[#002750] text-white font-bold text-xs py-3 rounded-xl transition-all mt-6 shadow cursor-pointer"
              >
                도감으로 돌아가기
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
