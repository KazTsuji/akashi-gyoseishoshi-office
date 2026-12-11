import type { Metadata } from 'next';
import Price from './price';

export const metadata: Metadata = {
  title: '料金表｜運送業許可・各種許認可の報酬目安',
  description:
    '明石行政書士事務所の報酬目安一覧。一般貨物自動車運送事業許可、貨物軽自動車運送事業届出、車庫証明、建設業許可、宅建業免許などの料金をご案内します。初回相談・お見積りは無料です。',
};

export default function PricePage() {
  return <Price />;
}