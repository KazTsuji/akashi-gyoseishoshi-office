import type { Metadata } from 'next';
import Services from './Services';

export const metadata: Metadata = {
  title: '取扱業務一覧｜運送業許可・建設業許可・法人設立',
  description:
    '明石行政書士事務所の取扱業務一覧。一般貨物自動車運送事業の経営許可申請、利用運送、介護タクシー、建設業許可、宅建業免許、産廃収集運搬、古物商、各種法人設立まで幅広く対応します。',
};

export default function ServicesPage() {
  return <Services />;
}