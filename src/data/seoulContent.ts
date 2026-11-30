export type AppStage = 'start' | 'story' | 'quiz' | 'expressions' | 'end';

export interface StoryCard {
  id: number;
  chapter: string;
  title: string;
  koreanTerm: string;
  romanization: string;
  summary: string;
  funFact: string;
  imageUrl?: string;
  imageAlt?: string;
  figureCaption: string;
  visualType: 'image' | 'hanja-comparison' | 'timeline';
  timelineSteps?: Array<{
    era: string;
    form: string;
    note: string;
  }>;
}

export interface QuizClaim {
  id: number;
  claim: string;
  answer: 'O' | 'X';
  verdictTitle: string;
  explanation: string;
  koreanSnippet: string;
}

export interface ExpressionItem {
  id: number;
  category: string;
  korean: string;
  romanization: string;
  literalEnglish: string;
  meaning: string;
  funnyContext: string;
}

export const ENCYKOREA_URL = 'https://encykorea.aks.ac.kr/Article/E0027956';

export const HERO_IMAGE_URL = '/src/assets/images/seoul_hero_editorial_1796021357838.jpg';

export const STORY_CARDS: StoryCard[] = [
  {
    id: 1,
    chapter: '01 · Common Noun',
    title: 'Before it was a city name, it just meant "Capital"',
    koreanTerm: '서울',
    romanization: 'seo-ul [sʌ.ul]',
    summary:
      'Most people treat "Seoul" like a unique proper name, like Paris or Tokyo. Historically, it was not a specific city at all—it was the everyday pure Korean common noun meaning "the capital city."',
    funFact:
      'In older Korean records, saying "going to seoul" simply meant heading to whichever royal capital existed at the time—including Gyeongju in Silla or Pyongyang in Goguryeo.',
    imageUrl: '/src/assets/images/seoul_hero_editorial_1796021357838.jpg',
    imageAlt: 'Editorial ink illustration blending Gyeongbokgung palace eaves with modern Seoul skyline and Namsan tower',
    figureCaption: 'Fig. 1 — From common noun for any royal seat to South Korea’s modern capital.',
    visualType: 'image',
  },
  {
    id: 2,
    chapter: '02 · Zero Chinese Signs',
    title: 'The major Korean word with no Hanja at all',
    koreanTerm: '순우리말',
    romanization: 'sun-uri-mal',
    summary:
      'Roughly 60% of Korean vocabulary—and almost every major South Korean city name—is built from Chinese characters (Hanja). Yet the country’s single most famous city breaks the rule completely.',
    funFact:
      'Busan (釜山), Incheon (仁川), and Daegu (大邱) all trace straight back to Hanja roots. Seoul (서울) is 100% native Korean—there are zero Chinese characters behind it.',
    figureCaption: 'Fig. 2 — Native Korean (순우리말) beside Sino-Korean city names.',
    visualType: 'hanja-comparison',
  },
  {
    id: 3,
    chapter: '03 · Silla Roots',
    title: 'Born from ancient Silla’s "Seorabeol"',
    koreanTerm: '서라벌 → 셔ᄫᅳᆯ → 서울',
    romanization: 'Seorabeol → Syeobeul → Seoul',
    summary:
      'Linguists trace "seoul" back to Seorabeol (서라벌), the ancient capital of the Silla Kingdom. "Seo" meant high, bright, or sacred, while "beol" meant an open plain or great settlement.',
    funFact:
      'In the 1447 text Yongbieocheonga, it was spelled "셔ᄫᅳᆯ" using the now-extinct Hangul consonant ㅸ (light B). Over centuries, that consonant vanished into a smooth vowel glide: 서울!',
    imageUrl: '/src/assets/images/seoul_silla_origin_1796021357470.jpg',
    imageAlt: 'Misty valley of ancient Silla capital Seorabeol with stone observatory silhouette',
    figureCaption: 'Fig. 3 — Sound evolution documented in the Encyclopedia of Korean Culture.',
    visualType: 'timeline',
    timelineSteps: [
      { era: 'Silla Era', form: '서라벌 / 서벌', note: 'Sacred high plain' },
      { era: '1447', form: '셔ᄫᅳᆯ', note: 'Extinct letter ㅸ' },
      { era: '16th–18th c.', form: '셔울', note: 'Vowel glide softens' },
      { era: '19th c.–Now', form: '서울', note: 'Modern standard' },
    ],
  },
  {
    id: 4,
    chapter: '04 · Naming Twist',
    title: 'Official in 1946—and a 2005 Chinese puzzle',
    koreanTerm: '한성 → 경성 → 서울 (首爾)',
    romanization: 'Hanseong → Gyeongseong → Seoul',
    summary:
      'During the Joseon Dynasty the city was officially Hanseong (漢城), and under colonial rule Gyeongseong (京城). Only after liberation in 1946 did Korea adopt the pure native word "Seoul" as its official name.',
    funFact:
      'Because Seoul had no Hanja, Chinese speakers kept calling it "Hànchéng" (Hanseong) for decades—until 2005, when Seoul created the phonetic Chinese name 首爾 (Shǒu’ěr) purely to match how "Seoul" sounds!',
    imageUrl: '/src/assets/images/seoul_hanji_calligraphy_1796021359483.jpg',
    imageAlt: 'Traditional Korean hanji scroll, carved wooden printing blocks, and bamboo ink brush',
    figureCaption: 'Fig. 4 — Historical records from Hanja titles to native Korean official naming.',
    visualType: 'image',
  },
];

