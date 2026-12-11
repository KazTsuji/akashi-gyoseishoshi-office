'use client';

import { useState } from 'react';
import MobileNav from './MobileNav';
import Link from 'next/link';

export default function MobileHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="top-0 left-0 right-0 z-50 shadow-xl bg-gradient-to-t from-[#2988BC] to-[#2F496E]">
      {/* 固定ボタン */}
      <div className="fixed top-0 left-0 right-0 w-full flex justify-center items-center z-50">
        <Link href="/contact" className="flex-1">
          <div className="bg-[#ED8C7E] text-white font-semibold flex items-center justify-center text-base py-2 h-12">
            <span>📧 メール</span>
          </div>
        </Link>
        <a href="tel:09091115596" className="flex-1">
          <div className="bg-[#2988BC] text-[#F4EADE] font-semibold flex items-center justify-center text-base py-2 h-12">
            <span>📞 無料相談</span>
          </div>
        </a>
      </div>

      {/* ロゴ */}
      <div className="container pt-12 mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex-shrink-0 pt-2">
          <Link href="/">
            <img
              src="/images/banner2.png"
              alt="明石行政書士事務所 ロゴ"
              className="max-w-[300px] h-auto"
            />
          </Link>
        </div>

        <button
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          className="text-gray-700"
        >
          {isMenuOpen ? (
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && <MobileNav toggleMenu={toggleMenu} />}
    </header>
  );
}