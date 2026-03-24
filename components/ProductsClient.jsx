'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import { categories, materials, products } from '@/data/products';

export default function ProductsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  useEffect(() => {
    setStatus('loading');
    const timer = setTimeout(() => setStatus('ready'), 350);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedMaterial, selectedPrice]);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const materialMatch = selectedMaterial === 'All Materials' || product.material === selectedMaterial;
    const priceMatch =
      selectedPrice === 'all' ||
      (selectedPrice === 'under100' && product.price < 100) ||
      (selectedPrice === '100to150' && product.price >= 100 && product.price <= 150) ||
      (selectedPrice === '150plus' && product.price > 150);
    return categoryMatch && materialMatch && priceMatch;
  }), [selectedCategory, selectedMaterial, selectedPrice]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category === 'All') params.delete('category');
    else params.set('category', category);
    const query = params.toString();
    router.replace(query ? `/products?${query}` : '/products');
  };

  return (
    <section className="container-shell py-16">
      <SectionHeader eyebrow="Shop" title="A premium edit of handcrafted pieces" description="Filter by category, material, and price to discover objects that feel rare, tactile, and intentionally made." />
      
      {/* Pottery Featured Section */}
      <div className="mt-12 rounded-[2rem] overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative h-80 lg:h-auto min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1634154795455-d2be5308e194?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Pottery Collection" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700 mb-4">Featured Collection</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-cocoa mb-4">Pottery</h2>
            <p className="text-lg text-stone-700 mb-6">Wheel-thrown forms and mineral glazes with tactile character and gallery-level presence. Each piece carries the subtle hand marks of the maker, celebrating heritage pottery methods with contemporary elegance.</p>
            <button 
              onClick={() => handleCategoryChange('Pottery')}
              className="w-fit px-8 py-3 bg-cocoa text-white rounded-full font-medium hover:bg-cocoa/90 transition"
            >
              Explore Pottery
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-5 rounded-[2rem] border border-cocoa/10 bg-white/70 p-5 shadow-soft lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">Category</p>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => handleCategoryChange(category)} className={`rounded-full px-4 py-2 text-sm transition ${selectedCategory === category ? 'bg-cocoa text-white' : 'bg-sand text-cocoa hover:bg-[#ead9cc]'}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
        <label className="text-sm font-medium text-cocoa">Material
          <select value={selectedMaterial} onChange={(e) => setSelectedMaterial(e.target.value)} className="mt-3 h-12 w-full rounded-full border border-cocoa/10 bg-white px-4 outline-none focus:border-cocoa">
            {materials.map((material) => <option key={material}>{material}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-cocoa">Price
          <select value={selectedPrice} onChange={(e) => setSelectedPrice(e.target.value)} className="mt-3 h-12 w-full rounded-full border border-cocoa/10 bg-white px-4 outline-none focus:border-cocoa">
            <option value="all">All Prices</option>
            <option value="under100">Under $100</option>
            <option value="100to150">$100 - $150</option>
            <option value="150plus">$150+</option>
          </select>
        </label>
      </div>
      {status === 'loading' ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="glass-card h-[520px] animate-pulse" />)}</div>
      ) : (
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.length ? filteredProducts.map((product) => <ProductCard key={product.id} product={product} />) : (
            <div className="premium-panel col-span-full p-10 text-center">
              <h3 className="font-serif text-4xl text-cocoa">No pieces matched your filters</h3>
              <p className="mt-3 text-stone-600">Try another category, material, or price range.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
