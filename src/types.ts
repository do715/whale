/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type WhaleCategory = 'large' | 'medium' | 'small';

export interface Whale {
  id: string;
  nameKo: string;
  nameEn: string;
  category: WhaleCategory;
  image: string;
  shortDesc: string;
  longDesc: string;
  scientificName: string;
  sizeRange: string;
  avgWeight: string;
  lifespan: string;
  habitat: string;
  conservationStatus: string; // IUCN status
  diet: string;
  funFact: string;
  maxLength: number; // For interactive visual scaling (meter)
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}
