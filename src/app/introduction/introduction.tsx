'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';

export default function Introduction() {  
  const { ref: ref1, inView: inView1 } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: ref2, inView: inView2 } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: ref3, inView: inView3 } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: ref4, inView: inView4 } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    
    <div className="bg-gradient-to-b from-white to-[#F4EADE] py-12 md:py-20">
        
      <div className="container mx-auto px-4 md:px-10">
        
        {/* ページタイトル */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-[#2F496E]">
          事務所案内
        </h1>

        {/* 事務所紹介セクション */}
        <section className="bg-gray-50 rounded-lg p-6 md:p-10 shadow-lg mb-12">
          <h2 className="text-3xl font-bold text-[#2988BC] mb-6 text-center md:text-left">
            明石行政書士事務所について
          </h2>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="md:w-1/3 flex justify-center">
              // 32行目付近：プロフィール画像の alt 修正
                <Image
                  src="/images/profilePhoto.jpg"
                  alt="明石行政書士事務所 代表行政書士 明石竜治"
                  width={200}
                  height={260}
                  className="rounded-lg shadow-md"
                />
            </div>
            <div className="md:w-2/3 text-center md:text-left">
              <p className="text-gray-700 leading-relaxed mb-4 text-sm md:text-2xl">
                明石行政書士事務所は、大阪府を拠点に、地域社会の皆様の法務手続きをサポートしております。建設業許可、宅建業免許、法人設立など、複雑な行政手続きを、お客様に代わってスムーズに代行いたします。
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm md:text-2xl">
                ご依頼いただく皆様が本業に専念できるよう、迅速かつ丁寧な対応を心がけております。どのようなお悩みでも、まずはお気軽にご相談ください。
              </p>
              <p className="text-right text-gray-800 font-semibold mt-14 text-xl">
                代表行政書士 明石 竜治
              </p>
            </div>
          </div>
        </section>

        {/* --- */}
        
        {/* 当事務所の強みセクションを追加 */}
        <section ref={ref4} className={`py-12 md:py-20 transition-all duration-2500 ease-out ${inView4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-[#2988BC] mb-12 text-center">
            当事務所の特色
          </h2>
          <div className="bg-white rounded-lg p-6 md:p-10 shadow-lg flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="md:w-1/2 flex justify-center">
              {/* 強みを示すイメージを配置 */}
              <Image
                src="/images/i4.jpg" // 画像のパスを適切に変更してください
                alt="事務所の強み"
                width={450}
                height={550}
                className=""
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-[#2F496E] mb-4">
                運送事業に特化した専門性
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-xl">
                当事務所の代表は、行政書士となる以前に長年にわたり運送業界の現場に身を置き、実務に携わってきた経験を有しております。ドライバーや経営者が直面する日々の課題を理解しているからこそ、机上の理論だけではなく、実際の事業運営に即したご提案が可能です。
              </p>
              <p className="text-gray-700 leading-relaxed mt-4 text-sm md:text-xl">
                その経験を活かし、一般貨物自動車運送事業の経営許可申請をはじめ、各種届出や複雑な行政手続きに至るまで、確かな専門知識と実践的なノウハウをもとに的確にサポートいたします。特に、運送業・運輸業ならではの業界特有の事情に精通している点は、他の事務所にはない大きな強みです。
              </p>
              <p className="text-gray-700 leading-relaxed mt-4 text-sm md:text-xl">
                また、私たちは単に書類を作成するだけでなく、事業計画の立案や法令遵守に向けた仕組みづくり、さらには将来を見据えた経営上のアドバイスまで、お客様の視点に立った総合的なサポートを心がけています。初めて手続きをされる方でも安心してお任せいただけるよう、丁寧にご説明し、一つひとつ確実に進めてまいります。
              </p>
              <p className="text-gray-700 leading-relaxed mt-4 text-sm md:text-xl">
                「運送業に強い行政書士に依頼したい」「信頼できる相談相手を探している」──そうしたお客様のお気持ちに誠実に応え、安心して事業を続けていただけるよう全力で支援いたします。
              </p>
            </div>
          </div>
        </section>

        {/* --- */}
        
        {/* 私たちの理念セクション - アニメーション調整 */}
        <section className="py-12 md:py-20 bg-transparent">
          <h2 className="text-3xl md:text-5xl font-bold text-[#2988BC] mb-12 text-center">
            私たちの理念
          </h2>
          <div className="grid grid-cols-1 gap-16 md:gap-20">
            
            {/* 項目1: お客様第一主義 */}
            <div
              ref={ref1}
              className={`bg-white rounded-lg p-6 text-center md:text-left  flex flex-col md:flex-row items-center md:items-start gap-8
                          transition-all duration-2500 ease-out 
                          ${inView1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="flex-shrink-0">
                <Image
                  src="/images/i1.jpg"
                  alt="お客様第一主義"
                  width={600}
                  height={600}
                  className="rounded-lg md:w-full md:h-auto"
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl md:text-3xl font-bold text-[#2F496E] mb-4">お客様第一主義</h3>
                <p className="text-gray-700 text-base md:text-2xl">
                  お客様一人ひとりのご状況や想いに真摯に耳を傾け、お客様の立場に立って、本当に必要とされる最適な解決策をご提案します。
                  単に手続きを代行するだけでなく、お客様の未来を第一に考えたサポートを徹底します。
                </p>
              </div>
            </div>

            {/* 項目2: 迅速かつ丁寧な対応 */}
            <div
              ref={ref2}
              className={`bg-white rounded-lg p-6 text-center md:text-left  flex flex-col md:flex-row items-center md:items-start gap-8
                          transition-all duration-2500 ease-out delay-200
                          ${inView2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              {/* 画像とテキストの順番を修正しました */}
              
              <div className="flex-grow">
                <h3 className="text-2xl md:text-3xl font-bold text-[#2F496E] mb-4">迅速かつ丁寧な対応</h3>
                <p className="text-gray-700 text-base md:text-2xl">
                  行政手続きは専門的で複雑なものが多いですが、お客様が安心して任せられるよう、素早く的確な対応を心がけます。
                  ご不明な点や不安なことには、専門用語を使わずに分かりやすく説明し、細部まで丁寧なサポートを約束します。
                </p>
              </div>
              <div className="flex-shrink-0">
                <Image
                  src="/images/i2.jpg"
                  alt="迅速かつ丁寧な対応"
                  width={600}
                  height={600}
                  className="rounded-lg md:w-full md:h-auto"
                />
              </div>
            </div>

            {/* 項目3: 信頼関係の構築 */}
            <div
              ref={ref3}
              className={`bg-white rounded-lg p-6 text-center md:text-left  flex flex-col md:flex-row items-center md:items-start gap-8
                          transition-all duration-2500 ease-out delay-400
                          ${inView3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="flex-shrink-0">
                <Image
                  src="/images/i3.jpg"
                  alt="信頼関係の構築"
                  width={600}
                  height={600}
                  className="rounded-lg md:w-full md:h-auto"
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl md:text-3xl font-bold text-[#2F496E] mb-4">信頼関係の構築</h3>
                <p className="text-gray-700 text-base md:text-2xl">
                  お客様にとって、行政書士は単なる手続きの代行者ではなく、信頼できるパートナーであるべきだと考えています。
                  誠実な対応を通じて強固な信頼関係を築き、一度きりではなく、長期的に皆様のビジネスや人生をサポートできる存在を目指します。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* アクセス情報セクション */}
        <section className="bg-gray-50 rounded-lg p-6 md:p-10 shadow-lg">
          <h2 className="text-3xl font-bold text-[#2988BC] mb-6 text-center md:text-left">
            アクセス
          </h2>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="md:w-1/2">
              // 166行目付近：Googleマップ iframe に title を追加
              <iframe
                title="明石行政書士事務所 アクセスマップ"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.2643074092675!2d135.41671778541368!3d34.50847864915366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000c59ca23bcab1%3A0xa32b77aedf31e738!2z5piO55-z6KGM5pS_5pu45aOr5LqL5YuZ5omA!5e0!3m2!1sen!2sjp!4v1756647313126!5m2!1sen!2sjp"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              ></iframe>
              {/* 新しく追加した部分 */}
              <div className="mt-4 text-center">
                <Link
                  href="https://maps.app.goo.gl/yu9n9tW1pN3Ms3B87"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#2988BC] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#2F496E] transition-colors duration-300"
                >
                  大きな地図で見る
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 text-sm md:text-base text-gray-700 leading-relaxed text-center md:text-left">
              <p className="mb-2"><strong>住所：</strong>大阪府泉大津市二田町 1-17-16-103</p>
              <p className="mb-2"><strong>電話番号：</strong>090-9111-5596</p>
              <p className="mb-2"><strong>FAX：</strong>072-590-6477</p>
              <p className="mb-2"><strong>営業時間：</strong>平日 9:00 - 18:00</p>
              <p className="mt-4">
                南海本線・松ノ浜駅より徒歩3分。お車でお越しの際は、近隣のコインパーキングをご利用ください。
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}