export const QUIZ_CLAIMS: QuizClaim[] = [
  {
    id: 1,
    claim: 'Like Busan (釜山) and Incheon (仁川), the word "Seoul" is written using two official Chinese characters (Hanja).',
    answer: 'X',
    verdictTitle: 'Myth — Zero Hanja!',
    explanation:
      'It is a classic trick question! Almost every major South Korean city has Hanja roots, but Seoul (서울) is 100% pure native Korean (순우리말) with no original Chinese characters.',
    koreanSnippet: '서울 = 순우리말 (한자 없음)',
  },
  {
    id: 2,
    claim: 'In Korean history, "seoul" used to be a common noun meaning any capital city, not just today’s Seoul.',
    answer: 'O',
    verdictTitle: 'Fact — It meant "the capital"',
    explanation:
      'Correct! In medieval texts like Samguk Yusa, the Chinese character for capital (京) was glossed in Korean as "seobeol/seoul." Even Gyeongju was referred to as seoul.',
    koreanSnippet: '보통명사: 한 나라의 수도',
  },
  {
    id: 3,
    claim: 'Linguists connect the modern word "Seoul" to Silla’s ancient capital name "Seorabeol" (서라벌).',
    answer: 'O',
    verdictTitle: 'Fact — Seorabeol → Seoul',
    explanation:
      'Spot on! "Seorabeol" (sacred high plain/settlement) gradually compressed into Seobeol → Syeobeul (셔ᄫᅳᆯ) → Syeoul (셔울) → Seoul (서울).',
    koreanSnippet: '서라벌 → 서벌 → 셔ᄫᅳᆯ → 서울',
  },
  {
    id: 4,
    claim: 'The Chinese name for Seoul, 首爾 (Shǒu’ěr), has been its official name since the 1400s Joseon Dynasty.',
    answer: 'X',
    verdictTitle: 'Myth — Coined in 2005!',
    explanation:
      'In the 1400s the city was called Hanseong (漢城). Because "Seoul" lacked Hanja, Chinese speakers used Hànchéng until 2005, when 首爾 was created as a phonetic sound match.',
    koreanSnippet: '1946 서울특별시 · 2005 首爾',
  },
  {
    id: 5,
    claim: 'In 1447, "Seoul" was spelled "셔ᄫᅳᆯ" using a Hangul consonant (ㅸ) that no longer exists in modern Korean.',
    answer: 'O',
    verdictTitle: 'Fact — The vanished ㅸ!',
    explanation:
      'Yes! The 1447 Yongbieocheonga records it as 셔ᄫᅳᆯ. The soft bilabial letter ㅸ later dropped out of Korean spelling, turning the second syllable into "울."',
    koreanSnippet: '1447년 용비어천가: 셔ᄫᅳᆯ',
  },
];

export const EXPRESSION_FACTS: ExpressionItem[] = [
  {
    id: 1,
    category: '01 · Proverb',
    korean: '서울 가서 김 서방 찾기',
    romanization: 'Seoul gaseo Gim seobang chatgi',
    literalEnglish: 'Looking for Mr. Kim in Seoul',
    meaning: 'Finding a needle in a haystack.',
    funnyContext:
      'Kim is Korea’s most common surname, and Seoul is the bustling capital where everyone gathers. Searching for "Mr. Kim in Seoul" without details is a humorous way to say a search is nearly impossible.',
  },
  {
    id: 2,
    category: '02 · Idiom',
    korean: '서울 가는 놈이 떡을 떼어 놓고 간다',
    romanization: 'Seoul ganeun nomi tteogeul tteeonoko ganda',
    literalEnglish: 'The person heading to Seoul leaves their rice cake behind',
    meaning: 'Being in such a rush that you forget the most essential thing.',
    funnyContext:
      'Historically, traveling to the capital was a huge thrill. People were so hyped about going to Seoul that they sprinted out the door and forgot the packed rice cake meant to feed them on the road.',
  },
  {
    id: 3,
    category: '03 · Cultural Nuance',
    korean: '서울 깍쟁이 · 촌놈 서울 구경',
    romanization: 'Seoul kkakjaengi · Chon-nom Seoul gugyeong',
    literalEnglish: 'Seoul slicker · Country bumpkin sightseeing in Seoul',
    meaning: 'Street-smart urban wit vs. wide-eyed wonder.',
    funnyContext:
      'Because "seoul" meant the center of sophistication, calling someone a "Seoul kkakjaengi" playfully teases them for being sharp, thrifty, and city-savvy—even as a compliment or friendly banter.',
  },
];
