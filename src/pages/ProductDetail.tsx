import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { db, doc, getDoc, deleteDoc } from '../firebase';
import { Product } from '../types';
import { useAuth } from '../AuthContext';
import { MapPin, Tag, Calendar, User, Phone, MessageSquare, ChevronLeft, ShieldCheck, Share2, Heart, Trash2, Edit } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (!product || !window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await deleteDoc(doc(db, 'products', product.id));
      navigate('/dashboard');
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="animate-pulse flex flex-col md:flex-row gap-12">
          <div className="flex-1 bg-gray-100 rounded-[40px] aspect-square"></div>
          <div className="w-full md:w-[400px] space-y-6">
            <div className="h-10 bg-gray-100 rounded-xl w-3/4"></div>
            <div className="h-6 bg-gray-100 rounded-xl w-1/2"></div>
            <div className="h-32 bg-gray-100 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Part not found</h2>
        <p className="text-gray-500 mb-8">The part you are looking for might have been sold or removed.</p>
        <Link to="/parts" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">Back to Marketplace</Link>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  const timeAgo = formatDistanceToNow(new Date(product.createdAt?.seconds * 1000 || product.createdAt), { addSuffix: true });
  const isOwner = user?.uid === product.sellerId;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/parts" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold mb-8 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Back to Results
      </Link>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Image Gallery */}
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-[40px] border border-gray-200 overflow-hidden aspect-square relative group">
            <img 
              src={product.images[activeImage] || 'https://picsum.photos/seed/parts/800/800'} 
              alt={product.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 left-6 flex gap-2">
              <span className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg ${
                product.condition === 'new' ? 'bg-green-600 text-white' : 
                product.condition === 'refurbished' ? 'bg-blue-600 text-white' : 'bg-orange-600 text-white'
              }`}>
                {product.condition}
              </span>
            </div>
          </div>
          
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-blue-600 scale-95' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-[450px] space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{product.title}</h1>
              <div className="flex gap-2">
                <button className="p-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-blue-600" />
                <span className="font-bold text-gray-900">{product.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>{product.location || 'Global'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>{timeAgo}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
              <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mb-1">Asking Price</p>
              <p className="text-4xl font-black text-blue-700">{formattedPrice}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Description</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{product.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100">
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Compatibility</p>
              <p className="text-sm font-bold text-gray-900">{product.compatibility || 'Universal'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Condition</p>
              <p className="text-sm font-bold text-gray-900 capitalize">{product.condition}</p>
            </div>
          </div>

          {/* Seller Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 opacity-50"></div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center border border-gray-200">
                <User className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Seller</p>
                <h4 className="text-lg font-bold text-gray-900">{product.sellerName}</h4>
              </div>
            </div>
            
            <div className="space-y-3 relative z-10">
              {isOwner || isAdmin ? (
                <div className="flex gap-3">
                  <Link to={`/edit-part/${product.id}`} className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-colors">
                    <Edit className="w-5 h-5" />
                    Edit
                  </Link>
                  <button 
                    onClick={handleDelete}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-4 rounded-2xl font-bold hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                    Delete
                  </button>
                </div>
              ) : (
                <>
                  <a 
                    href={`tel:${product.sellerPhone || ''}`}
                    className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                  >
                    <Phone className="w-5 h-5" />
                    Contact Seller
                  </a>
                  <button className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all active:scale-95">
                    <MessageSquare className="w-5 h-5" />
                    Send Message
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-100">
            <ShieldCheck className="w-6 h-6 text-green-600" />
            <div className="text-xs text-green-800">
              <p className="font-bold">Buyer Protection</p>
              <p>Get the part you ordered or your money back.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
