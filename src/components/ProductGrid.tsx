import { useState } from 'react';
import { Shirt, Coffee, Grid3x3, Package } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { useLanguage } from '../LanguageContext';

type CategoryFilter = 'all' | 'tshirt' | 'mug';

// ✅ غير هنا الصور والأسعار والأسماء مباشرة
const STATIC_PRODUCTS = [
  {
    id: '1',
    name_key: 'classic_tshirt',
    name: 'Classic T-Shirt',
    category: 'tshirt' as const,
    price: 299,
    image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    description_key: 'classic_tshirt_desc',
    created_at: '',
  },
  {
    id: '2',
    name_key: 'premium_tshirt',
    name: 'Premium T-Shirt',
    category: 'tshirt' as const,
    price: 399,
    image_url: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400',
    description_key: 'premium_tshirt_desc',
    created_at: '',
  },
  {
    id: '3',
    name_key: 'sports_tshirt',
    name: 'Sport T-Shirt',
    category: 'tshirt' as const,
    price: 349,
    image_url: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400',
    description_key: 'sports_tshirt_desc',
    created_at: '',
  },
  {
    id: '4',
    name_key: 'ceramic_mug',
    name: 'Classic Mug',
    category: 'mug' as const,
    price: 149,
    image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
    description_key: 'ceramic_mug_desc',
    created_at: '',
  },
  {
    id: '5',
    name_key: 'magic_mug',
    name: 'Magic Mug',
    category: 'mug' as const,
    price: 199,
    image_url: 'https://images.unsplash.com/photo-1572119865084-43c285814d63?w=400',
    description_key: 'magic_mug_desc',
    created_at: '',
  },
  {
    id: '6',
    name_key: 'travel_mug',
    name: 'Large Mug',
    category: 'mug' as const,
    price: 179,
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    description_key: 'travel_mug_desc',
    created_at: '',
  },
];

export function ProductGrid() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { t, language } = useLanguage();

  // ✅ غير هنا رقم واتساب أخوك
  const WHATSAPP_NUMBER = '905550668234';

  // ✅ غير هنا رابط موقعك بعد النشر
  const SITE_URL = 'https://yoursite.com';

  const handleOrder = (product: any) => {
    const productName = product.name;
    const productLink = `${SITE_URL}/product/${product.id}`;
    const message =
      `مرحبا! أريد الطلب:

🛍️ المنتج: ${productName}
💰 السعر: ${product.price} ${t.currency}
🔗 رابط المنتج: ${productLink}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredProducts = filter === 'all'
    ? STATIC_PRODUCTS
    : STATIC_PRODUCTS.filter(p => p.category === filter);

  const categories = [
    { id: 'all' as CategoryFilter, label: t.allProducts, icon: Grid3x3 },
    { id: 'tshirt' as CategoryFilter, label: t.tshirts, icon: Shirt },
    { id: 'mug' as CategoryFilter, label: t.mugs, icon: Coffee },
  ];

  return (
    <section className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className={`mb-10 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-3 mb-3 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <Package className="w-8 h-8 text-emerald-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t.allProducts}
            </h2>
          </div>
          <p className={`mb-10 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            {t.productsSubtitle}
          </p>
        </div>

        <div className={`flex gap-3 mb-10 flex-wrap ${language === 'ar' ? 'justify-end' : 'justify-start'}`}>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${filter === category.id
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
              >
                <Icon className="w-5 h-5" />
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrder={handleOrder}
              onViewDetail={setSelectedProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}