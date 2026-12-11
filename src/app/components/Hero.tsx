'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [isSubtitleVisible, setIsSubtitleVisible] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(false);

  useEffect(() => {
    setIsTitleVisible(true);

    const subtitleTimer = setTimeout(() => {
      setIsSubtitleVisible(true);
    }, 1000);

    const imageTimer = setTimeout(() => {
      setIsImageVisible(true);
    }, 1500);

    return () => {
      clearTimeout(subtitleTimer);
      clearTimeout(imageTimer);
    };
  }, []);

  return (
    <section className="text-white relative py-26 bg-gradient-to-b from-white to-[#F4EADE] overflow-hidden z-0">
      {/* 背景画像 */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat opacity-30 z-0"
        style={{ backgroundImage: "url('/images/kisyou.png')" }}
      ></div>

      <div className="container mx-auto px-2 flex flex-col md:flex-row items-center md:justify-between relative z-10">
        {/* 左側: テキスト */}
        <div className="md:w-2/3 text-left mb-10 md:mb-0">
          <p
            className={`text-base sm:text-lg lg:text-xl mx-4 mb-3 font-bold text-[#d69d0e] transition-opacity duration-2500 ease-in-out ${
              isTitleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            大阪府を拠点に全国対応｜郵送・オンライン申請もお任せください
          </p>
          <h1
            className={`text-5xl sm:text-4xl lg:text-7xl font-bold mb-10 bg-gradient-to-r from-[#2988BC] to-[#2F496E] bg-clip-text text-transparent transition-opacity duration-2500 ease-in-out ${
              isTitleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            確かな手続き信頼の実績。
          </h1>
          <p
            className={`text-xl sm:text-2xl lg:text-2xl mx-4 font-bold leading-relaxed bg-gradient-to-r from-[#2988BC] to-[#2F496E] bg-clip-text text-transparent transition-opacity duration-2500 ease-in-out ${
              isSubtitleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            官公庁への各種手続きはすべてお任せください
            <br />
            – 一般貨物自動車運送事業許可・建設業許可・宅建業免許・法人設立まで幅広く対応
            <br />
            現場経験を持つ行政書士があなたのビジネスをスムーズにサポートします。
          </p>
        </div>

        {/* 右側: イメージ */}
        <div className="md:w-1/2 text-center md:text-right">
          <img
            src="/images/mainImage.png"
            alt="明石行政書士事務所 許認可・法人設立サポート"
            className={`w-full max-w-sm sm:max-w-md lg:max-w-xl mx-auto md:mx-0 transition-all duration-2500 ease-in-out ${
              isImageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          />
        </div>
      </div>
    </section>
  );
}