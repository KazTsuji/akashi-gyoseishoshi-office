'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

type MobileNavProps = {
  toggleMenu: () => void;
};

const serviceLinks = [
  { href: '/Services#service-1', label: '一般貨物自動車運送事業の経営許可申請' },
  { href: '/Services#service-2', label: '利用運送事業' },
  { href: '/Services#service-3', label: '介護タクシー' },
  { href: '/Services#service-4', label: '回送運行許可' },
  { href: '/Services#service-5', label: '貨物軽自動車運送事業' },
  { href: '/Services#service-6', label: '建設業許可' },
  { href: '/Services#service-7', label: '宅建業免許' },
  { href: '/Services#service-8', label: '産業廃棄物収集運搬業' },
  { href: '/Services#service-9', label: '古物商許可申請' },
  { href: '/Services#service-10', label: '金属くず業' },
  { href: '/Services#service-11', label: '自動車運転代行業' },
  { href: '/Services#service-12', label: '探偵業届出' }, 
  { href: '/Services#service-13', label: '自動車保管場所証明' },
  { href: '/Services#service-14', label: '株式会社設立' },
  { href: '/Services#service-15', label: '合同会社設立' },
  { href: '/Services#service-16', label: '一般社団法人設立' },
];

export default function MobileNav({ toggleMenu }: MobileNavProps) {
  const [isServiceListOpen, setIsServiceListOpen] = useState(false);

  const toggleServiceList = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsServiceListOpen(!isServiceListOpen);
  };

  return (
    <div className="fixed inset-0 z-40 bg-white opacity-95 flex flex-col items-center justify-center">
      <nav className="flex flex-col items-center gap-6 text-2xl text-gray-700">
        <div className="text-center">
          <Link href="/Services" onClick={toggleServiceList} className="hover:text-blue-400">
            取扱業務
          </Link>
          <div
            className={twMerge(
              clsx(
                'mt-4 bg-white text-[#2988BC] text-base w-64 shadow-lg border rounded z-10 mx-auto transition-[max-height] duration-500 ease-in-out overflow-hidden',
                isServiceListOpen ? 'max-h-[400px]' : 'max-h-0'
              )
            )}
          >
            <div className="max-h-[400px] overflow-y-auto">
              {serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={toggleMenu}
                  className="block px-4 py-2 hover:bg-[#2988BC] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <Link href="/price" onClick={toggleMenu} className="hover:text-blue-400">
          価格表
        </Link>
        <Link href="/introduction" onClick={toggleMenu} className="hover:text-blue-400">
          事務所紹介
        </Link>
        <Link href="/contact" onClick={toggleMenu} className="hover:text-blue-400">
          業務依頼・相談
        </Link>
      </nav>
      <button
        onClick={toggleMenu}
        className="mt-8 py-2 px-6 rounded-lg bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition"
      >
        閉じる
      </button>
    </div>
  );
}