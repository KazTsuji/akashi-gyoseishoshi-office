// Service.tsx
'use client';

import React from 'react';
import Image from 'next/image';

export default function Services() {
  const serviceItems = [
    {
      id: 'service-1', // IDを追加
      title: '一般貨物自動車運送事業の経営許可申請',
      desc: '貨物自動車運送事業を始めるには、国土交通大臣または地方運輸局長の許可が必要です。お客様の事業計画に基づき、煩雑な書類作成から運輸局との折衝、許可取得まで、一貫してサポートします。お客様が安心して事業を開始できるよう、専門的な知識と経験を活かし、スムーズな手続きを実現します。',
      image: '/images/s1.jpg',
    },
    {
      id: 'service-2', // IDを追加
      title: '利用運送事業',
      desc: '荷主から運送の依頼を受けた貨物を、自社の車両を使わず、他の運送事業者に運送を委託する事業です。この事業を行うには、利用運送事業の登録が必要です。当事務所では、登録に必要な書類作成や手続きを代行し、お客様が円滑に事業を運営できるよう支援します。',
      image: '/images/s2.jpg',
    },
    {
      id: 'service-3', // IDを追加
      title: '介護タクシー',
      desc: '介護タクシーの許可申請をサポートします。事業計画の策定から、運輸局への申請書類作成、要件確認まで、丁寧にアドバイスし、介護サービスと連携したスムーズな事業開始を支援します。',
      image: '/images/s3.jpg',
    },
    {
      id: 'service-4', // IDを追加
      title: '回送運行許可',
      desc: '車検切れの車両や、未登録の車両、ナンバープレートが付いていない自動車を、工場や陸運局へ回送するために必要な許可申請を代行します。運行経路や目的を明確にした書類作成をサポートし、迅速な許可取得を目指します。',
      image: '/images/s4.jpg',
    },
    {
      id: 'service-5', // IDを追加
      title: '貨物軽自動車運送事業',
      desc: '軽自動車やバイクを利用して貨物を運送する事業は、事業開始前に運輸支局への届出が必要です。必要書類を正確に準備し、スムーズに届け出が完了するようサポートします。',
      image: '/images/s5.jpg',
    },
    {
      id: 'service-6', // IDを追加
      title: '建設業許可',
      desc: '建設工事を請け負うには、500万円以上の工事（建築一式工事の場合は1500万円以上）から許可が必要です。お客様の事業内容や技術者の要件、財産状況などを確認し、複雑な許可申請書類の準備から、行政庁との協議まで、許可取得を全面的にサポートします。',
      image: '/images/s6.jpg',
    },
    {
      id: 'service-7', // IDを追加
      title: '宅建業免許',
      desc: '不動産の売買や交換、賃貸借の媒介などを行うには、宅地建物取引業の免許が必要です。当事務所では、免許取得の要件確認、必要書類の収集、申請書作成をサポートし、お客様が安心して不動産事業を始められるよう支援します。',
      image: '/images/s7.jpg',
    },
    {
      id: 'service-8', // IDを追加
      title: '産業廃棄物収集運搬業',
      desc: '他社の産業廃棄物の収集や運搬を行うには、都道府県知事の許可が必要です。積替えや保管を含む許可、車両の要件など、複雑な手続きを代行し、法令を遵守した事業運営をサポートします。',
      image: '/images/s8.jpg',
    },
    {
      id: 'service-9', // IDを追加
      title: '古物商許可申請',
      desc: '中古品を売買・交換する事業を始めるには、管轄の警察署へ古物商許可の申請が必要です。個人・法人のどちらも対応しており、迅速な申請書類の作成と手続きをサポートします。',
      image: '/images/s9.jpg',
    },
    {
      id: 'service-10', // IDを追加
      title: '金属くず業',
      desc: '金属くずの取引を行う場合、都道府県の公安委員会への届出が必要です。当事務所では、届出に必要な書類の準備や、警察署への届出を代行し、円滑な事業開始をサポートします。',
      image: '/images/s10.jpg',
    },
    {
      id: 'service-11', // IDを追加
      title: '自動車運転代行業',
      desc: '飲酒運転防止のための運転代行サービスを始めるには、営業開始前に公安委員会への届出が必要です。安全・安心なサービス提供のため、法令に沿った届出書類の作成をサポートします。',
      image: '/images/s11.jpg',
    },
    {
      id: 'service-12', // IDを追加
      title: '探偵業届出',
      desc: '他人の依頼を受けて、探偵業務を行うためには、公安委員会へ届出が必要です。個人情報保護や法令遵守が求められる探偵業において、適切な届出をサポートし、安心して事業を運営できる基盤づくりを支援します。',
      image: '/images/s12.jpg',
    },
    {
      id: 'service-13', // IDを追加
      title: '自動車保管場所証明',
      desc: '自動車の新規登録や名義変更、住所変更などを行う際に必要な、いわゆる「車庫証明」の申請を代行します。迅速に手続きを行い、お客様の負担を軽減します。',
      image: '/images/s13.jpg',
    },
    {
      id: 'service-14', // IDを追加
      title: '株式会社設立',
      desc: '事業規模の拡大や社会的な信用力向上を目指すお客様のために、株式会社の設立手続きをサポートします。',
      image: '/images/s14.jpg',
    },
    {
      id: 'service-15', // IDを追加
      title: '合同会社設立',
      desc: '設立費用が安く、設立手続きも比較的簡単な合同会社の設立をサポートします。',
      image: '/images/s15.jpg',
    },
    {
      id: 'service-16', // IDを追加
      title: '一般社団法人設立',
      desc: '営利を目的としない事業を始める際の、一般社団法人の設立をサポートします。',
      image: '/images/s16.jpg',
    },
  ];

  return (
    <section className="py-16 bg-[#F4EADE]">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-5xl md:text-5xl font-bold text-center text-[#2988BC] mb-12">
          取扱業務一覧
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceItems.map((item, index) => (
            <div
              key={index}
              id={item.id} // ここでIDを設定
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:scale-105"
            >
              <div className="relative w-full h-64 mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  layout="fill"
                  objectFit="contain"
                  className="rounded-lg"
                />
              </div>
             
              <h3 className="text-4xl font-bold text-[#2F496E] mb-2 text-center">
                {item.title}
              </h3>
              <p className="text-gray-700 text-xl text-center">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}