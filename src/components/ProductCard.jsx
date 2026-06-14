function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <span className="text-amber-400 text-xs tracking-[-0.05em] leading-none">
      {'★'.repeat(full)}
      {half && '½'}
      {'☆'.repeat(5 - full - (half ? 1 : 0))}
    </span>
  )
}

function Badge({ label }) {
  const colorMap = {
    Bestseller: 'bg-amber-400 text-black',
    New: 'bg-emerald-400 text-black',
    Sale: 'bg-red-500 text-white',
  }
  return (
    <span className={`absolute top-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${colorMap[label] || 'bg-white/10 text-white'}`}>
      {label}
    </span>
  )
}

export default function ProductCard({ product }) {
  return (
    <div className="w-[150px] sm:w-[180px] md:w-[220px] shrink-0 bg-[#13131a] border border-[#1e1e28] rounded-xl cursor-default select-none overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-[0_16px_40px_rgba(59,130,246,0.12)]">
      <div className={`relative w-full aspect-[4/3] bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-5xl sm:text-6xl md:text-7xl opacity-90 drop-shadow-lg select-none">
          {product.emoji}
        </span>
        {product.badge && <Badge label={product.badge} />}
      </div>

      <div className="p-3 sm:p-3.5 md:p-4">
        <div className="text-gray-500 text-[10px] uppercase tracking-widest mb-0.5 font-medium">
          {product.category}
        </div>
        <div className="text-gray-100 text-sm md:text-base font-medium truncate mb-1.5 leading-tight">
          {product.name}
        </div>
        <div className="flex items-center gap-1.5 mb-2">
          <Stars rating={product.rating} />
          <span className="text-gray-500 text-[10px]">({product.reviews})</span>
        </div>
        <div className="text-blue-400 font-bold text-base md:text-lg tracking-tight">
          {product.price}
        </div>
      </div>
    </div>
  )
}
