import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { MapPin, Tag, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  const timeAgo = formatDistanceToNow(new Date(product.createdAt?.seconds * 1000 || product.createdAt), { addSuffix: true });

  return (
    <Link 
      to={`/parts/${product.id}`}
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={product.images[0] || 'https://picsum.photos/seed/parts/400/300'} 
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
            product.condition === 'new' ? 'bg-green-100 text-green-700' : 
            product.condition === 'refurbished' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
          }`}>
            {product.condition}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
            <span className="text-sm font-bold text-blue-600">{formattedPrice}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </div>
        
        <p className="text-xs text-gray-500 mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        
        <div className="space-y-2 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2 text-[11px] text-gray-500">
            <Tag className="w-3 h-3" />
            <span className="truncate">{product.category} • {product.compatibility || 'Universal'}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[11px] text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>{product.location || 'Global'}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <Calendar className="w-3 h-3" />
              <span>{timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
