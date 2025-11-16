
import React, { useState, useEffect, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom/client';

// --- Data Types ---
interface LocalizedString {
  en: string;
  ar: string;
}

interface Slide {
  image: string;
  title: LocalizedString;
  subtitle: LocalizedString;
}

interface Product {
  id: string;
  name: LocalizedString;
  image: string;
  otherImages?: string[];
  manufacturer: LocalizedString;
  category: LocalizedString;
  mainCategory?: string;
  isFeatured?: boolean;
  shortDescription: LocalizedString;
  countryOfOrigin: LocalizedString;
  features: LocalizedString[];
}

interface Service {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  image: string;
}

interface FAQ {
  question: LocalizedString;
  answer: LocalizedString;
}

interface Partner {
    name: string;
    logo: string;
}

interface AppData {
  slides: Slide[];
  products: Product[];
  services: Service[];
  faq: FAQ[];
  partners: Partner[];
}

type Language = 'en' | 'ar';
type Page = 'home' | 'about' | 'products' | 'services' | 'faq' | 'contact';

// --- Custom Hooks ---
const useDebounce = (value: string, delay: number) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};


// --- Helper Components ---
const T: React.FC<{ content: LocalizedString; lang: Language }> = ({ content, lang }) => {
  return <>{content[lang]}</>;
};

// --- App Components ---

