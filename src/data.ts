/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Whale, QuizQuestion } from './types';

export const HERO_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuAmkE4YowCmF-IX4UAgAbyBv0A-jiCNsi7MqLc7S0HW4Tn-oRRXnQamVzNE6q1gA-hca9_NBsn2h7yjbpoBoHB_1TC7CDDa8SfYeffuSYnjzCyENPUGfbZW7Ubppsay9AovSvCEW4Qd9XVuMmqcaTYuUd8Poa9Frt4E8pgDiTgSrFXwbxEngrXdDLvmpiwj_n2KPW1bV4dOEWi9BTQ_a0-Fi32VQcizFvLMrx3yN-hpdhXCNj2Q28LW8cnhJ7JgM6m8mChEChRPBGQ";

export const WHALES: Whale[] = [
  {
    id: 'blue-whale',
    nameKo: '대왕고래',
    nameEn: 'Blue Whale',
    category: 'large',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPw2_c1db3_WCkxNMB19Ovsu1PzN950S4mrCAfTNwBElsBhdPveBCNAqWrlRMfByqHx1qnEvE6cQe9gISLOC5t_qA4DIO9CqZbSSuyzAbsaEEAHEHyIy_0fL70JcTJzfxuDBlw0qpLs4QKjQcvLbnoKCu5wx_8L5g4MupPBLt_Ri8ZaAwqjsdWKYSq2zWsj3HtCa2EIBCM0lHyVdmD8u-PnBcKLaOtAtj3WwXAwStomyP-xh-FtnRxQTNDDn9C5vdOHSph2980JnU',
    shortDesc: '지구상에서 가장 큰 동물.',
    longDesc: '대왕고래(흰긴수염고래)는 지구 역사상 존재했던 동물 중 가장 거대한 몸집을 자랑합니다. 그 심장 크기만 해도 소형 자동차만 하며, 혈관은 사람이 기어 다닐 수 있을 정도로 널찍합니다. 주로 미세한 크릴새우를 엄청난 양으로 걸러 먹으며 살아갑니다.',
    scientificName: 'Balaenoptera musculus',
    sizeRange: '24m ~ 30m',
    avgWeight: '150 ~ 190 톤',
    lifespan: '80 ~ 90 년',
    habitat: '전 세계의 모든 대양',
    conservationStatus: '멸종위기 (Endangered)',
    diet: '크릴 (Krill)',
    funFact: '대왕고래 한 마리가 소리 내는 음파는 수천 킬로미터 떨어진 동료에게까지 전해질 수 있을 만큼 강력합니다.',
    maxLength: 30
  },
  {
    id: 'fin-whale',
    nameKo: '긴수염고래',
    nameEn: 'Fin Whale',
    category: 'large',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzgQcwE3GISkf2Nn0biRc604mgSmKqEdO2RZjBFAmUBOvy-TSmgtbyNe3GiS15sDzXpcIchqqR-llK_JoIcCMBYIA_wek25t2N91ZfTnecVFGSY9GpVL9-46aR-0jv5h9ZJK3ZQs2kEXQ6yXzBYCWjudJgR1OfecD_rdebCXaQTbTS4MKytHfTwCAjm2tKsynagolvIOFmy8AG2k_LyesSt89_R9y4_YV5GRXLlvpxRuI9WaXJSbv3KiOO7ospr0zzDzREvBwEoQc',
    shortDesc: "\'바다의 그레이하운드\'라 불리는 빠른 속도.",
    longDesc: '긴수염고래는 세계에서 두 번째로 큰 고래입니다. 매우 날씬하고 유선형인 몸매 덕분에 시속 최대 40km가 넘는 엄청난 속도로 헤엄칠 수 있어 \'바다의 그레이하운드\'라는 별명을 가졌습니다.',
    scientificName: 'Balaenoptera physalus',
    sizeRange: '19m ~ 24m',
    avgWeight: '40 ~ 80 톤',
    lifespan: '80 ~ 90 년',
    habitat: '온대 및 한대 해역',
    conservationStatus: '취약종 (Vulnerable)',
    diet: '크릴, 작은 물고기, 오징어',
    funFact: '긴수염고래는 턱 아래쪽 오른쪽은 흰색, 왼쪽은 검은색 계열로 몸의 대칭이 비대칭적인 재미있는 색상 패턴을 가지고 주 먹이를 사냥할 때 이를 위장용으로 활용합니다.',
    maxLength: 24
  },
  {
    id: 'sperm-whale',
    nameKo: '향고래',
    nameEn: 'Sperm Whale',
    category: 'large',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYU9IuDNh4vfXfF7r6zCkyiU2DkwHICszpT4oDsrb8CKe8of7bcQXOPmftgk4wspdGW23Qnh4UgLSjiswma7JwxcDOr6OrAzkJ1SHeKjXsCtysbJGhPuwVSUL25PWZVaDWBrX6J_AC0jo2nRlPHq-v419hxnOYrftD9Z_YYX7Sid1iJrpuMG2lTmG-5sup6XuSI5W_O__sNYS3n4IaftPEztzuOfuwwHyInosc8YuKG322L-7haMcXsC5kRqp4v2ff7H0zjcmmdAM',
    shortDesc: '심해의 잠수왕.',
    longDesc: '향고래(향유고래)는 이빨고래류 중에서 가장 큰 종으로, 거대한 사각형 모양의 머리가 특징입니다. 머리 부분에는 고성능 음파 탐지 역할을 하는 향유(Spermaceti) 주머니가 있어 심해의 고압을 견디며 잠수할 때 보조 역할을 합니다. 대왕오징어를 먹기 위해 깊은 바닷속으로 잠수합니다.',
    scientificName: 'Physeter macrocephalus',
    sizeRange: '12m ~ 18m',
    avgWeight: '35 ~ 50 톤',
    lifespan: '60 ~ 70 년',
    habitat: '온대 및 열대 심해',
    conservationStatus: '취약종 (Vulnerable)',
    diet: '대왕오징어, 심해어',
    funFact: '향고래는 숨을 한 번 들이마시면 수심 2,000미터가 넘는 심해에서 1시간 이상 머무르며 거대한 대왕오징어와 치열투쟁 사투를 벌입니다.',
    maxLength: 18
  },
  {
    id: 'humpback-whale',
    nameKo: '혹등고래',
    nameEn: 'Humpback Whale',
    category: 'medium',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnDgetEmBJdh-kn5DpK4rdwxQs6XIXkWnjt2KgJ95vJiZbPG-E3nGoR1ocWFgwAsL9moVllJDA4exj78MJi3UQU50IH732HLOhcJaTzuWx8-ftJjruDU2GmkK7GZH6pDc6uvOkUig4ov_wOwrrosQA8WCmYGlpG5aTM9nUNcyl2rvjxX0O3L4WqPV6NlX8Qdr9l3HJggVLmQFUDyjFPPnpt6gsrCXvDyvTa66oxj7aX2nnskuPLPhoBUwPlu9x6NcQPE2ZUxDwKvY',
    shortDesc: '노래하는 바다의 예술가.',
    longDesc: '혹등고래는 긴 가슴지느러미와 물 밖으로 솟구쳐 오르는 화려한 공중 도약(브리칭) 행동으로 널리 사랑받는 고래입니다. 수컷 혹등고래들이 수십 분씩 이어 부르는 "고래의 노래"는 매우 정교하고 정서적인 화음을 지니고 있습니다.',
    scientificName: 'Megaptera novaeangliae',
    sizeRange: '13m ~ 16m',
    avgWeight: '25 ~ 35 톤',
    lifespan: '45 ~ 50 년',
    habitat: '전 세계 연안 및 원양',
    conservationStatus: '관심대상 (Least Concern)',
    diet: '크릴, 작은 어류 학군',
    funFact: '혹등고래는 먹이를 사냥할 때 여러 마리가 협력하여 나선형으로 공기방울 벽을 만들어 정교한 원형 그물망을 구현한 뒤, 몰려든 물고기를 한 번에 먹는 \'버블넷 피딩\' 기술을 씁니다.',
    maxLength: 15
  },
  {
    id: 'minke-whale',
    nameKo: '민크고래',
    nameEn: 'Minke Whale',
    category: 'medium',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgT4OQzh65nIUo_AjwlJx40F1Wf9QhhQxRvzudsgHrrfjylH3Gy3ODKL79qzFwoBbRIdfeJPzR6laWXv8THMDCCVG1d4sKaep_hjOi49K7oXzMkN5XtR5ZghaG_rL4coCtLtmyPsWrhnAMqxEIoV7saKqR1zUKc74tkTkm-z8cFcmoc68VtgxWONxmfs49q06lK3L_ig7KfwDPOqJikzCmmwrBuZ484Z9Tt0HnV2GHAfhujEaKS7YATsOBtlmMSEOOqLQCrVwiNtA',
    shortDesc: '가장 개체수가 많은 수염고래.',
    longDesc: '민크고래는 수염고래류 중 상대적으로 아담하고 날씬한 몸을 가졌습니다. 전세계에 넓게 분포하고 있으며, 호기심이 은근히 많아 배가 지나갈 때 가까이 접근하기도 합니다.',
    scientificName: 'Balaenoptera acutorostrata',
    sizeRange: '7m ~ 10m',
    avgWeight: '6 ~ 10 톤',
    lifespan: '30 ~ 50 년',
    habitat: '한대부터 열대 해역까지 광범위 분포',
    conservationStatus: '관심대상 (Least Concern)',
    diet: '크릴, 정어리, 청어',
    funFact: '가슴지느러미에 뚜렷한 흰색 띠가 세련되게 장식되어 있는 것이 대표적인 외관 동정 포인트입니다.',
    maxLength: 10
  },
  {
    id: 'orca',
    nameKo: '범고래',
    nameEn: 'Orca',
    category: 'small',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhU2hvy1uh2R03kDa7d9DL1g2wtBnPkbeflGmAi-pMafQ_YHUISPwzefx-YnzKoJfrgwu2NvSRIAz4rxEad0Wn9cKSGanKBqrT-oFHihouuWNw3KTFrqREB2Rzq7Hy-z7ej6IOiaSS-SYS7gZzls15ndiW4Q3ndfjP4-OJiixKv_SorfDbBXEFh84f_1es9fbWX1c042DyO3SFpa-JQqeDwFckxXkQDSzy2yYxvOEwUkLDbxl8EVYZaXsnWO4Is07PZMQilC1SrtU',
    shortDesc: '지능적이고 강력한 사회적 동물.',
    longDesc: '범고래(킬러웨일)는 바다의 최상위 포식자로, 아주 정교한 사회적 구조와 정교한 사냥 전술을 공유합니다. 패밀리 그룹 단위로 거주하며, 각 지역별 무리마다 고유한 언어 악센트(Dialects)와 문화적 사냥 방식을 전수합니다.',
    scientificName: 'Orcinus orca',
    sizeRange: '6m ~ 8m',
    avgWeight: '3 ~ 6 톤',
    lifespan: '50 ~ 80 년',
    habitat: '전 세계 해양 (특히 찬 한 바다)',
    conservationStatus: '정보부족 (Data Deficient)',
    diet: '어류, 물개, 펭귄, 다른 고래류',
    funFact: '범고래는 지구상의 모든 고래들 중 지능이 가장 뛰어난 무리 중 하나로, 해변가로 슬라이딩해 올라와 물개를 사냥하거나 파도를 인위적으로 만들어 얼음 위 펭귄을 떨어트리는 수준 높은 협동 전술을 씁니다.',
    maxLength: 8
  },
  {
    id: 'beluga',
    nameKo: '벨루가',
    nameEn: 'Beluga',
    category: 'small',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaysSnBf6KfQWtX9ONRO-SykRz0J0QfK4kJqnZb9vH_z54d8W682VvXBcN5NNjk6hntLZ5BOMbA5lKly1s6MY2AOHZrkzMAK18AUFnzW-qeusKxk_lIbGcu8_m_Ux3YHvC4_jYqQGpHn9vSePdkj8tqp4ExLXGCIl127o-wU5HVknGOIjcckPjVJjl7RN2AT0YJut8KOyHtmW7n8PKIJH9OmWEyjMphp4dV460odUcXxSMf2nzKlA-WU1WQiLustgoxNCX5Iwdkv4',
    shortDesc: "\'바다의 카나리아\'라 불리는 신비로운 고래.",
    longDesc: '벨루가(흰고래)는 온통 순백색을 띠는 귀여운 소형 이빨고래입니다. 북극해 주변의 얼어붙은 찬 바다에서 무리를 지어 삽니다. 유연한 목뼈 덕분에 머리를 좌우로 자유롭게 흔들 수 있으며 표정이 있어 매우 사교적입니다.',
    scientificName: 'Delphinapterus leucas',
    sizeRange: '3m ~ 5m',
    avgWeight: '1 ~ 1.5 톤',
    lifespan: '35 ~ 50 년',
    habitat: '북극 및 아북극권 바다',
    conservationStatus: '준위협종 (Near Threatened)',
    diet: '물고기, 갑각류, 연체동물',
    funFact: '벨루가는 휘파람, 짤랑딸랑 소리, 끽끽거림 등 수십 가지의 다양한 울음소리를 끊임없이 내기 때문에 바다의 카나리아(Sea Canary)라는 사랑스러운 보컬 별명을 가졌습니다.',
    maxLength: 4.5
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "지구 역사상 가장 몸집이 거대하며, 심장의 크기만 해도 소형 승용차와 맞먹는 고래의 이름은 무엇일까요?",
    options: ["향고래", "대왕고래", "혹등고래", "긴수염고래"],
    correctAnswerIndex: 1,
    explanation: "대왕고래(흰긴수염고래)는 무게 150톤 이상, 길이 30m 가량으로 지구에 살았던 모든 생명체 중 가장 몸집이 큽니다."
  },
  {
    id: 2,
    question: "매우 매끄럽고 유선형인 몸매를 지녀 높은 속도를 기록하여 '바다의 그레이하운드'라는 별명을 가진 대형 고래는?",
    options: ["벨루가", "민크고래", "긴수염고래", "범고래"],
    correctAnswerIndex: 2,
    explanation: "긴수염고래(Fin Whale)는 긴 형태의 우아한 날씬 몸집으로 시속 40km에 가까운 고속 유영 속도를 가집니다."
  },
  {
    id: 3,
    question: "지능이 눈부시게 똑똑하고 고유한 사냥 전술 및 패밀리 언어(사투리)가 있어 바다 최상위 포식자로 군림하는 고래는?",
    options: ["혹등고래", "향고래", "범고래", "벨루가"],
    correctAnswerIndex: 2,
    explanation: "범고래(Orca)는 패밀리 중심의 협동 체계를 기반으로 각 해역별 맞춤 전술과 풍부한 대화를 구사하여 아주 조직적으로 사냥합니다."
  },
  {
    id: 4,
    question: "수면 아래에서 나선형 형태로 정교한 공기방울 그물을 뿜어 물고기 떼를 영리하게 가두는 '버블넷 피딩'을 쓰는 고래는?",
    options: ["혹등고래", "대왕고래", "향고래", "민크고래"],
    correctAnswerIndex: 0,
    explanation: "혹등고래(Humpback Whale)는 협력을 통해 가이드를 형성하고 버블을 회전분출하여 완벽한 에코 링을 만듭니다."
  }
];
