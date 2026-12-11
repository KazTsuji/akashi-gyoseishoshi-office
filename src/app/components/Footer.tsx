import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="text-gray-200 py-8" style={{ backgroundColor: '#2F496E' }}>
      <div className="max-w-8xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
          
          {/* ロゴ */}
          <div className="mb-6 md:mb-0 flex-1 text-center md:text-left">
            <Image
              src="/images/banner2.png"
              alt="明石行政書士事務所 ロゴ"
              width={200}
              height={60}
              className="h-16 w-auto mx-auto md:mx-0"
            />
          </div>

          {/* 事務所情報 */}
          <div className="flex-1 md:text-left text-center">
            <div className="space-y-2 inline-block">
              <p><strong>事務所名：</strong>明石行政書士事務所</p>
              <p><strong>代表者名：</strong>明石　竜治</p>
              <p><strong>住所：</strong>大阪府泉大津市二田町 1-17-16-103</p>
              <p><strong>電話番号：</strong><a href="tel:072-590-6476" className="underline">072-590-6476</a></p>
              <p><strong>携帯電話：</strong><a href="tel:090-9111-5596" className="underline">090-9111-5596</a></p>
              <p><strong>FAX：</strong><a href="tel:072-590-6477" className="underline">072-590-6477</a></p>
              <p><strong>受付時間：</strong>平日 9:00～18:00</p>
              
              {/* ⚠️ ここ修正（重要） */}
              <p>
                <strong>メール：</strong>
                <a href="mailto:akashigyouseishosi@gmail.com" className="underline">
                  akashigyouseishosi@gmail.com
                </a>
              </p>

            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          © 2025–2027 明石行政書士事務所. All rights reserved.
        </p>
      </div>
    </footer>
  );
}