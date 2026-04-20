// contact.tsx
import React from 'react';

export default function Contact() {
  return (
    <div className="bg-gradient-to-b from-white to-[#F4EADE] py-12 md:py-20">
      <div className="container mx-auto px-4">

        {/* ページタイトルと導入文 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2F496E] mb-4">
            お問い合わせ
          </h1>
          <p className="text-gray-700 text-sm md:text-base max-w-2xl mx-auto">
            ご相談やご依頼をご希望の方は、下記フォームよりお気軽にお問い合わせください。内容を確認後、担当者より折り返しご連絡いたします。
          </p>
        </div>

        {/* フォームセクション */}
        <div className="bg-gray-50 rounded-lg shadow-lg p-6 md:p-10 max-w-3xl mx-auto">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                お名前 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#2988BC] focus:border-[#2988BC]"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                メールアドレス <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#2988BC] focus:border-[#2988BC]"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                電話番号
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#2988BC] focus:border-[#2988BC]"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                お問い合わせ内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#2988BC] focus:border-[#2988BC]"
              ></textarea>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-[#2988BC] border-gray-300 rounded focus:ring-[#2988BC]"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="privacy" className="font-medium text-gray-700">
                  <a href="#" className="text-[#2988BC] hover:underline">個人情報保護方針</a>に同意する <span className="text-red-500">*</span>
                </label>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full md:w-auto px-10 py-3 bg-[#2988BC] text-white font-semibold rounded-md hover:bg-[#2F496E] transition-colors"
              >
                送信する
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}