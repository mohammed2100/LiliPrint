import { X, MessageCircle, Tag } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onOrder: (product: Product) => void;
}

export function ProductDetail({ product, onClose, onOrder }: ProductDetailProps) {
  const { t, language } = useLanguage();

  const productName = t.products[product.name_key as keyof typeof t.products];
  const productDesc = t.products[product.description_key as keyof typeof t.products];

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* زر الإغلاق */}
        <div className="relative">
          <img
            src={product.image_url}
            alt={productName}
            className="w-full h-72 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* التفاصيل */}
        <div className={`p-6 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-rose-400" />
            <span className="text-sm text-rose-500 font-medium capitalize">
              {product.category === 'tshirt' ? t.tshirts : t.mugs}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            {productName}
          </h2>

          <p className="text-gray-600 text-base mb-6">
            {productDesc}
          </p>

          <div className={`flex items-center justify-between ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <span className="text-3xl font-bold text-emerald-600">
              {product.price} {t.currency}
            </span>

            <button
              onClick={() => { onOrder(product); onClose(); }}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg font-medium"
            >
              <MessageCircle className="w-5 h-5" />
              {t.orderViaWhatsApp}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}