import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { db, collection, getDocs, query, orderBy, limit } from '../firebase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Search, ArrowRight, ShieldCheck, Truck, Clock, Settings } from 'lucide-react';

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(8));
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setFeaturedProducts(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    { name: 'Engine', icon: <Settings className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { name: 'Suspension', icon: <Settings className="w-6 h-6" />, color: 'bg-green-100 text-green-600' },
    { name: 'Electrical', icon: <Settings className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Body', icon: <Settings className="w-6 h-6" />, color: 'bg-red-100 text-red-600' },
    { name: 'Transmission', icon: <Settings className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
    { name: 'Industrial', icon: <Settings className="w-6 h-6" />, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1920" 
            alt="Mechanical background" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Find the <span className="text-blue-500">Perfect Part</span> for Your Machine.
            </h1>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed">
              The largest marketplace for used and refurbished mechanical parts. Verified sellers, secure transactions, and global shipping.
            </p>
            
            <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-xl">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="What part are you looking for?" 
                  className="block w-full pl-12 pr-4 py-4 border-none rounded-xl focus:ring-0 text-gray-900"
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg">
                Search
              </button>
            </div>
            
            <div className="mt-8 flex gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
                <span>Verified Sellers</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-400" />
                <span>Global Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse by Category</h2>
            <p className="text-gray-500">Find parts specifically for your needs</p>
          </div>
          <Link to="/parts" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.name}
              to={`/parts?category=${cat.name}`}
              className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 text-center flex flex-col items-center gap-4"
            >
              <div className={`${cat.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className="font-bold text-gray-900">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Listings</h2>
            <p className="text-gray-500">Recently added parts from our community</p>
          </div>
          <Link to="/parts" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Browse All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 animate-pulse rounded-3xl h-80"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-500">No parts listed yet. Be the first to sell!</p>
                <Link to="/add-part" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-bold">List a Part</Link>
              </div>
            )}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-blue-600 rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
            <Settings className="w-full h-full transform rotate-12" />
          </div>
          
          <div className="max-w-2xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to sell your used mechanical parts?
            </h2>
            <p className="text-xl text-blue-100 mb-12 leading-relaxed">
              Join thousands of sellers and reach buyers worldwide. It only takes 2 minutes to list your first part.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/add-part" className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors shadow-xl">
                Start Selling Now
              </Link>
              <Link to="/help" className="bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-800 transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