const Header: React.FC<{
  lang: Language;
  setLang: (lang: Language) => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  setInitialProductFilter: (filter: string) => void;
  translations: any;
}> = ({ lang, setLang, currentPage, setCurrentPage, setInitialProductFilter, translations }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const navLinks: { page: Page; label: LocalizedString }[] = [
    { page: 'home', label: translations.navHome },
    { page: 'about', label: translations.navAbout },
    { page: 'products', label: translations.navProducts },
    { page: 'services', label: translations.navServices },
    { page: 'faq', label: translations.navFAQ },
    { page: 'contact', label: translations.navContact },
  ];

  const productCategories: { key: string; translationKey: keyof typeof translations }[] = [
      { key: 'sport-lightweight', translationKey: 'categorySportLightweight' },
      { key: 'lightweight', translationKey: 'categoryLightweight' },
      { key: 'electric', translationKey: 'categoryElectric' },
      { key: 'children', translationKey: 'categoryChildren' },
      { key: 'standard', translationKey: 'categoryStandard' },
      { key: 'bathroom', translationKey: 'categoryBathroom' },
      { key: 'accessories', translationKey: 'categoryAccessories' },
  ];

  return (
    <header className={`${scrolled ? 'scrolled' : ''} ${lang === 'ar' ? 'rtl' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="container">
        <div className="logo-area">
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); setIsMenuOpen(false); }} className="logo" aria-label={translations.ariaHomepage[lang]}>
              <img src="https://i.imgur.com/sUARy23.png" alt="Wheel of Excellence Logo" />
            </a>
            <button
              className="lang-switcher"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              aria-label={translations.ariaSwitchLang[lang]}
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
        </div>

        <nav className={isMenuOpen ? 'open' : ''}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.page} className={link.page === 'products' ? 'has-dropdown' : ''}>
                <a
                  href={`#${link.page === 'home' ? '' : link.page}`}
                  className={currentPage === link.page ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage(link.page);
                    if (link.page === 'products') {
                        setInitialProductFilter('featured');
                    }
                    setIsMenuOpen(false);
                  }}
                >
                  <T content={link.label} lang={lang} />
                  {link.page === 'products' && <span className="chevron"></span>}
                </a>
                {link.page === 'products' && (
                  <ul className="dropdown-menu">
                    {productCategories.map(category => (
                        <li key={category.key}>
                            <a href="#products" onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage('products');
                                setInitialProductFilter(category.key);
                                setIsMenuOpen(false);
                            }}>
                                <T content={translations[category.translationKey]} lang={lang} />
                            </a>
                        </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-right">
            <button 
              className="menu-toggle" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? translations.ariaCloseMenu[lang] : translations.ariaOpenMenu[lang]}
              aria-expanded={isMenuOpen}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC<{ lang: Language, setLang: (lang: Language) => void, setCurrentPage: (page: Page) => void, translations: any }> = ({ lang, setLang, setCurrentPage, translations }) => {
    
  const topNavLinks: { page: Page; label: LocalizedString }[] = [
    { page: 'home', label: translations.navHome },
    { page: 'about', label: translations.navAbout },
    { page: 'products', label: translations.navProducts },
    { page: 'services', label: translations.navServices },
    { page: 'faq', label: translations.navFAQ },
    { page: 'contact', label: translations.navContact },
  ];

  return (
    <footer className={lang === 'ar' ? 'rtl' : ''}>
        <div className="container">
            <div className="footer-top">
                 <nav className="footer-nav">
                    <ul>
                        {topNavLinks.map((link) => (
                          <li key={link.page}>
                            <a
                              href={`#${link.page === 'home' ? '' : link.page}`}
                              onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(link.page);
                              }}
                            >
                              <T content={link.label} lang={lang} />
                            </a>
                          </li>
                        ))}
                    </ul>
                </nav>
                <button
                  className="lang-switcher"
                  onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                  aria-label={translations.ariaSwitchLang[lang]}
                >
                  {lang === 'en' ? 'العربية' : 'English'}
                </button>
            </div>
            <div className="footer-main">
                <div className="footer-col">
                    <img src="https://i.imgur.com/sUARy23.png" alt="Wheel of Excellence Logo" className="footer-logo" loading="lazy" />
                    <p><T content={translations.footerSlogan} lang={lang} /></p>
                </div>
                <div className="footer-col">
                    <h3><T content={translations.footerLinks} lang={lang} /></h3>
                    <ul>
                        <li><a href="#about" onClick={(e)=>{e.preventDefault(); setCurrentPage('about')}}><T content={translations.navAbout} lang={lang} /></a></li>
                        <li><a href="#products" onClick={(e)=>{e.preventDefault(); setCurrentPage('products')}}><T content={translations.navProducts} lang={lang} /></a></li>
                        <li><a href="#services" onClick={(e)=>{e.preventDefault(); setCurrentPage('services')}}><T content={translations.navServices} lang={lang} /></a></li>
                        <li><a href="#faq" onClick={(e)=>{e.preventDefault(); setCurrentPage('faq')}}><T content={translations.navFAQ} lang={lang} /></a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3><T content={translations.navContact} lang={lang} /></h3>
                    <div className="contact-list">
                      <p className="contact-item"><span>An Nahadhah, Riyadh, Saudi Arabia</span><i className="icon-map"></i></p>
                      <p className="contact-item"><span dir="ltr">+966 505 203 532</span><i className="icon-phone"></i></p>
                      <p className="contact-item"><span dir="ltr">Customer@woe.sa</span><i className="icon-email"></i></p>
                    </div>
                </div>
                 <div className="footer-col">
                    <h3><T content={translations.footerSocial} lang={lang} /></h3>
                    <div className="social-icons">
                        <a href="#" aria-label={translations.ariaFollowFacebook[lang]}><i className="icon-facebook"></i></a>
                        <a href="#" aria-label={translations.ariaFollowTwitter[lang]}><i className="icon-twitter"></i></a>
                        <a href="#" aria-label={translations.ariaFollowInstagram[lang]}><i className="icon-instagram"></i></a>
                    </div>
                </div>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; 2025 <T content={translations.footerRights} lang={lang} /></p>
        </div>
    </footer>
  );
};


const ProductModal: React.FC<{ product: Product | null; onClose: () => void; lang: Language, translations: any }> = ({ product, onClose, lang, translations }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setCurrentImageIndex(0);
      setIsZoomed(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
     return () => {
      document.body.style.overflow = 'auto';
    };
  }, [product]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
      if (event.key === 'Escape') {
          onClose();
          return;
      }
      
      if (event.key === 'Tab') {
          const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (!focusableElements || focusableElements.length === 0) return;
          
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (event.shiftKey) {
              if (document.activeElement === firstElement) {
                  lastElement.focus();
                  event.preventDefault();
              }
          } else {
              if (document.activeElement === lastElement) {
                  firstElement.focus();
                  event.preventDefault();
              }
          }
      }
  }, [onClose]);

  useEffect(() => {
    const modalElement = modalRef.current;
    if (product && modalElement) {
        document.addEventListener('keydown', handleKeyDown);
        const focusableElements = modalElement.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length > 0) {
            (focusableElements[0] as HTMLElement).focus();
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }
  }, [product, handleKeyDown]);
  
  if (!product) return null;

  const allImages = [product.image, ...(product.otherImages || [])];

  return (
    <div className={`modal-overlay ${lang === 'ar' ? 'rtl' : ''}`} onClick={onClose}>
      <div className="modal-content" ref={modalRef} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label={translations.ariaCloseModal[lang]}>&times;</button>
        <div className="modal-body">
            <div className="modal-gallery">
                 <div 
                    className={`modal-main-image ${isZoomed ? 'zoomed' : ''}`}
                    onClick={() => setIsZoomed(!isZoomed)}
                    role="button"
                    aria-label={isZoomed ? translations.ariaZoomOut[lang] : translations.ariaZoomIn[lang]}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsZoomed(!isZoomed); }}}
                  >
                    <img src={allImages[currentImageIndex]} alt={product.name[lang]} />
                 </div>
                 {allImages.length > 1 && (
                     <div className="modal-thumbnails">
                         {allImages.map((img, index) => (
                             <button
                                 key={index}
                                 className={`thumbnail-button ${currentImageIndex === index ? 'active' : ''}`}
                                 onClick={() => {
                                    setCurrentImageIndex(index);
                                    setIsZoomed(false);
                                 }}
                                 aria-label={`${translations.ariaViewImage[lang]} ${index + 1}`}
                              >
                               <img
                                 src={img}
                                 alt={`${translations.thumbnailAlt[lang]} ${index + 1}`}
                                 loading="lazy"
                               />
                             </button>
                         ))}
                     </div>
                 )}
            </div>
            <div className="modal-details">
                <h2 id="modal-title"><T content={product.name} lang={lang} /></h2>
                <div className="product-tags">
                    <span><T content={product.manufacturer} lang={lang}/></span>
                    <span><T content={product.category} lang={lang}/></span>
                </div>
                <p><T content={product.shortDescription} lang={lang} /></p>
                <h3><T content={translations.productFeatures} lang={lang} />:</h3>
                <ul>
                    {product.features.map((feature, index) => (
                        <li key={index}><i className="icon-tick"></i><T content={feature} lang={lang} /></li>
                    ))}
                </ul>
                <p><strong><T content={translations.productOrigin} lang={lang} />:</strong> <T content={product.countryOfOrigin} lang={lang} /></p>
                <a href="mailto:Customer@woe.sa" className="cta-button modal-cta" aria-label={translations.ariaContactForPrice[lang]}><T content={translations.productContact} lang={lang} /></a>
            </div>
        </div>
      </div>
    </div>
  );
};

