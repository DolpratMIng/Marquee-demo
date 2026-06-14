import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import MarqueeRow from './components/MarqueeRow'
import products from './data/products'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-1 text-white tracking-tight">
          ✦ Featured Products
        </h1>
        <p className="text-gray-500 mb-8 sm:mb-10 text-sm">
          Hover to pause &middot; scroll to explore
        </p>

        <MarqueeRow speed={40}>
          {products.map((p) => <ProductCard key={p.name} product={p} />)}
        </MarqueeRow>

        <MarqueeRow speed={44} reverse>
          {products.map((p) => <ProductCard key={p.name} product={p} />)}
        </MarqueeRow>
      </main>

      <Footer />
    </div>
  )
}

export default App
