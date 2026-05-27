/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { Award, CheckCircle, XCircle, AwardIcon, ArrowRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function EcosystemQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleOptionClick = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOpt(optionIdx);
    setIsAnswered(true);

    if (optionIdx === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  const getScoreRating = (finalScore: number) => {
    if (finalScore === QUIZ_QUESTIONS.length) {
      return { title: '👑 전지전능한 해양 생물 석학!', desc: '고래의 비밀을 완벽하게 파악하신 진정한 지식의 거인입니다.' };
    } else if (finalScore >= 2) {
      return { title: '🐬 노련한 고래 전문가', desc: '바다의 생태계에 상당한 깊이와 관심을 보유하고 계시군요!' };
    } else {
      return { title: '🐳 새싹 고래 탐험가', desc: '도감을 천천히 훑어보며 고래의 지식을 한 뼘 더 키워보세요!' };
    }
  };

  return (
    <div id="ecosystem-quiz" className="bg-sky-50 rounded-2xl border border-secondary/20 p-6 md:p-8 ambient-shadow scroll-mt-24">
      <div className="flex items-center space-x-2 text-secondary mb-3">
        <Award className="w-5 h-5 text-coral" />
        <span className="font-semibold text-sm uppercase tracking-wider text-coral">지식 도전 골든벨</span>
      </div>
      <h3 className="font-serif text-3xl text-primary font-bold mb-6">고래 상식 바다 퀴즈</h3>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl p-5 md:p-7 border border-secondary/10 shadow-sm"
          >
            <div className="flex justify-between items-center text-xs text-on-surface-variant font-semibold mb-4">
              <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                문제 {currentIdx + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-secondary">획득 점수: {score}점</span>
            </div>

            <h4 className="font-serif text-lg md:text-xl font-semibold text-on-surface mb-6 leading-relaxed">
              {currentQuestion.question}
            </h4>

            <div className="space-y-3">
              {currentQuestion.options.map((option, optIdx) => {
                let btnStyle = "border-secondary/15 hover:bg-sky-50/50";
                let icon = null;

                if (isAnswered) {
                  if (optIdx === currentQuestion.correctAnswerIndex) {
                    btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-800 font-medium";
                    icon = <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />;
                  } else if (optIdx === selectedOpt) {
                    btnStyle = "bg-rose-50 border-rose-400 text-rose-800";
                    icon = <XCircle className="w-4 h-4 text-rose-600 shrink-0" />;
                  } else {
                    btnStyle = "opacity-50 border-secondary/10 text-on-surface-variant";
                  }
                } else {
                  btnStyle = "border-secondary/15 hover:bg-sky-50/40 hover:border-secondary cursor-pointer";
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleOptionClick(optIdx)}
                    disabled={isAnswered}
                    className={`w-full flex items-center justify-between text-left px-5 py-3.5 rounded-lg border text-sm transition-all duration-200 outline-none ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 p-4 rounded-lg bg-secondary/5 border border-secondary/10 text-xs text-on-surface-variant leading-relaxed"
              >
                <span className="font-bold text-secondary block mb-1">정답 해설:</span>
                {currentQuestion.explanation}
              </motion.div>
            )}

            {/* Next buttons */}
            {isAnswered && (
              <div className="flex justify-end mt-6">
                <button
                  onClick={handleNext}
                  className="flex items-center space-x-1.5 bg-[#FF7F50] hover:bg-opacity-90 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-[#FF7F50]/40"
                >
                  <span>
                    {currentIdx === QUIZ_QUESTIONS.length - 1 ? '최종 결과 보기' : '다음 문제로'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white rounded-xl p-8 border border-secondary/10 shadow-sm flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-[#d6e3ff] rounded-full flex items-center justify-center mb-4 border border-[#00658d]/10">
              <AwardIcon className="w-8 h-8 text-primary" />
            </div>

            <h4 className="font-serif text-2xl font-bold text-primary mb-2">
              퀴즈 풀이 완료!
            </h4>
            <p className="text-secondary font-semibold text-lg mb-4">
              성적: {score} / {QUIZ_QUESTIONS.length} 문제 정답
            </p>

            <div className="bg-sky-50/50 border border-secondary/10 rounded-xl p-5 max-w-md w-full mb-6">
              <span className="text-xs font-bold text-coral block mb-1 uppercase tracking-wider">나의 타이틀 등급</span>
              <h5 className="font-serif text-lg font-bold text-primary mb-1">{getScoreRating(score).title}</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">{getScoreRating(score).desc}</p>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center space-x-1.5 border border-[#FF7F50] text-[#FF7F50] hover:bg-[#FF7F50]/5 font-semibold text-xs px-5 py-2.5 rounded-lg transition-all focus:ring-2 focus:ring-[#FF7F50]/20"
            >
              <RotateCcw className="w-4 h-4" />
              <span>처음부터 재도전하기</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
