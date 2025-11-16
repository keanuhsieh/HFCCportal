import React from 'react';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';
import CategoryFilter from './components/CategoryFilter';

// Centralized translations and data for i18n
const translations = {
  en: {
    welcomeTitle: 'Incubating Greatness with AI',
    welcomeSubtitle_l1: 'We specialize in AI empowerment and interdisciplinary learning.',
    welcomeSubtitle_l2: 'Through our proprietary BookAI system, a suite of Gemini Apps, and professional courses, we fuel new growth for your learning, career, and business.',
    featuredTitle: 'Core Products',
    allServicesTitle: 'All Services',
    categories: {
      all: 'All',
      core: 'Core Products',
      platform: 'Learning Platforms',
      tool: 'Productivity Tools',
    },
    services: [
      {
        id: 'bookai',
        category: 'core',
        isFeatured: true,
        title: 'BookAI: Core AI Technology',
        description: 'We build new reading models with AI to reshape the knowledge economy, empowering authors to create new value in the AI era.',
        url: 'https://bookai.com',
        logoUrl: 'https://static.wixstatic.com/shapes/0f9583_2663e77ceabd49eb9460b06c40a03546.svg'
      },
      {
        id: 'miva',
        category: 'core',
        isFeatured: true,
        title: 'Miva: The AI Knowledge Companion',
        description: 'A BookAI-powered application. Built on pure knowledge sources and copyrighted literature for trustworthy learning and research.',
        url: 'https://miva.bookai.com',
        logoUrl: 'https://static.wixstatic.com/shapes/f36d2d_5d812b33d2b9481497c827d643d8bbe6.svg'
      },
      {
        id: 'unihub',
        category: 'platform',
        isFeatured: false,
        title: 'UniHub Course Platform',
        description: 'AI-powered teaching workshops and B2B interdisciplinary courses, connecting university and industry resources to help talent bridge the gap to society.',
        url: 'https://unihub.hfcc.com.tw',
        logoUrl: 'https://static.wixstatic.com/media/0f9583_97ab300db9ca47d2a5a11f36e5dac0c8~mv2.png'
      },
      {
        id: 'gemini-meeting',
        category: 'tool',
        isFeatured: false,
        title: 'Gemini Meeting Assistant App',
        description: 'The best Plaud AI alternative. Transcribe recordings to text and generate summaries in 3 minutes, fully integrated with your Google Drive for absolute security.',
        url: 'https://meeting.hfcc.com.tw',
        logoUrl: 'https://static.wixstatic.com/shapes/0f9583_0cefbed64fb34b56b8b40352958f99a7.svg'
      },
    ],
    cardCta: 'Learn More'
  },
  zh: {
    welcomeTitle: '孵大學，AI 賦能的領航者',
    welcomeSubtitle_l1: '我們專注於 AI 賦能與跨領域學習。',
    welcomeSubtitle_l2: '透過自主研發的 BookAI 系統、一系列的 Gemini APP 與專業課程，為您的學習、職涯、事業注入成長新動能。',
    featuredTitle: '核心產品',
    allServicesTitle: '所有服務',
    categories: {
      all: '全部',
      core: '核心產品',
      platform: '教育平台',
      tool: '效率工具',
    },
    services: [
       {
        id: 'bookai',
        category: 'core',
        isFeatured: true,
        title: 'BookAI 核心 AI 技術',
        description: '我們用 AI 科技建立新的閱讀模式，重塑知識經濟，幫助作者在 AI 時代創造新價值。',
        url: 'https://bookai.com',
        logoUrl: 'https://static.wixstatic.com/shapes/0f9583_2663e77ceabd49eb9460b06c40a03546.svg'
      },
      {
        id: 'miva',
        category: 'core',
        isFeatured: true,
        title: 'Miva 智慧書僮',
        description: 'BookAI 旗下 AI 應用產品。基於純淨知識來源與有版權的書籍論文，提供最可信賴的學習與研究輔助。',
        url: 'https://miva.bookai.com',
        logoUrl: 'https://static.wixstatic.com/shapes/f36d2d_5d812b33d2b9481497c827d643d8bbe6.svg'
      },
      {
        id: 'unihub',
        category: 'platform',
        isFeatured: false,
        title: 'UniHub (有你好棒) 課程平台',
        description: 'AI 教學應用工作坊與 B2B 跨領域課程，連結大學與業界資源，協助人才連結社會與產業。',
        url: 'https://unihub.hfcc.com.tw',
        logoUrl: 'https://static.wixstatic.com/media/0f9583_97ab300db9ca47d2a5a11f36e5dac0c8~mv2.png'
      },
      {
        id: 'gemini-meeting',
        category: 'tool',
        isFeatured: false,
        title: 'Gemini 會議記錄 APP',
        description: '最強 Plaud AI 替代方案。3 分鐘將錄音轉文字並產出摘要，100% 整合您的 Google 雲端，絕對安全。',
        url: 'https://meeting.hfcc.com.tw',
        logoUrl: 'https://static.wixstatic.com/shapes/0f9583_0cefbed64fb34b56b8b40352958f99a7.svg'
      },
    ],
    cardCta: '前往了解'
  }
};

type Language = keyof typeof translations;
// FIX: Use 'typeof' to get the type from the 'translations' value.
type Category = keyof typeof translations['en']['categories'];

const getLanguage = (): Language => {
    return navigator.language.startsWith('zh') ? 'zh' : 'en';
}

function App() {
  const [lang] = React.useState<Language>(getLanguage());
  const [activeCategory, setActiveCategory] = React.useState<Category>('all');
  
  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  
  const t = translations[lang];
  const featuredServices = t.services.filter(s => s.isFeatured);
  const filteredServices = activeCategory === 'all' 
    ? t.services 
    : t.services.filter(s => s.category === activeCategory);

  return (
    <div className="bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
            <img 
                src="https://static.wixstatic.com/media/0f9583_2f389f6aa5244518b538a13ef75bb05b~mv2.png" 
                alt="孵大學 Logo"
                className="h-12 md:h-14 w-auto mx-auto mb-8"
            />
            <h1 className="text-4xl md:text-5xl font-bold text-[#2b3651]">{t.welcomeTitle}</h1>
            <div className="mt-6 text-lg text-slate-600 space-y-2">
                <p>{t.welcomeSubtitle_l1}</p>
                <p>{t.welcomeSubtitle_l2}</p>
            </div>
        </div>

        {/* Featured Services Section */}
        <section className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900">{t.featuredTitle}</h2>
            <div className="mt-10 max-w-5xl mx-auto grid md:grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredServices.map((service) => (
                    <ServiceCard 
                        key={service.id}
                        {...service}
                        ctaText={t.cardCta}
                        isFeatured={true}
                    />
                ))}
            </div>
        </section>

        {/* All Services Section */}
        <section className="mt-20">
             <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900">{t.allServicesTitle}</h2>
             <CategoryFilter
                categories={t.categories}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
             />
            <div className="mt-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service) => (
                    <ServiceCard 
                        key={service.id}
                        {...service}
                        ctaText={t.cardCta}
                    />
                ))}
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;