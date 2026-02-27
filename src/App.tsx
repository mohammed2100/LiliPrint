import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { CustomPrinting } from './components/CustomPrinting';
import { useLanguage } from './LanguageContext';

function App() {
  const { language } = useLanguage();

  return (
    <div className={`min-h-screen bg-white ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      <Header />
      <ProductGrid />
      <CustomPrinting />
    </div>
  );
}

export default App;
