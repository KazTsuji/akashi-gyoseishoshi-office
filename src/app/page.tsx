
import Hero from './components/Hero'
import NavigationCards from './components/NavigationCards.tsx'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <NavigationCards />
        {/* 他のセクションはこちらに追加 */}
      </main>
      
    </>
  )
}
