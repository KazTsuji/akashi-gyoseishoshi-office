// price.tsx
import React from 'react';

export default function Price() {
  const priceList = [
    {
      category: '運送業・運輸業関連',
      services: [
        { name: '一般貨物自動車運送事業の経営許可申請', price: '500,000円〜' },
        { name: '利用運送事業登録', price: '100,000円〜' },
        { name: '介護タクシー許可申請', price: '250,000円〜' },
        { name: '回送運行許可申請', price: '80,000円〜' },
        { name: '貨物軽自動車運送事業届出', price: '40,000円〜' },
        { name: '自動車運転代行業届出', price: '80,000円〜' },
        { name: '自動車保管場所証明（車庫証明）', price: '8,000円〜' },
      ],
    },
    {
      category: '各種許認可・事業関連',
      services: [
        { name: '建設業許可申請', price: '150,000円〜' },
        { name: '宅建業免許申請', price: '120,000円〜' },
        { name: '産業廃棄物収集運搬業許可申請', price: '100,000円〜' },
        { name: '古物商許可申請', price: '50,000円〜' },
        { name: '金属くず業許可申請', price: '50,000円〜' },
        { name: '探偵業届出', price: '30,000円〜' },
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-[#F4EADE] py-12 md:py-20">
      <div className="container mx-auto px-4">
        
        {/* ページタイトルと導入文 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F496E] mb-4">
            料金表
          </h1>
          <p className="text-gray-700 text-sm md:text-base max-w-2xl mx-auto">
            当事務所の主な業務に対する料金の目安です。下記料金は報酬額（税別）であり、別途、法定費用（登録免許税、証紙代など）や実費が必要となります。お客様の状況に合わせて柔軟に対応いたしますので、まずはお気軽にご相談ください。
          </p>
        </div>

        {/* サービスごとの価格表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {priceList.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-lg shadow-lg p-6">
              <h2 className="text-xl md:text-2xl font-bold text-[#2988BC] mb-4">
                {category.category}
              </h2>
              <ul className="space-y-4">
                {category.services.map((service, i) => (
                  <li key={i} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                    <span className="text-gray-800 font-medium text-sm md:text-base">
                      {service.name}
                    </span>
                    <span className="text-[#2F496E] font-bold text-sm md:text-base">
                      {service.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 料金に関する注意事項 */}
        <div className="mt-12 p-6 bg-gray-100 rounded-lg shadow-inner">
          <h3 className="text-lg md:text-xl font-bold text-[#2988BC] mb-4">
            注意事項
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm md:text-base space-y-2">
            <li>上記料金はあくまで目安であり、難易度や業務量により変動する場合がございます。</li>
            <li>表示金額に消費税は含まれておりません。</li>
            <li>相談料は無料です。お見積りも無料で承っておりますので、ご安心ください。</li>
            <li>法定費用（登録免許税、収入印紙代、手数料など）は別途お客様のご負担となります。</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

