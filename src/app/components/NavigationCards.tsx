// NavigationCards.tsx
import Link from 'next/link';

export default function Services() {
  const data = [
    {
      title: '取扱業務',
      image: '../images/Image1.jpg',
      desc: '官公庁への各種許認可手続きや、法人設立、契約書の作成など、幅広い業務をサポートします。',
      href: '/Services', // リンク先をここに追加
    },
    {
      title: '事務所紹介',
      image: '../images/Image2.jpg',
      desc: '代表行政書士の紹介と、事務所の方針についてのご案内です。',
      href: '/introduction', // リンク先をここに追加
    },
    {
      title: '業務依頼・相談',
      image: '../images/Image3.jpg',
      desc: '各種行政手続きに関する業務のご依頼・ご相談を受け付けております。ご希望内容に応じた迅速・的確な対応を心がけています。',
      href: '/contact', // リンク先をここに追加
    },
  ];

  return (
    <section className="py-16 bg-[#F4EADE]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <Link key={i} href={item.href}>
              <div
                className="bg-white p-6 rounded-lg shadow hover:shadow-cyan-950 transition-shadow duration-300 group cursor-pointer"
              >
                <h3 className="text-xl font-semibold mb-4 text-center text-black">
                  {item.title}
                </h3>

                {/* 画像の表示 */}
                <div className="w-full h-40 overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-40 object-contain transform transition-transform duration-300 ease-in-out group-hover:scale-120"
                  />
                </div>
                
                <p className="text-black">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}