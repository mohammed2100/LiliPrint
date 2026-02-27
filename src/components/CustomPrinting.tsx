import { useState } from 'react';
import { Send, Sparkles, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export function CustomPrinting() {
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, language } = useLanguage();

  // ✅ رقم الواتساب والإيميل
  const WHATSAPP_NUMBER = '00905550668234';
  const EMAIL = 'mm.bb3000@gmail.com';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    const message = `مرحبا! أريد طباعة تصميم مخصص:\n\n${description}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setDescription('');
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">

          {/* قسم التصميم المخصص */}
          <div className={`text-center mb-12 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-rose-500" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {t.customPrinting}
              </h2>
              <Sparkles className="w-8 h-8 text-rose-500" />
            </div>
            <p className="text-lg text-gray-600 mb-2">{t.customPrintingDesc}</p>
            <p className="text-gray-500">{t.customPrintingSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
            <label className={`block text-lg font-semibold text-gray-900 mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
              {t.customFormTitle}
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.customFormPlaceholder}
              className={`w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors resize-none text-gray-900 placeholder-gray-400 ${language === 'ar' ? 'text-right' : 'text-left'}`}
              disabled={isSubmitting}
            />

            <button
              type="submit"
              disabled={isSubmitting || !description.trim()}
              className={`mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-rose-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${isSubmitting ? 'animate-pulse' : ''}`}
            >
              <Send className="w-5 h-5" />
              {isSubmitting ? 'Sending...' : t.customFormButton}
            </button>
          </form>


          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl font-bold text-rose-500 mb-2">✅</div>
              <p className="text-gray-600 font-medium">{t.qualityLabel}</p>
              </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl font-bold text-rose-500 mb-2">24h</div>
              <p className="text-gray-600 font-medium">{t.responseLabel}</p>
              </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <div className="text-3xl font-bold text-rose-500 mb-2">🎨</div>
              <p className="text-gray-600 font-medium">{t.customLabel}</p>
              </div>
          </div>


        </div>
      </div>
    </section>
  );
}