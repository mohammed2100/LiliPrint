import { Languages, Printer } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Language } from '../translations';

export function Header() {
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
    { code: 'sv', label: 'Svenska' },
  ];

  return (
    <header className="bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-3 ${language === 'ar' ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <Printer className="w-8 h-8 text-white" />
            <div>
              <h1 className="text-3xl font-bold">Lili Print 🌸</h1>
              <p className="text-pink-100 text-sm mt-1">{t.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Languages className="w-5 h-5" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="text-gray-900">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}