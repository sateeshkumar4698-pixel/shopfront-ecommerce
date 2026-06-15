import { useState, useMemo } from 'react';
import { ShoppingCart, Search, Star, Heart, X, Plus, Minus, Package } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  badge?: string;
  image: string;
  description: string;
}

interface CartItem extends Product {
  qty: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Pro Wireless Headphones', brand: 'SoundCraft', price: 249, originalPrice: 349, rating: 4.8, reviews: 1842, category: 'Electronics', badge: 'SALE', image: '🎧', description: 'Studio-quality sound with 40-hour battery life and active noise cancellation.' },
  { id: 2, name: 'Mechanical Keyboard TKL', brand: 'KeyForge', price: 179, rating: 4.7, reviews: 934, category: 'Electronics', badge: 'NEW', image: '⌨️', description: 'Hot-swap mechanical switches, RGB backlight, aluminum frame.' },
  { id: 3, name: 'Ergonomic Office Chair', brand: 'ComfortPro', price: 599, originalPrice: 799, rating: 4.6, reviews: 2341, category: 'Furniture', badge: 'SALE', image: '🪑', description: 'Lumbar support, adjustable armrests, breathable mesh back.' },
  { id: 4, name: '4K Ultra-Wide Monitor', brand: 'ClearView', price: 899, rating: 4.9, reviews: 567, category: 'Electronics', badge: 'TOP', image: '🖥️', description: '34" curved IPS panel, 144Hz refresh rate, USB-C 100W charging.' },
  { id: 5, name: 'Smart Standing Desk', brand: 'RiseUp', price: 749, originalPrice: 999, rating: 4.5, reviews: 1203, category: 'Furniture', badge: 'SALE', image: '🗂️', description: 'Electric height adjustment, memory presets, cable management tray.' },
  { id: 6, name: 'Webcam 4K AutoFocus', brand: 'StreamPro', price: 199, rating: 4.6, reviews: 789, category: 'Electronics', badge: 'NEW', image: '📷', description: 'AI-powered background blur, ring light included, 78° FOV.' },
  { id: 7, name: 'Desk Lamp with USB-C', brand: 'LumiDesk', price: 89, rating: 4.4, reviews: 1456, category: 'Accessories', image: '💡', description: 'Wireless charging pad base, 5 color temperatures, touch dimmer.' },
  { id: 8, name: 'Cable Management Kit', brand: 'NeatDesk', price: 34, rating: 4.3, reviews: 3201, category: 'Accessories', image: '🔌', description: '30-piece kit: clips, sleeves, ties. Works with desks up to 2m wide.' },
];

const CATEGORIES = ['All', 'Electronics', 'Furniture', 'Accessories'];

const BADGE_COLORS: Record<string, string> = {
  SALE: 'bg-red-500',
  NEW: 'bg-emerald-500',
  TOP: 'bg-amber-500',
};

export default function Store() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter((i) => i.qty > 0));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <Package className="text-indigo-600" size={24} />
            <span className="font-bold text-xl text-gray-900">ShopFront</span>
          </div>
          <div className="flex-1 max-w-lg relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm bg-gray-50"
            />
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors text-sm font-medium shrink-0"
          >
            <ShoppingCart size={16} />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{cartCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <p className="text-indigo-200 text-sm font-medium uppercase tracking-widest mb-2">Summer Sale — Up to 40% off</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Premium Tech & Workspace Essentials</h1>
          <p className="text-indigo-200 max-w-lg">Free shipping on orders over $100 · 30-day returns · 2-year warranty</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat ? 'bg-indigo-600 text-white shadow' : 'bg-white text-gray-600 border hover:border-indigo-300 hover:text-indigo-600'}`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-gray-500 text-sm self-center">{filtered.length} products</span>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden group flex flex-col">
              {/* Image area */}
              <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 h-44 flex items-center justify-center">
                <span className="text-6xl select-none">{product.image}</span>
                {product.badge && (
                  <span className={`absolute top-3 left-3 ${BADGE_COLORS[product.badge]} text-white text-xs font-bold px-2 py-1 rounded-lg`}>{product.badge}</span>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${wishlist.has(product.id) ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-400'}`}
                >
                  <Heart size={14} fill={wishlist.has(product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-indigo-600 font-medium mb-1">{product.brand}</p>
                <h3 className="text-gray-900 font-semibold text-sm leading-snug mb-2">{product.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3 flex-1">{product.description}</p>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'} stroke={i < Math.floor(product.rating) ? '#f59e0b' : '#d1d5db'} />
                  ))}
                  <span className="text-xs text-gray-500 ml-1">{product.rating} ({product.reviews.toLocaleString()})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gray-900 font-bold">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-xs ml-2">${product.originalPrice}</span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-2 rounded-lg transition-colors font-medium"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🔍</p>
            <p className="font-semibold text-lg text-gray-600">No products found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        )}

        <footer className="text-center text-gray-400 text-xs py-12 mt-8 border-t">
          ShopFront — built by{' '}
          <a href="https://github.com/sateeshkumar4698-pixel" className="text-indigo-500 hover:underline">Sateesh Kumar</a>
          {' '}· React + TypeScript + Tailwind CSS
        </footer>
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-30 flex justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative bg-white w-full max-w-sm h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg text-gray-900">Your Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
                <X size={18} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
                <ShoppingCart size={48} strokeWidth={1} />
                <p className="font-medium text-gray-500">Your cart is empty</p>
                <button onClick={() => setCartOpen(false)} className="text-indigo-600 text-sm underline">Continue Shopping</button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-auto p-4 space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0">{item.image}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">${item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"><Minus size={11} /></button>
                          <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"><Plus size={11} /></button>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-gray-900 shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t p-4 space-y-3">
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Shipping</span><span className="text-emerald-600">{total > 100 ? 'FREE' : '$9.99'}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 border-t pt-3">
                    <span>Total</span><span>${(total + (total > 100 ? 0 : 9.99)).toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors">
                    Checkout →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
