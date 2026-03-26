import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { db, collection, getDocs, query, where, orderBy } from '../firebase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, X, ChevronDown } from 'lucide-react';

const ProductList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));

        if (categoryParam) {
          q = query(collection(db, 'products'), where('category', '==', categoryParam), orderBy('createdAt', 'desc'));
        }

        const querySnapshot = await getDocs(q);
        let results = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));

        // Client-side filtering for search query and price (Firestore limitations)
        if (queryParam) {
          results = results.filter(p => 
            p.title.toLowerCase().includes(queryParam.toLowerCase()) || 
            p.description.toLowerCase().includes(queryParam.toLowerCase())
          );
        }

        if (minPriceParam) {
          results = results.filter(p => p.price >= parseFloat(minPriceParam));
        }

        if (maxPriceParam) {
          results = results.filter(p => p.price <= parseFloat(maxPriceParam));
        }

        setProducts(results);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [queryParam, categoryParam, minPriceParam, maxPriceParam]);

  const categories = ['Engine', 'Suspension', 'Electrical', 'Body', 'Transmission', 'Industrial', 'Interior', 'Wheels'];

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Sidebar Filters */}
        <aside className={`w-full md:w-64 bg-white p-6 rounded-3xl border border-gray-200 sticky top-24 transition-all duration-300 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </h3>
            <button onClick={clearFilters} className="text-xs text-blue-600 font-bold hover:underline">Clear All</button>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Category</label>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleFilterChange('category', cat === categoryParam ? '' : cat)}
                    className={`block w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                      categoryParam === cat ? 'bg-blue-600 text-white font-bold shadow-md' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Price Range</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPriceParam}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPriceParam}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {queryParam ? `Search results for "${queryParam}"` : 'Browse All Parts'}
              </h1>
              <p className="text-sm text-gray-500">{products.length} parts found</p>
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold text-gray-700"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              
              <div className="relative flex-1 sm:w-64">
                <select className="appearance-none w-full bg-white border border-gray-200 px-4 py-2 pr-10 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500">
                  <option>Newest First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-100 animate-pulse rounded-3xl h-80"></div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No parts found</h3>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">We couldn't find any parts matching your search or filters. Try adjusting your criteria.</p>
              <button 
                onClick={clearFilters}
                className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductList;
