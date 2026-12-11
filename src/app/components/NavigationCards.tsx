import Link from 'next/link';

export default function NavigationCards() {
  const data = [
    {
      title: '取扱業務',
      image: '/images/Image1.jpg',
      alt: '運送業許可・建設業許可などの取扱業務案内',
      desc: '一般貨物自動車運送事業許可や建設業許可、宅建業免許、各種法人設立など、幅広い許認可手続きをサポートします。',
      href: '/Services',
    },
    {
      title: '事務所紹介',
      image: '/images/Image2.jpg',
      alt: '大阪府の明石行政書士事務所の案内',
      desc: '運送業界の実務経験を持つ代表行政書士の紹介と、事務所の方針・アクセスについてのご案内です。',
      href: '/introduction',
    },
    {
      title: '業務依頼・相談',
      image: '/images/Image3.jpg',
      alt: '全国対応の行政手続きご相談・お問い合わせ窓口',
      desc: '大阪府を拠点に、郵送やオンラインでの申請手続きを通じて全国どこからでもご依頼・無料相談を受け付けております。',
      href: '/contact',
    },
  ];

  return (
    <section className="py-16 bg-[#F4EADE]">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2F496E] mb-10">
          明石行政書士事務所のご案内
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <Link key={i} href={item.href}>
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-cyan-950 transition-shadow duration-300 group cursor-pointer h-full">
                <h3 className="text-xl font-semibold mb-4 text-center text-black">
                  {item.title}
                </h3>

                {/* 画像の表示 */}
                <div className="w-full h-40 overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.alt}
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