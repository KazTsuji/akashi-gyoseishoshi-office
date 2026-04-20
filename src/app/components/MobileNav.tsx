'use client';

import React, { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

type MobileNavProps = {
  toggleMenu: () => void;
};

export default function MobileNav({ toggleMenu }: MobileNavProps) {
  const [isServiceListOpen, setIsServiceListOpen] = useState(false);

  const toggleServiceList = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsServiceListOpen(!isServiceListOpen);
  };

  return (
    <div className="fixed inset-0 z-40 bg-white opacity-90 flex flex-col items-center justify-center">
      <nav className="flex flex-col items-center gap-6 text-2xl text-gray-700">
        <div className="text-center">
          <a href="/Sevices" onClick={toggleServiceList} className="hover:text-blue-200">
            取扱業務
          </a>
          <div
            className={twMerge(
              clsx(
                'mt-4 bg-white text-[#2988BC] text-base w-64 shadow-lg border rounded z-10 mx-auto transition-[max-height] duration-500 ease-in-out overflow-hidden',
                isServiceListOpen ? 'max-h-[500px]' : 'max-h-0'
              )
            )}
          >
            {/* max-h-64とoverflow-y-autoはリストを展開する親要素に適用 */}
            <div className="overflow-y-auto">
              {/* 取扱業務リスト */}
               <a href="/Services#service-1" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">一般貨物自動車運送事業の経営許可申請</a>
                <a href="/Services#service-2" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">利用運送事業</a>
                <a href="/Services#service-3" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">介護タクシー</a>
                <a href="/Services#service-4" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">回送運行許可</a>
                <a href="/Services#service-5" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">貨物軽自動車運送事業</a>
                <a href="/Services#service-6" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">建設業許可</a>
                <a href="/Services#service-7" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">宅建業免許</a>
                <a href="/Services#service-8" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">産業廃棄物収集運搬業</a>
                <a href="/Services#service-9" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">古物商許可申請</a>
                <a href="/Services#service-10" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">金属くず業</a>
                <a href="/Services#service-11" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">自動車運転代行業</a>
                <a href="/Services#service-12" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">探偵業届出</a>
                <a href="/Services#service-13" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">自動車保管場所証明</a>
                <a href="/Services#service-14" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">株式会社設立</a>
                <a href="/Services#service-15" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">合同会社設立</a>
                <a href="/Services#service-16" className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white">一般社団法人設立</a>
            </div>
          </div>
        </div>
        <a href="/price" className="hover:text-blue-200">価格表</a>
        <a href="/introduction" className="hover:text-blue-200">事務所紹介</a>
        <a href="/contact" className="hover:text-blue-200">業務依頼・相談</a>
      </nav>
      <button onClick={toggleMenu} className="mt-8 py-2 px-6 rounded-lg bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition">
        閉じる
      </button>
    </div>
  );
}