const ScrollToTopButton: React.FC<{ translations: any; lang: Language }> = ({ translations, lang }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      className={`scroll-to-top ${isVisible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label={translations.ariaScrollToTop[lang]}
    >
      &#8679;
    </button>
  );
};


// --- Pages ---
const HomePage: React.FC<{ data: AppData; lang: Language; setCurrentPage: (page: Page) => void, setSelectedProduct: (p: Product) => void, translations: any }> = ({ data, lang, setCurrentPage, setSelectedProduct, translations }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [data.slides.length]);

  const featuredProducts = data.products.filter(p => p.isFeatured);

  return (
    <>
      {/* Hero Slider */}
      <section className="hero">
        {data.slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
             {index === 0 && <img src={slide.image} alt="" style={{display: 'none'}} />}
            <div className="hero-content">
              <h1><T content={slide.title} lang={lang} /></h1>
              <p><T content={slide.subtitle} lang={lang} /></p>
              <button onClick={() => setCurrentPage('products')} className="cta-button">
                <T content={translations.heroButton} lang={lang} />
              </button>
            </div>
          </div>
        ))}
        <div className="slider-dots">
            {data.slides.map((_, index) => (
                <button
                    key={index}
                    className="dot"
                    aria-current={index === currentSlide}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`${translations.ariaGoToSlide[lang]} ${index + 1}`}
                />
            ))}
        </div>
      </section>

      {/* About Section Preview */}
      <section className="about-section">
          <div className="container">
              <h2 className="page-title"><T content={translations.homeAboutTitle} lang={lang} /></h2>
              <div className="title-divider"></div>
              <div className="home-about-content">
                  <div className="home-about-text">
                      <p><T content={translations.homeAboutText} lang={lang} /></p>
                      <button onClick={() => setCurrentPage('about')} className="cta-button"><T content={translations.homeAboutButton} lang={lang} /></button>
                  </div>
                  <div className="home-about-image">
                      <img src="https://i.imgur.com/xApFqZi.jpeg" alt={translations.homeAboutImageAlt[lang]} loading="lazy" />
                  </div>
              </div>
          </div>
      </section>

      {/* Products Preview Section */}
      <section className="products-preview-section">
        <div className="container">
          <h2 className="page-title"><T content={translations.homeProductsTitle} lang={lang} /></h2>
          <div className="title-divider"></div>
          <p className="section-subtitle"><T content={translations.homeProductsSubtitle} lang={lang} /></p>
          <div className="product-grid">
            {featuredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-card-image">
                    <img src={product.image} alt={product.name[lang]} loading="lazy" />
                </div>
                <div className="product-card-info">
                  <div className="product-card-tags">
                      <span className="manufacturer"><T content={product.manufacturer} lang={lang} /></span>
                      <span className="category"><T content={product.category} lang={lang} /></span>
                  </div>
                  <h3><T content={product.name} lang={lang} /></h3>
                  <p><T content={product.shortDescription} lang={lang} /></p>
                  <button onClick={() => setSelectedProduct(product)} className="cta-button-outline">
                    <T content={translations.productViewDetails} lang={lang} />
                  </button>
                </div>
              </div>
            ))}
          </div>
           <button onClick={() => setCurrentPage('products')} className="cta-button"><T content={translations.homeProductsButton} lang={lang} /></button>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
            <h2 className="page-title"><T content={translations.homeServicesTitle} lang={lang} /></h2>
            <div className="title-divider"></div>
            <div className="services-grid">
                {data.services.map(service => (
                    <div className="service-card" key={service.id}>
                        <img src={service.image} alt={service.title[lang]} loading="lazy"/>
                        <h3><T content={service.title} lang={lang}/></h3>
                        <p><T content={service.description} lang={lang}/></p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Partners section */}
      <section className="partners-section">
        <div className="container">
            <h2 className="page-title"><T content={translations.homePartnersTitle} lang={lang} /></h2>
            <div className="title-divider"></div>
            <div className="partners-grid">
                {data.partners.map(partner => (
                    <div className="partner-card" key={partner.name}>
                        <img src={partner.logo} alt={partner.name} loading="lazy" />
                    </div>
                ))}
            </div>
        </div>
      </section>
    </>
  );
};

const AboutPage: React.FC<{ lang: Language, translations: any }> = ({ lang, translations }) => (
    <div className="page-container container">
        <h1 className="page-title"><T content={translations.navAbout} lang={lang} /></h1>
        <div className="title-divider"></div>
        <div className="about-content">
            <div className="about-text">
                <p><T content={translations.aboutText1} lang={lang} /></p>
                <p><T content={translations.aboutText2} lang={lang} /></p>
                <h3><T content={translations.aboutVisionTitle} lang={lang} /></h3>
                <p><T content={translations.aboutVisionText} lang={lang} /></p>
                <h3><T content={translations.aboutMissionTitle} lang={lang} /></h3>
                <p><T content={translations.aboutMissionText} lang={lang} /></p>
            </div>
            <div className="about-image">
                <img src="https://i.imgur.com/xApFqZi.jpeg" alt={translations.aboutImageAlt[lang]} loading="lazy" />
            </div>
        </div>
    </div>
);

const ProductsPage: React.FC<{ products: Product[], lang: Language, setSelectedProduct: (p: Product) => void, initialFilter: string, translations: any }> = ({ products, lang, setSelectedProduct, initialFilter, translations }) => {
    const [activeFilter, setActiveFilter] = useState(initialFilter);
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const categories = [
        { key: 'featured', label: translations.categoryFeatured },
        { key: 'sport-lightweight', label: translations.categorySportLightweight },
        { key: 'lightweight', label: translations.categoryLightweight },
        { key: 'electric', label: translations.categoryElectric },
        { key: 'children', label: translations.categoryChildren },
        { key: 'standard', label: translations.categoryStandard },
        { key: 'bathroom', label: translations.categoryBathroom },
        { key: 'accessories', label: translations.categoryAccessories },
    ];
    
    useEffect(() => {
        setActiveFilter(initialFilter);
    }, [initialFilter]);
    
    const filteredProducts = products.filter(product => {
        const matchesFilter = activeFilter === 'featured' ? product.isFeatured : product.mainCategory === activeFilter;
        
        const matchesSearch = debouncedSearchTerm.trim() === '' || 
            product.name.en.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            product.name.ar.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            product.manufacturer.en.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            product.manufacturer.ar.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            product.category.en.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
            product.category.ar.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="page-container container">
            <h1 className="page-title"><T content={translations.navProducts} lang={lang} /></h1>
            <div className="title-divider"></div>
            <div className="product-controls">
                <div className="product-search-bar">
                    <input
                        type="search"
                        placeholder={translations.productSearchPlaceholder[lang]}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label={translations.productSearchPlaceholder[lang]}
                    />
                    <i className="search-icon" aria-hidden="true"></i>
                </div>
                <div className="product-filter-bar" role="tablist" aria-label={translations.ariaProductCategories[lang]}>
                    {categories.map(cat => (
                        <button
                            key={cat.key}
                            className={activeFilter === cat.key ? 'active' : ''}
                            onClick={() => setActiveFilter(cat.key)}
                            role="tab"
                            aria-selected={activeFilter === cat.key}
                        >
                           <T content={cat.label} lang={lang} />
                        </button>
                    ))}
                </div>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="product-grid">
                    {filteredProducts.map(product => (
                      <div className="product-card" key={product.id}>
                          <div className="product-card-image">
                              <img src={product.image} alt={product.name[lang]} loading="lazy" />
                          </div>
                          <div className="product-card-info">
                              <div className="product-card-tags">
                                  <span className="manufacturer"><T content={product.manufacturer} lang={lang} /></span>
                                  <span className="category"><T content={product.category} lang={lang} /></span>
                              </div>
                              <h3><T content={product.name} lang={lang} /></h3>
                              <p><T content={product.shortDescription} lang={lang} /></p>
                              <button onClick={() => setSelectedProduct(product)} className="cta-button-outline">
                                <T content={translations.productViewDetails} lang={lang} />
                              </button>
                          </div>
                      </div>
                    ))}
                </div>
            ) : (
                <div className="no-results-container">
                    <span role="img" aria-label={translations.ariaSadFace[lang]}>😔</span>
                    <p className="no-results-message"><T content={translations.productNoResults} lang={lang} /></p>
                </div>
            )}
        </div>
    );
};

const ServicesPage: React.FC<{ services: Service[], lang: Language, translations: any }> = ({ services, lang, translations }) => (
    <div className="page-container container">
        <h1 className="page-title"><T content={translations.navServices} lang={lang} /></h1>
        <div className="title-divider"></div>
        <p className="section-subtitle"><T content={translations.servicesSubtitle} lang={lang} /></p>
        <div className="services-grid page-grid">
            {services.map(service => (
                <div className="service-card" key={service.id}>
                    <img src={service.image} alt={service.title[lang]} loading="lazy" />
                    <h3><T content={service.title} lang={lang} /></h3>
                    <p><T content={service.description} lang={lang} /></p>
                </div>
            ))}
        </div>
    </div>
);

const FAQPage: React.FC<{ faqs: FAQ[], lang: Language, translations: any }> = ({ faqs, lang, translations }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="page-container container">
            <h1 className="page-title"><T content={translations.navFAQ} lang={lang} /></h1>
            <div className="title-divider"></div>
            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <div className="faq-item" key={index}>
                        <button
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                            aria-expanded={openIndex === index}
                        >
                            <T content={faq.question} lang={lang} />
                            <span className={`faq-icon ${openIndex === index ? 'open' : ''}`} aria-hidden="true">+</span>
                        </button>
                        <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                            <p><T content={faq.answer} lang={lang} /></p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ContactPage: React.FC<{ lang: Language, translations: any }> = ({ lang, translations }) => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        const newErrors = { name: '', email: '', message: '' };
        let isValid = true;
        if (!formData.name) {
            newErrors.name = translations.formErrorName[lang];
            isValid = false;
        }
        if (!formData.email) {
            newErrors.email = translations.formErrorEmail[lang];
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = translations.formErrorEmailInvalid[lang];
            isValid = false;
        }
        if (!formData.message) {
            newErrors.message = translations.formErrorMessage[lang];
            isValid = false;
        }
        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log("Form submitted:", formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="page-container container">
            <h1 className="page-title"><T content={translations.navContact} lang={lang} /></h1>
            <div className="title-divider"></div>
            <p className="section-subtitle"><T content={translations.contactSubtitle} lang={lang} /></p>
            <div className="contact-content">
                <div className="contact-info">
                    <h3><T content={translations.contactInfoTitle} lang={lang} /></h3>
                    <div className="contact-list">
                      <p className="contact-item"><span>An Nahadhah, Riyadh, Saudi Arabia</span><i className="icon-map"></i></p>
                      <p className="contact-item"><span dir="ltr">+966 505 203 532</span><i className="icon-phone"></i></p>
                      <p className="contact-item"><span dir="ltr">Customer@woe.sa</span><i className="icon-email"></i></p>
                    </div>
                    {/* Placeholder for map */}
                    <div className="map-placeholder">
                       <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.197258323674!2d46.7963388753677!3d24.754425277997577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2efd7b5f5f5f5f%3A0x8c6b8f8b8f8b8f8b!2sAn%20Nahdah%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1628582414782!5m2!1sen!2sus" width="100%" height="250" style={{border:0}} allowFullScreen loading="lazy" title="Location Map"></iframe>
                    </div>
                </div>
                <div className="contact-form">
                    <h3><T content={translations.contactFormTitle} lang={lang} /></h3>
                    {isSubmitted ? (
                        <div className="form-success-message">
                            <p><T content={translations.formSuccess} lang={lang} /></p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="form-group">
                                <label htmlFor="name"><T content={translations.formName} lang={lang} /></label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={errors.name ? 'error' : ''} required />
                                {errors.name && <p className="error-message">{errors.name}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="email"><T content={translations.formEmail} lang={lang} /></label>
                                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} required />
                                {errors.email && <p className="error-message">{errors.email}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="message"><T content={translations.formMessage} lang={lang} /></label>
                                <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} className={errors.message ? 'error' : ''} required></textarea>
                                {errors.message && <p className="error-message">{errors.message}</p>}
                            </div>
                            <button type="submit" className="cta-button"><T content={translations.formSubmit} lang={lang} /></button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Main App Component ---
const App = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [initialProductFilter, setInitialProductFilter] = useState('featured');

  const translations = {
    // Nav & General
    navHome: { en: 'Home', ar: 'الرئيسية' },
    navAbout: { en: 'About Us', ar: 'من نحن' },
    navProducts: { en: 'Products', ar: 'المنتجات' },
    navServices: { en: 'Services', ar: 'الخدمات' },
    navFAQ: { en: 'FAQ', ar: 'الأسئلة الشائعة' },
    navContact: { en: 'Contact Us', ar: 'تواصل معنا' },
    heroButton: { en: 'Explore Our Products', ar: 'اكتشف منتجاتنا' },
    productViewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
    // Home Page
    homeAboutTitle: { en: 'Wheel of Excellence', ar: 'عجلة التميز' },
    homeAboutText: { en: 'Wheel of Excellence Trading Est. is a leading Saudi company specializing in importing and distributing high-quality medical equipment and supplies for people with disabilities. We are committed to providing the latest global technologies to enhance the quality of life for our customers.', ar: 'مؤسسة عجلة التميز التجارية هي شركة سعودية رائدة متخصصة في استيراد وتوزيع الأجهزة والمستلزمات الطبية عالية الجودة للأشخاص ذوي الإعاقة. نلتزم بتوفير أحدث التقنيات العالمية لتعزيز جودة الحياة لعملائنا.'},
    homeAboutButton: { en: 'Learn More', ar: 'اعرف المزيد' },
    homeAboutImageAlt: { en: 'Technician adjusting a wheelchair', ar: 'فني يقوم بتعديل كرسي متحرك' },
    homeProductsTitle: { en: 'Featured Products', ar: 'منتجاتنا المميزة' },
    homeProductsSubtitle: { en: 'Discover our curated selection of high-performance and reliable mobility solutions.', ar: 'اكتشف مجموعتنا المختارة من حلول التنقل الموثوقة وعالية الأداء.' },
    homeProductsButton: { en: 'View All Products', ar: 'عرض جميع المنتجات' },
    homeServicesTitle: { en: 'Our Services', ar: 'خدماتنا' },
    homePartnersTitle: { en: 'Our Partners', ar: 'شركاؤنا' },
    // Products Page
    productSearchPlaceholder: { en: 'Search by name, brand, or category...', ar: 'ابحث بالاسم، الماركة، أو الفئة...' },
    productNoResults: { en: 'No products found matching your criteria.', ar: 'لم يتم العثور على منتجات تطابق بحثك.' },
    // Product Modal
    productFeatures: { en: 'Features', ar: 'المميزات' },
    productOrigin: { en: 'Country of Origin', ar: 'بلد الصنع' },
    productContact: { en: 'Contact for Price', ar: 'تواصل لمعرفة السعر' },
    // About Page
    aboutText1: { en: 'Established with a vision to empower individuals with mobility challenges, Wheel of Excellence has become a trusted name in the healthcare sector across Saudi Arabia and the Middle East.', ar: 'تأسست مؤسسة عجلة التميز برؤية لتمكين الأفراد الذين يواجهون تحديات في التنقل، وأصبحت اسمًا موثوقًا به في قطاع الرعاية الصحية في جميع أنحاء المملكة العربية السعودية والشرق الأوسط.' },
    aboutText2: { en: 'Our team of experts carefully selects products from world-renowned manufacturers, ensuring that we offer only the best in terms of quality, durability, and innovation. We work closely with healthcare professionals and end-users to provide tailored solutions that meet specific needs.', ar: 'يقوم فريق خبرائنا باختيار المنتجات بعناية من أشهر المصنعين العالميين، مما يضمن أننا نقدم الأفضل فقط من حيث الجودة والمتانة والابتكار. نحن نعمل بشكل وثيق مع المتخصصين في الرعاية الصحية والمستخدمين النهائيين لتقديم حلول مخصصة تلبي الاحتياجات المحددة.' },
    aboutVisionTitle: { en: 'Our Vision', ar: 'رؤيتنا' },
    aboutVisionText: { en: 'To be the leading provider of mobility solutions in the Middle East, enhancing independence and quality of life for all.', ar: 'أن نكون المزود الرائد لحلول التنقل في الشرق الأوسط، معززين بذلك استقلالية وجودة حياة الجميع.' },
    aboutMissionTitle: { en: 'Our Mission', ar: 'مهمتنا' },
    aboutMissionText: { en: 'To supply the highest quality medical equipment, offer expert consultation, and provide exceptional after-sales service to our valued customers.', ar: 'توفير أجود المعدات الطبية، وتقديم استشارات متخصصة، وخدمة ما بعد البيع استثنائية لعملائنا الكرام.' },
    aboutImageAlt: { en: 'A person using a custom-fitted wheelchair outdoors', ar: 'شخص يستخدم كرسيًا متحركًا مخصصًا في الهواء الطلق' },
    // Services Page
    servicesSubtitle: { en: 'We offer a comprehensive range of services to ensure your mobility equipment meets your needs and remains in perfect condition.', ar: 'نقدم مجموعة شاملة من الخدمات لضمان أن معدات التنقل الخاصة بك تلبي احتياجاتك وتبقى في حالة ممتازة.' },
    // Contact Page
    contactSubtitle: { en: 'We would love to hear from you! Whether you have a question about our products, need assistance, or want to provide feedback, please get in touch.', ar: 'يسعدنا أن نسمع منك! سواء كان لديك سؤال حول منتجاتنا، أو تحتاج إلى مساعدة، أو ترغب في تقديم ملاحظات، يرجى التواصل معنا.' },
    contactInfoTitle: { en: 'Our Information', ar: 'معلوماتنا' },
    contactFormTitle: { en: 'Send us a Message', ar: 'أرسل لنا رسالة' },
    // Form
    formName: { en: 'Your Name', ar: 'الاسم' },
    formEmail: { en: 'Your Email', ar: 'البريد الإلكتروني' },
    formMessage: { en: 'Your Message', ar: 'رسالتك' },
    formSubmit: { en: 'Send Message', ar: 'إرسال' },
    formErrorName: { en: 'Name is required.', ar: 'الاسم مطلوب.' },
    formErrorEmail: { en: 'Email is required.', ar: 'البريد الإلكتروني مطلوب.' },
    formErrorEmailInvalid: { en: 'Please enter a valid email.', ar: 'الرجاء إدخال بريد إلكتروني صالح.' },
    formErrorMessage: { en: 'Message is required.', ar: 'الرسالة مطلوبة.' },
    formSuccess: { en: 'Thank you for your message! We will get back to you soon.', ar: 'شكراً لرسالتك! سوف نتصل بك قريبا.' },
    // Footer
    footerSlogan: { en: 'Advanced solutions for a better life.', ar: 'حلول متقدمة لحياة أفضل.' },
    footerLinks: { en: 'Quick Links', ar: 'روابط سريعة' },
    footerSocial: { en: 'Follow Us', ar: 'تابعنا' },
    footerRights: { en: 'Wheel of Excellence Trading Est. All rights reserved.', ar: 'مؤسسة عجلة التميز التجارية. جميع الحقوق محفوظة.' },
    // Categories
    categoryFeatured: { en: 'Featured', ar: 'المميزة' },
    categorySportLightweight: { en: 'Sport & Ultra Lightweight', ar: 'رياضية خفيفة جداً' },
    categoryLightweight: { en: 'Lightweight', ar: 'خفيفة الوزن' },
    categoryElectric: { en: 'Electric', ar: 'كهربائية' },
    categoryChildren: { en: 'Children', ar: 'للأطفال' },
    categoryStandard: { en: 'Standard', ar: 'عادية' },
    categoryBathroom: { en: 'Bathroom', ar: 'للحمام' },
    categoryAccessories: { en: 'Accessories', ar: 'إكسسوارات' },
    // ARIA Labels & Accessibility
    ariaHomepage: { en: 'Go to homepage', ar: 'الانتقال إلى الصفحة الرئيسية' },
    ariaSwitchLang: { en: 'Switch to Arabic', ar: 'التحويل إلى اللغة العربية' },
    ariaOpenMenu: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
    ariaCloseMenu: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' },
    ariaCloseModal: { en: 'Close product details', ar: 'إغلاق تفاصيل المنتج' },
    ariaZoomIn: { en: 'Zoom in on image', ar: 'تكبير الصورة' },
    ariaZoomOut: { en: 'Zoom out of image', ar: 'تصغير الصورة' },
    ariaViewImage: { en: 'View image', ar: 'عرض الصورة' },
    thumbnailAlt: { en: 'Product thumbnail', ar: 'صورة مصغرة للمنتج' },
    ariaContactForPrice: { en: 'Contact us for product pricing', ar: 'تواصل معنا لمعرفة سعر المنتج' },
    ariaFollowFacebook: { en: 'Follow us on Facebook', ar: 'تابعنا على فيسبوك' },
    ariaFollowTwitter: { en: 'Follow us on Twitter', ar: 'تابعنا على تويتر' },
    ariaFollowInstagram: { en: 'Follow us on Instagram', ar: 'تابعنا على انستغرام' },
    ariaScrollToTop: { en: 'Scroll to top of page', ar: 'الانتقال إلى أعلى الصفحة' },
    ariaGoToSlide: { en: 'Go to slide', ar: 'الانتقال إلى الشريحة' },
    ariaProductCategories: { en: 'Product categories', ar: 'فئات المنتجات' },
    ariaSadFace: { en: 'Sad face emoji', ar: 'وجه حزين' },
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('./data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();
        setData(jsonData);
      } catch (error) {
        console.error("Could not fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const splashScreen = document.getElementById('splash-screen');
    const root = document.getElementById('root');
    if (splashScreen && root && !loading) {
      setTimeout(() => {
        splashScreen.classList.add('fade-out');
        root.classList.add('visible');
        splashScreen.addEventListener('transitionend', () => {
          if (splashScreen) {
              splashScreen.style.display = 'none';
          }
        });
      }, 500); 
    }
  }, [loading]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.className = lang === 'ar' ? 'rtl' : '';
  }, [lang]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    if (!data) return null;
    switch(currentPage) {
        case 'home':
            return <HomePage data={data} lang={lang} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} translations={translations} />;
        case 'about':
            return <AboutPage lang={lang} translations={translations} />;
        case 'products':
            return <ProductsPage products={data.products} lang={lang} setSelectedProduct={setSelectedProduct} initialFilter={initialProductFilter} translations={translations} />;
        case 'services':
            return <ServicesPage services={data.services} lang={lang} translations={translations} />;
        case 'faq':
            return <FAQPage faqs={data.faq} lang={lang} translations={translations} />;
        case 'contact':
            return <ContactPage lang={lang} translations={translations} />;
        default:
            return <HomePage data={data} lang={lang} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} translations={translations} />;
    }
  };

  if (loading) {
    return null; 
  }

  return (
    <>
      <Header
        lang={lang}
        setLang={setLang}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setInitialProductFilter={setInitialProductFilter}
        translations={translations}
      />
      <main>
        {renderPage()}
      </main>
      <Footer
        lang={lang}
        setLang={setLang}
        setCurrentPage={setCurrentPage}
        translations={translations}
      />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        lang={lang}
        translations={translations}
      />
      <ScrollToTopButton translations={translations} lang={lang} />
    </>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
}
