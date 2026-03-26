import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { db, collection, getDocs, query, where, orderBy } from '../firebase';
import { Product } from '../types';
import { useAuth } from '../AuthContext';
import ProductCard from '../components/ProductCard';
import { LayoutDashboard, PlusCircle, Package, DollarSign, TrendingUp, User, Settings, Loader2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyProducts = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, 'products'), where('sellerId', '==', user.uid), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const results = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(results);
      } catch (error) {
        console.error("Error fetching my products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyProducts();
  }, [user]);

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Please Sign In</h2>
        <Link to="/login" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">Login</Link>
      </div>
    );
  }

  const totalValue = products.reduce((sum, p) => sum + p.price, 0);
  const formattedTotal = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalValue);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            <LayoutDashboard className="w-10 h-10 text-blue-600" />
            Dashboard
          </h1>
          <p className="text-gray-500 mt-2">Manage your listings and track your sales performance.</p>
        </div>
        <Link 
          to="/add-part" 
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center gap-2 active:scale-95"
        >
          <PlusCircle className="w-5 h-5" />
          List a New Part
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Active Listings</p>
          <p className="text-3xl font-black text-gray-900">{products.length}</p>
        </div>
        
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="bg-green-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Total Value</p>
          <p className="text-3xl font-black text-gray-900">{formattedTotal}</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="bg-purple-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Views</p>
          <p className="text-3xl font-black text-gray-900">1,284</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <User className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Account Type</p>
          <p className="text-3xl font-black text-gray-900 capitalize">{profile?.role || 'User'}</p>
        </div>
      </div>

      {/* My Listings */}
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Your Active Listings</h2>
          <Link to="/parts" className="text-sm font-bold text-blue-600 hover:underline">View All Marketplace</Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 animate-pulse rounded-3xl h-80"></div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No active listings</h3>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">You haven't listed any parts for sale yet. Start selling today!</p>
            <Link 
              to="/add-part" 
              className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
            >
              List Your First Part
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
