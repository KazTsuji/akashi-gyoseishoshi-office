// components/DesktopHeader.tsx
import React from 'react';
import Link from 'next/link';

export default function DesktopHeader() {
  return (
    <header className="shadow-xl bg-gradient-to-t from-[#2988BC] to-[#2F496E]">
      <div className="container mx-auto px-4 py-4">
        
        <div className="flex justify-between items-start flex-wrap">
          
          {/* ロゴ */}
          <div className="flex-shrink-0 mb-3">
            <Link href="/">
              <img 
                src="/images/banner2.png" 
                alt="Shop Logo" 
                className="max-w-[500px] h-auto"
              />
            </Link>
          </div>

          {/* メール＋無料相談 */}
          <div className="flex gap-3 items-center mb-3">
            <a href="#mail">
              <div className="mt-5 bg-[#ED8C7E] text-white font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center min-h-[64px] text-xl ">
                <div className="transition-all duration-300 ease-in-out hover:translate-y-[-5px]">
                  <span className="mr-2">📧</span> メール
                </div>
              </div>
            </a>

            <a href="tel:09091115596">
              <div className="mt-5 bg-[#2988BC] text-[#F4EADE] font-semibold py-2.5 px-6 rounded-lg min-h-[64px] flex flex-col justify-center ">
                <div className="text-left text-lg transition-all duration-300 ease-in-out hover:translate-y-[-5px]">
                  📞 無料相談 090-9111-5596
                  <div className="text-sm font-normal">平日 9:00～18:00</div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* ナビ */}
        <nav className="mt-6 flex justify-end gap-20 text-2xl text-gray-100 pr-6">
          
          <div className="group relative">
            <Link href="/Services" className="hover:text-blue-300">
              取扱業務
            </Link>

            <div className="absolute hidden group-hover:block bg-white text-[#2988BC] text-lg w-64 shadow-lg border rounded z-10">
              <Link href="/Services#service-1" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">一般貨物自動車運送事業の経営許可申請</Link>
              <Link href="/Services#service-2" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">利用運送事業</Link>
              <Link href="/Services#service-3" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">介護タクシー</Link>
              <Link href="/Services#service-4" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">回送運行許可</Link>
              <Link href="/Services#service-5" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">貨物軽自動車運送事業</Link>
              <Link href="/Services#service-6" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">建設業許可</Link>
              <Link href="/Services#service-7" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">宅建業免許</Link>
              <Link href="/Services#service-8" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">産業廃棄物収集運搬業</Link>
              <Link href="/Services#service-9" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">古物商許可申請</Link>
              <Link href="/Services#service-10" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">金属くず業</Link>
              <Link href="/Services#service-11" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">自動車運転代行業</Link>
              <Link href="/Services#service-12" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">探偵業届出</Link>
              <Link href="/Services#service-13" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">自動車保管場所証明</Link>
              <Link href="/Services#service-14" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">株式会社設立</Link>
              <Link href="/Services#service-15" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">合同会社設立</Link>
              <Link href="/Services#service-16" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">一般社団法人設立</Link>
            </div>
          </div>

          <Link href="/price" className="hover:text-blue-100">価格表</Link>
          <Link href="/introduction" className="hover:text-blue-100">事務所紹介</Link>
          <Link href="/contact" className="hover:text-blue-100">業務依頼・相談</Link>

        </nav>
      </div>
    </header>
  );
}