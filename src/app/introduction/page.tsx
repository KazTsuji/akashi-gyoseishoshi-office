import type { Metadata } from 'next';
import Introduction from './introduction';

export const metadata: Metadata = {
  title: '事務所紹介・アクセス｜運送業に強い行政書士',
  description:
    '大阪府泉大津市（松ノ浜駅徒歩3分）の明石行政書士事務所の案内ページ。運送業界での豊富な実務経験を活かしたサポート方針、事務所理念、アクセス情報をご紹介します。',
};

export default function IntroductionPage() {
  return <Introduction />;
}