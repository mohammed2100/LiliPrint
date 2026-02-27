import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
  onViewDetail: (product: Product) => void;
}

export function ProductCard({ product, onOrder, onViewDetail }: ProductCardProps) {
  const { t, language } = useLanguage();

  const productName = t.products[product.name_key as keyof typeof t.products];
  const productDesc = t.products[product.description_key as keyof typeof t.products];

  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => onViewDetail(product)}
    >
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <img
          src={product.image_url}
          alt={productName}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className={`p-5 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {productName}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {productDesc}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-emerald-600">
            {product.price} {t.currency}
          </span>

          <button
            onClick={(e) => { e.stopPropagation(); onOrder(product); }}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">{t.orderViaWhatsApp}</span>
          </button>
        </div>
      </div>
    </div>
  );
}