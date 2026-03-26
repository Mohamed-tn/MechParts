import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { db, collection, addDoc, doc, getDoc, updateDoc } from '../firebase';
import { useAuth } from '../AuthContext';
import { Settings, PlusCircle, Image as ImageIcon, X, ChevronLeft, Save, Loader2 } from 'lucide-react';

const AddProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    condition: 'used',
    category: 'Engine',
    compatibility: '',
    location: '',
    sellerPhone: '',
    images: [] as string[],
  });

  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        setFetching(true);
        try {
          const docSnap = await getDoc(doc(db, 'products', id));
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.sellerId !== user?.uid && profile?.role !== 'admin') {
              navigate('/parts');
              return;
            }
            setFormData({
              title: data.title,
              description: data.description,
              price: data.price.toString(),
              condition: data.condition,
              category: data.category,
              compatibility: data.compatibility || '',
              location: data.location || '',
              sellerPhone: data.sellerPhone || '',
              images: data.images || [],
            });
          }
        } catch (error) {
          console.error("Error fetching product:", error);
        } finally {
          setFetching(false);
        }
      };
      fetchProduct();
    }
  }, [id, user, profile, navigate]);

  const handleAddImage = () => {
    if (imageUrl && !formData.images.includes(imageUrl)) {
      setFormData({ ...formData, images: [...formData.images, imageUrl] });
      setImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        sellerId: user.uid,
        sellerName: user.displayName || user.email,
        createdAt: id ? undefined : new Date(),
        updatedAt: new Date(),
      };

      if (id) {
        await updateDoc(doc(db, 'products', id), productData);
      } else {
        await addDoc(collection(db, 'products'), productData);
      }
      navigate('/dashboard');
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || fetching) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const categories = ['Engine', 'Suspension', 'Electrical', 'Body', 'Transmission', 'Industrial', 'Interior', 'Wheels'];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold mb-8 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Back to Dashboard
      </Link>

      <div className="bg-white rounded-[40px] border border-gray-200 shadow-2xl overflow-hidden">
        <div className="p-10 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-4 mb-2">
            <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-100">
              <PlusCircle className="text-white w-6 h-6" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {id ? 'Edit Your Part' : 'List a New Part'}
            </h1>
          </div>
          <p className="text-gray-500">Provide accurate details to attract more buyers.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-10">
          {/* Basic Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-full">
                <label className="block text-sm font-bold text-gray-700 mb-2">Listing Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g., V8 Engine Block for Ford Mustang 2018"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <select
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Condition</label>
                <div className="flex gap-2">
                  {['new', 'used', 'refurbished'].map(cond => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setFormData({ ...formData, condition: cond })}
                      className={`flex-1 py-4 rounded-2xl text-sm font-bold capitalize transition-all ${
                        formData.condition === cond ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Specs */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Pricing & Specs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                  <input
                    required
                    type="number"
                    placeholder="0.00"
                    className="w-full pl-10 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Compatibility</label>
                <input
                  type="text"
                  placeholder="e.g., BMW 3 Series, Audi A4"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={formData.compatibility}
                  onChange={(e) => setFormData({ ...formData, compatibility: e.target.value })}
                />
              </div>

              <div className="col-span-full">
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe the condition, history, and any flaws of the part..."
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Images</h3>
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste image URL here..."
                  className="flex-1 px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="bg-gray-900 text-white px-6 rounded-2xl font-bold hover:bg-black transition-colors"
                >
                  Add
                </button>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {formData.images.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 group">
                    <img src={img} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                {formData.images.length < 10 && (
                  <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                    <ImageIcon className="w-8 h-8 mb-2" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Max 10</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Location & Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="e.g., New York, NY"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g., +1 234 567 890"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={formData.sellerPhone}
                  onChange={(e) => setFormData({ ...formData, sellerPhone: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="pt-10 flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-5 rounded-[24px] font-extrabold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-50 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
              {id ? 'Update Listing' : 'Publish Listing'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 bg-gray-100 text-gray-700 rounded-[24px] font-bold hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
