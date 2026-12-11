import type { Metadata } from 'next';
import Contact from './contact';

export const metadata: Metadata = {
  title: '業務依頼・無料相談・お問い合わせ',
  description:
    '明石行政書士事務所へのお問い合わせ・無料相談フォーム。南大阪・大阪府を中心に、郵送やオンライン手続きによる全国からの許認可・法人設立のご相談も受け付けております。',
};

export default function ContactPage() {
  return <Contact />;
}