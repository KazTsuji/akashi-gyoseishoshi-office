import Image from 'next/image';
import Introduction from './introduction';

export default function Home() {
  return (
    <>
      <main className=""> {/* mainコンテンツを背景より前面に */}
        <Introduction />
      </main>
    </>
  );
}