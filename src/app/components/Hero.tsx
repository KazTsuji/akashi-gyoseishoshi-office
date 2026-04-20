'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isTitleVisible, setIsTitleVisible] = useState(false);
  const [isSubtitleVisible, setIsSubtitleVisible] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(false);

  useEffect(() => {
    // タイトルをすぐにフェードイン
    setIsTitleVisible(true);

    // 1秒後にサブタイトルをフェードイン
    const subtitleTimer = setTimeout(() => {
      setIsSubtitleVisible(true);
    }, 1000);

    // 1.5秒後に画像をフェードイン
    const imageTimer = setTimeout(() => {
      setIsImageVisible(true);
    }, 1500);

    // コンポーネントがアンマウントされたときにタイマーをクリーンアップ
    return () => {
      clearTimeout(subtitleTimer);
      clearTimeout(imageTimer);
    };
  }, []);

  return (
    <section className="text-white relative py-26 bg-gradient-to-b from-white to-[#F4EADE] overflow-hidden z-0">
      
      {/* 背景画像を追加 */}
      <div 
        className="absolute inset-0  bg-center bg-no-repeat opacity-30 z-0" 
        style={{ backgroundImage: "url('/images/kisyou.png')" }} // ここに背景画像のパスを記述してください
      ></div>

      <div className="container mx-auto px-2 flex flex-col md:flex-row items-center md:justify-between relative z-10">
        
        {/* 左側: テキスト */}
        <div className="md:w-2/3 text-left md:text-left mb-10 md:mb-0">
          <h1 
            className={`text-5xl sm:text-4xl lg:text-7xl font-bold mb-10 bg-gradient-to-r from-[#2988BC] to-[#2F496E] bg-clip-text text-transparent transition-opacity duration-2500 ease-in-out ${
              isTitleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            確かな手続き信頼の実績。
          </h1>
          <h2 
            className={`text-xl sm:text-2xl lg:text-2xl mx-4 font-bold leading-relaxed bg-gradient-to-r from-[#2988BC] to-[#2F496E] bg-clip-text text-transparent transition-opacity duration-2500 ease-in-out ${
              isSubtitleVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            官公庁への各種手続きはすべてお任せください<br />
            – 建設業許可や宅建業免許など、幅広く対応いたします <br/>
            行政書士があなたのビジネスをスムーズにサポートします。
          </h2>
        </div>

        {/* 右側: イメージ */}
        <div className="md:w-1/2 text-center md:text-right">
          <img 
            src="/images/mainImage.png" 
            alt="Hero Visual" 
            className={`w-full max-w-sm sm:max-w-md lg:max-w-xl mx-auto md:mx-0 transition-all duration-2500 ease-in-out ${
              isImageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          />
        </div>
      </div>
    </section>
  );
}