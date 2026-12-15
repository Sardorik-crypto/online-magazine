import React, { useState, useEffect, createContext, useContext } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Check,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  Zap,
  ChevronRight,
  CheckCircle2,
  X,
  Menu,
  Search,
  SlidersHorizontal,
  Shield,
  Edit3,
  RotateCcw,
  PackagePlus
} from 'lucide-react';

// ============================================================================
// ДАННЫЕ ТОВАРОВ (Начальный каталог смартфонов: iPhone, Samsung, Xiaomi)
// ============================================================================
const INITIAL_PRODUCTS = [
  // iPhone
  {
    id: 'iphone-16-pro-max',
    brand: 'iphone',
    brandName: 'Apple',
    name: 'iPhone 16 Pro Max',
    specs: '256 ГБ • Титановый пустынный',
    price: 149990,
    tag: 'Хит продаж',
    description: 'Дисплей Super Retina XDR 6.9", чип A18 Pro, кнопка управления камерой и невероятная автономность.',
    visual: {
      frameColor: '#8e8275',
      screenGradient: 'from-amber-950 via-stone-900 to-amber-700',
      accentGlow: 'bg-amber-400/30',
      cameraType: 'triple-pro',
      island: true
    }
  },
  {
    id: 'iphone-16-pro',
    brand: 'iphone',
    brandName: 'Apple',
    name: 'iPhone 16 Pro',
    specs: '128 ГБ • Натуральный титан',
    price: 129990,
    tag: 'Новинка',
    description: 'Компактный флагман из титана Grade 5 с записью видео 4K 120 кадров/с в формате Dolby Vision.',
    visual: {
      frameColor: '#a6a29a',
      screenGradient: 'from-slate-900 via-zinc-800 to-stone-600',
      accentGlow: 'bg-slate-300/30',
      cameraType: 'triple-pro',
      island: true
    }
  },
  {
    id: 'iphone-16',
    brand: 'iphone',
    brandName: 'Apple',
    name: 'iPhone 16',
    specs: '128 ГБ • Ультрамарин',
    price: 99990,
    tag: null,
    description: 'Яркий дизайн, мощный процессор A18, кнопка действия и обновленная система двух камер.',
    visual: {
      frameColor: '#4f6bed',
      screenGradient: 'from-indigo-950 via-blue-700 to-cyan-400',
      accentGlow: 'bg-blue-400/40',
      cameraType: 'dual-vertical',
      island: true
    }
  },
  {
    id: 'iphone-15-pro',
    brand: 'iphone',
    brandName: 'Apple',
    name: 'iPhone 15 Pro',
    specs: '256 ГБ • Синий титан',
    price: 109990,
    tag: 'Выгодно',
    description: 'Легкий титановый корпус, чип A17 Pro с аппаратной трассировкой лучей и разъем USB-C.',
    visual: {
      frameColor: '#364152',
      screenGradient: 'from-slate-950 via-blue-950 to-sky-700',
      accentGlow: 'bg-sky-500/30',
      cameraType: 'triple-pro',
      island: true
    }
  },

  // Samsung
  {
    id: 'samsung-s24-ultra',
    brand: 'samsung',
    brandName: 'Samsung',
    name: 'Galaxy S24 Ultra',
    specs: '512 ГБ • Титановый серый',
    price: 134990,
    tag: 'Galaxy AI',
    description: 'Встроенное перо S Pen, титановая рамка, плоский дисплей QHD+ и камера 200 МП с ИИ-зумом.',
    visual: {
      frameColor: '#787672',
      screenGradient: 'from-zinc-950 via-amber-900/60 to-yellow-500/80',
      accentGlow: 'bg-amber-400/30',
      cameraType: 'samsung-ultra',
      island: false
    }
  },
  {
    id: 'samsung-z-fold-6',
    brand: 'samsung',
    brandName: 'Samsung',
    name: 'Galaxy Z Fold6',
    specs: '512 ГБ • Серебристый',
    price: 179990,
    tag: 'Складной',
    description: 'Огромный 7.6-дюймовый экран в кармане. Идеален для многозадачности и работы с Galaxy AI.',
    visual: {
      frameColor: '#cbd5e1',
      screenGradient: 'from-slate-900 via-indigo-900 to-purple-500',
      accentGlow: 'bg-purple-400/30',
      cameraType: 'samsung-pill',
      island: false
    }
  },
  {
    id: 'samsung-s24-plus',
    brand: 'samsung',
    brandName: 'Samsung',
    name: 'Galaxy S24+',
    specs: '256 ГБ • Фиолетовый кобальт',
    price: 94990,
    tag: 'Популярный',
    description: 'Ультратонкие рамки, экран Dynamic AMOLED 2X 120 Гц и интеллектуальный перевод звонков в реальном времени.',
    visual: {
      frameColor: '#5b4b8a',
      screenGradient: 'from-purple-950 via-violet-800 to-fuchsia-500',
      accentGlow: 'bg-violet-400/35',
      cameraType: 'samsung-triple',
      island: false
    }
  },
  {
    id: 'samsung-z-flip-6',
    brand: 'samsung',
    brandName: 'Samsung',
    name: 'Galaxy Z Flip6',
    specs: '256 ГБ • Мятный',
    price: 99990,
    tag: 'Стиль',
    description: 'Компактный складной смартфон с внешним FlexWindow экраном и камерой 50 МП.',
    visual: {
      frameColor: '#86efac',
      screenGradient: 'from-emerald-950 via-teal-700 to-emerald-300',
      accentGlow: 'bg-emerald-400/35',
      cameraType: 'dual-vertical',
      island: false
    }
  },

  // Xiaomi
  {
    id: 'xiaomi-14-ultra',
    brand: 'xiaomi',
    brandName: 'Xiaomi',
    name: 'Xiaomi 14 Ultra',
    specs: '512 ГБ • Черная экокожа',
    price: 119990,
    tag: 'Оптика Leica',
    description: 'Профессиональная квадрокамера Leica Summilux с дюймовым сенсором Sony LYT-900 и переменной диафрагмой.',
    visual: {
      frameColor: '#27272a',
      screenGradient: 'from-neutral-950 via-red-950 to-orange-600',
      accentGlow: 'bg-orange-500/30',
      cameraType: 'xiaomi-circle',
      island: false
    }
  },
  {
    id: 'xiaomi-14',
    brand: 'xiaomi',
    brandName: 'Xiaomi',
    name: 'Xiaomi 14',
    specs: '256 ГБ • Нефритовый зеленый',
    price: 79990,
    tag: 'Компакт',
    description: 'Идеальная эргономика 6.36", флагманский процессор Snapdragon 8 Gen 3 и зарядка 90 Вт за 31 минуту.',
    visual: {
      frameColor: '#4d7c6f',
      screenGradient: 'from-teal-950 via-emerald-800 to-lime-400',
      accentGlow: 'bg-teal-400/35',
      cameraType: 'xiaomi-square',
      island: false
    }
  },
  {
    id: 'xiaomi-14t-pro',
    brand: 'xiaomi',
    brandName: 'Xiaomi',
    name: 'Xiaomi 14T Pro',
    specs: '512 ГБ • Титановый синий',
    price: 69990,
    tag: 'Топ за свои деньги',
    description: 'Дисплей 144 Гц с пиковой яркостью 4000 нит, оптика Leica и молниеносная зарядка 120 Вт.',
    visual: {
      frameColor: '#475569',
      screenGradient: 'from-slate-950 via-cyan-900 to-blue-400',
      accentGlow: 'bg-cyan-400/35',
      cameraType: 'xiaomi-square',
      island: false
    }
  },
  {
    id: 'xiaomi-redmi-note-13-pro-plus',
    brand: 'xiaomi',
    brandName: 'Xiaomi',
    name: 'Redmi Note 13 Pro+ 5G',
    specs: '256 ГБ • Лунный белый',
    price: 42990,
    tag: 'Бестселлер',
    description: 'Изогнутый AMOLED-экран 1.5K, основная камера 200 МП с OIS и защита от воды IP68.',
    visual: {
      frameColor: '#e2e8f0',
      screenGradient: 'from-indigo-950 via-sky-800 to-pink-300',
      accentGlow: 'bg-pink-300/40',
      cameraType: 'samsung-triple',
      island: false
    }
  }
];

const VISUAL_PRESETS = {
  iphone: {
    frameColor: '#8e8275',
    screenGradient: 'from-amber-950 via-stone-900 to-amber-700',
    accentGlow: 'bg-amber-400/30',
    cameraType: 'triple-pro',
    island: true
  },
  samsung: {
    frameColor: '#787672',
    screenGradient: 'from-zinc-950 via-amber-900/60 to-yellow-500/80',
    accentGlow: 'bg-amber-400/30',
    cameraType: 'samsung-ultra',
    island: false
  },
  xiaomi: {
    frameColor: '#27272a',
    screenGradient: 'from-neutral-950 via-red-950 to-orange-600',
    accentGlow: 'bg-orange-500/30',
    cameraType: 'xiaomi-circle',
    island: false
  }
};

const CATEGORIES = [
  {
    slug: 'iphone',
    title: 'iPhone',
    subtitle: 'Титановая мощь и экосистема Apple',
    badge: 'iOS 18',
    accent: 'from-slate-900 to-slate-700',
    bgSoft: 'bg-slate-100'
  },
  {
    slug: 'samsung',
    title: 'Samsung',
    subtitle: 'Galaxy AI и инновационные экраны',
    badge: 'Galaxy AI',
    accent: 'from-blue-600 to-indigo-700',
    bgSoft: 'bg-blue-50'
  },
  {
    slug: 'xiaomi',
    title: 'Xiaomi',
    subtitle: 'Легендарная оптика Leica и скорость',
    badge: 'HyperOS',
    accent: 'from-orange-500 to-amber-600',
    bgSoft: 'bg-orange-50'
  }
];

// ============================================================================
// КОНТЕКСТ МАГАЗИНА (Товары CRUD, Корзина, Избранное, Уведомления)
// ============================================================================
const StoreContext = createContext();

const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [favorites, setFavorites] = useState(['iphone-16-pro-max']);
  const [cart, setCart] = useState([
    { productId: 'iphone-16-pro-max', quantity: 1 }
  ]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // CRUD: Создание (Create)
  const addProduct = (newProductData) => {
    const brandMap = {
      iphone: 'Apple',
      samsung: 'Samsung',
      xiaomi: 'Xiaomi'
    };
    const newProduct = {
      id: `${newProductData.brand}-${Date.now()}`,
      brand: newProductData.brand,
      brandName: brandMap[newProductData.brand] || 'Apple',
      name: newProductData.name.trim(),
      specs: newProductData.specs.trim() || '256 ГБ • Базовая версия',
      price: Number(newProductData.price) || 0,
      tag: newProductData.tag.trim() || null,
      description:
        newProductData.description.trim() ||
        'Современный флагманский смартфон с передовыми характеристиками.',
      visual:
        VISUAL_PRESETS[newProductData.brand] || VISUAL_PRESETS.iphone
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Смартфон «${newProduct.name}» добавлен в каталог`, 'success');
  };

  // CRUD: Обновление (Update)
  const updateProduct = (id, updatedData) => {
    const brandMap = {
      iphone: 'Apple',
      samsung: 'Samsung',
      xiaomi: 'Xiaomi'
    };
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const brandChanged = item.brand !== updatedData.brand;
        return {
          ...item,
          brand: updatedData.brand,
          brandName: brandMap[updatedData.brand] || item.brandName,
          name: updatedData.name.trim(),
          specs: updatedData.specs.trim(),
          price: Number(updatedData.price) || 0,
          tag: updatedData.tag.trim() || null,
          description: updatedData.description.trim(),
          visual: brandChanged
            ? VISUAL_PRESETS[updatedData.brand] || item.visual
            : item.visual
        };
      })
    );
    showToast(`Изменения для «${updatedData.name}» сохранены`, 'success');
  };

  // CRUD: Удаление (Delete)
  const deleteProduct = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    setCart((prev) => prev.filter((item) => item.productId !== id));
    if (target) {
      showToast(`«${target.name}» удалён из каталога`, 'info');
    }
  };

  // Сброс каталога к исходным товарам
  const resetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast('Каталог восстановлен до исходного состояния', 'info');
  };

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`«${product.name}» удалён из избранного`, 'info');
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`«${product.name}» добавлен в избранное`, 'heart');
        return [...prev, product.id];
      }
    });
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    showToast(`«${product.name}» добавлен в корзину`, 'cart');
  };

  const updateCartQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast('Товар удалён из корзины', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        favorites,
        cart,
        totalCartItems,
        toggleFavorite,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

const useStore = () => useContext(StoreContext);

const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
};

// ============================================================================
// КОМПОНЕНТ ВИЗУАЛИЗАЦИИ СМАРТФОНА
// ============================================================================
const PhoneRender = ({ visual, brand, size = 'md' }) => {
  const dimensions =
    size === 'lg'
      ? 'w-44 h-80 sm:w-52 sm:h-96 rounded-[2.4rem]'
      : size === 'sm'
      ? 'w-16 h-28 rounded-[1rem]'
      : 'w-36 h-64 rounded-[2rem]';

  return (
    <div className="relative flex items-center justify-center select-none py-2">
      <div
        className={`absolute inset-4 rounded-full blur-2xl opacity-70 transition-transform duration-500 group-hover:scale-110 ${visual.accentGlow}`}
      />

      <div
        style={{ borderColor: visual.frameColor }}
        className={`relative ${dimensions} bg-neutral-950 border-[3.5px] shadow-2xl overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]`}
      >
        <div
          className={`w-full h-full bg-gradient-to-br ${visual.screenGradient} relative overflow-hidden flex flex-col justify-between p-2.5`}
        >
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/15 blur-xl" />
          <div className="absolute bottom-6 -left-6 w-24 h-24 rounded-full bg-white/10 blur-lg" />

          <div className="w-full flex justify-center pt-0.5 z-10">
            {visual.island ? (
              <div
                className={`${
                  size === 'sm' ? 'w-5 h-1.5' : 'w-12 h-3.5'
                } bg-black rounded-full flex items-center justify-end px-1 shadow-inner`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-950 border border-indigo-500/40" />
              </div>
            ) : (
              <div
                className={`${
                  size === 'sm' ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'
                } bg-black rounded-full border border-white/10`}
              />
            )}
          </div>

          {size !== 'sm' && (
            <div className="text-center z-10 my-auto">
              <div className="text-white/95 font-semibold tracking-tight text-2xl leading-none drop-shadow">
                09:41
              </div>
              <div className="text-white/60 text-[9px] uppercase tracking-widest mt-1 font-medium">
                {brand}
              </div>
            </div>
          )}

          <div className="w-full flex justify-center pb-0.5 z-10">
            <div
              className={`${
                size === 'sm' ? 'w-6 h-0.5' : 'w-14 h-1'
              } bg-white/60 rounded-full`}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
        </div>
      </div>

      {size !== 'sm' && (
        <div
          style={{ borderColor: visual.frameColor }}
          className="absolute -right-2 bottom-5 w-11 h-11 rounded-2xl bg-neutral-900/90 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1"
        >
          {visual.cameraType === 'xiaomi-circle' ? (
            <div className="w-8 h-8 rounded-full bg-neutral-950 border border-amber-500/40 flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-blue-950 to-cyan-400/50 border border-white/20" />
            </div>
          ) : visual.cameraType === 'triple-pro' ? (
            <div className="grid grid-cols-2 gap-1 p-1">
              <div className="w-3 h-3 rounded-full bg-neutral-950 border border-white/25" />
              <div className="w-3 h-3 rounded-full bg-neutral-950 border border-white/25 translate-y-1.5" />
              <div className="w-3 h-3 rounded-full bg-neutral-950 border border-white/25" />
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <div className="w-3 h-3 rounded-full bg-neutral-950 border border-white/30" />
              <div className="w-3 h-3 rounded-full bg-neutral-950 border border-white/30" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ХЭДЕР (Лого слева -> Главная, 3 категории + Избранное + Корзина справа)
// ============================================================================
const Header = () => {
  const { favorites, totalCartItems } = useStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Логотип слева -> переход на главную страницу */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-slate-900 via-blue-900 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-900/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-none">
                Aura<span className="text-blue-600">Mobile</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase mt-0.5">
                Flagship Store
              </span>
            </div>
          </Link>

          {/* Правая часть хэдера: 3 категории + Избранное + Корзина */}
          <div className="flex items-center gap-2 sm:gap-6">
            <nav className="hidden md:flex items-center bg-slate-100/90 p-1.5 rounded-full border border-slate-200/60">
              {CATEGORIES.map((cat) => {
                const active = isActive(`/${cat.slug}`);
                return (
                  <Link
                    key={cat.slug}
                    to={`/${cat.slug}`}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm scale-[1.02]'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    {cat.title}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {/* Быстрый вход в Админ-панель */}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Админ-панель"
                className={`p-2.5 sm:px-3.5 sm:py-2.5 rounded-full border transition-all duration-300 flex items-center gap-1.5 ${
                  isActive('/admin')
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:border-slate-900 hover:text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span className="hidden xl:inline text-sm font-semibold">
                  Админ
                </span>
              </Link>

              {/* Избранное */}
              <Link
                to="/favorites"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Избранное"
                className={`relative p-2.5 sm:px-3.5 sm:py-2.5 rounded-full border transition-all duration-300 flex items-center gap-2 ${
                  isActive('/favorites')
                    ? 'bg-rose-50 border-rose-200 text-rose-600 shadow-sm'
                    : 'bg-white border-slate-200/80 text-slate-700 hover:border-rose-200 hover:text-rose-600 hover:bg-rose-50/40'
                }`}
              >
                <Heart
                  className={`w-5 h-5 transition-transform duration-300 ${
                    favorites.length > 0
                      ? 'fill-rose-500 text-rose-500 scale-110'
                      : ''
                  }`}
                />
                <span className="hidden lg:inline text-sm font-semibold">
                  Избранное
                </span>
                {favorites.length > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Корзина */}
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Корзина"
                className={`relative p-2.5 sm:px-4 sm:py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 ${
                  isActive('/cart')
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                    : 'bg-slate-900 text-white hover:bg-blue-600 shadow-sm'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden lg:inline text-sm font-semibold">
                  Корзина
                </span>
                {totalCartItems > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-slate-900 text-[11px] font-extrabold flex items-center justify-center shadow-sm">
                    {totalCartItems}
                  </span>
                )}
              </Link>

              {/* Кнопка мобильного меню */}
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden p-2.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                aria-label="Открыть категории"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Выпадающее меню для мобильных устройств */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-slate-100 animate-fadeIn">
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => {
                const active = isActive(`/${cat.slug}`);
                return (
                  <Link
                    key={cat.slug}
                    to={`/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2.5 px-3 rounded-2xl text-center text-sm font-semibold transition-all ${
                      active
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// ============================================================================
// КАРТОЧКА СМАРТФОНА
// ============================================================================
const ProductCard = ({ product, index = 0 }) => {
  const { favorites, toggleFavorite, addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div
      style={{ animationDelay: `${index * 65}ms` }}
      className="group relative bg-white rounded-3xl border border-slate-200/80 p-5 flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1.5 transition-all duration-300 animate-slideUp"
    >
      {/* Верхняя панель карточки: тег слева и сердечко избранного справа */}
      <div className="flex items-center justify-between z-10">
        {product.tag ? (
          <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-slate-900 text-white">
            {product.tag}
          </span>
        ) : (
          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">
            {product.brandName}
          </span>
        )}

        <button
          onClick={() => toggleFavorite(product)}
          aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 ${
            isFav
              ? 'bg-rose-50 text-rose-500 shadow-sm ring-1 ring-rose-200'
              : 'bg-slate-100/80 text-slate-400 hover:bg-rose-50 hover:text-rose-500'
          }`}
        >
          <Heart
            className={`w-5 h-5 transition-transform duration-300 ${
              isFav ? 'fill-rose-500 scale-110' : 'group-hover:scale-105'
            }`}
          />
        </button>
      </div>

      {/* Изображение смартфона */}
      <div className="my-4 flex items-center justify-center bg-gradient-to-b from-slate-50/60 to-slate-100/60 rounded-2xl py-5">
        <PhoneRender visual={product.visual} brand={product.brandName} />
      </div>

      {/* Название, характеристики и цена */}
      <div className="space-y-2">
        <div className="text-xs font-medium text-slate-400">
          {product.specs}
        </div>
        <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Цена и кнопка добавления в корзину */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] text-slate-400 block">Цена</span>
          <span className="text-lg sm:text-xl font-extrabold text-slate-900">
            {formatPrice(product.price)}
          </span>
        </div>

        <button
          onClick={handleAdd}
          className={`px-4 py-2.5 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all duration-300 active:scale-95 ${
            justAdded
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
              : 'bg-slate-900 text-white hover:bg-blue-600 shadow-sm hover:shadow-md hover:shadow-blue-600/20'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4" />
              <span>Добавлено</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>В корзину</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// ГЛАВНАЯ СТРАНИЦА ('/')
// ============================================================================
const HomePage = () => {
  const { products } = useStore();
  const featured = products.slice(0, 4);
  const heroPhone = products[0] || INITIAL_PRODUCTS[0];

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      {/* Hero-баннер */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-blue-200">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Новая коллекция флагманов 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Технологии будущего в{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">
                ваших руках
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Официальные смартфоны iPhone, Samsung Galaxy и Xiaomi с
              гарантией, мгновенной доставкой и сервисом премиум-класса.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/iphone"
                className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Смотреть iPhone</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/samsung"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/15 transition-all duration-300"
              >
                Samsung Galaxy
              </Link>
              <Link
                to="/xiaomi"
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/15 transition-all duration-300"
              >
                Xiaomi
              </Link>
            </div>
          </div>

          {/* Витринный смартфон справа */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="group relative flex items-center justify-center p-6">
              <PhoneRender
                visual={heroPhone.visual}
                brand={heroPhone.brandName}
                size="lg"
              />
              <div className="absolute -left-2 sm:-left-6 top-10 bg-white/15 backdrop-blur-xl border border-white/20 px-4 py-2.5 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="text-[11px] text-blue-200 font-medium">
                  Флагман года
                </div>
                <div className="text-sm font-bold text-white">
                  {heroPhone.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 категории брендов */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Выберите бренд
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-1">
              Переходите в разделы каталога в один клик
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/${cat.slug}`}
              className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[210px]"
            >
              <div
                className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-gradient-to-br ${cat.accent} opacity-10 group-hover:scale-125 transition-transform duration-500`}
              />

              <div className="flex items-center justify-between">
                <span
                  className={`px-3.5 py-1 rounded-full text-xs font-bold ${cat.bgSoft} text-slate-800`}
                >
                  {cat.badge}
                </span>
                <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-slate-900 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1.5">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Популярные модели */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Популярные смартфоны
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-1">
              Лидеры продаж этого месяца во всех категориях
            </p>
          </div>
          <Link
            to="/iphone"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
          >
            <span>Весь каталог iPhone</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* Преимущества магазина */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Официальная гарантия</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Только оригинальные устройства с проверкой серийного номера перед
              оплатой.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Доставка за 2 часа</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Бережная экспресс-доставка курьером в день оформления заказа.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Trade-In за 15 минут</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              Обменяйте ваш старый смартфон на новый со скидкой до 60%.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// СТРАНИЦА КАТЕГОРИИ СМАРТФОНОВ ('/iphone', '/samsung', '/xiaomi')
// ============================================================================
const CategoryPage = ({ brandSlug }) => {
  const { products } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    setSearchQuery('');
    setSortBy('default');
  }, [brandSlug]);

  const categoryInfo =
    CATEGORIES.find((c) => c.slug === brandSlug) || CATEGORIES[0];

  const filteredProducts = products
    .filter(
      (p) =>
        p.brand === brandSlug &&
        (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.specs.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <div className="space-y-8 pb-16 animate-fadeIn">
      {/* Хлебные крошки */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900 transition-colors">
          Главная
        </Link>
        <ChevronRight className="w-4 h-4 text-slate-400" />
        <span className="font-semibold text-slate-900">
          {categoryInfo.title}
        </span>
      </div>

      {/* Заголовок категории */}
      <div
        className={`rounded-[2rem] bg-gradient-to-r ${categoryInfo.accent} text-white p-8 sm:p-10 shadow-xl relative overflow-hidden`}
      >
        <div className="absolute right-0 top-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-3">
              {categoryInfo.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Смартфоны {categoryInfo.title}
            </h1>
            <p className="text-white/80 text-sm sm:text-base mt-1.5">
              {categoryInfo.subtitle}
            </p>
          </div>
          <div className="bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl text-sm font-semibold self-start sm:self-center">
            Найдено моделей: {filteredProducts.length}
          </div>
        </div>
      </div>

      {/* Панель поиска и сортировки */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-grow max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Поиск по моделям ${categoryInfo.title}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            <option value="default">По популярности</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
          </select>
        </div>
      </div>

      {/* Сетка карточек смартфонов */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3">
          <p className="text-lg font-bold text-slate-900">
            По вашему запросу ничего не найдено
          </p>
          <p className="text-sm text-slate-500">
            Попробуйте изменить поисковый запрос или сбросить фильтр.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
          >
            Сбросить поиск
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// СТРАНИЦА ИЗБРАННОГО ('/favorites')
// ============================================================================
const FavoritesPage = () => {
  const { products, favorites } = useStore();
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900 transition-colors">
          Главная
        </Link>
        <ChevronRight className="w-4 h-4 text-slate-400" />
        <span className="font-semibold text-slate-900">Избранное</span>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Избранные смартфоны
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1">
            Модели, которые вы отметили сердечком
          </p>
        </div>
        {favoriteProducts.length > 0 && (
          <span className="px-4 py-2 rounded-full bg-rose-50 text-rose-600 text-sm font-bold">
            {favoriteProducts.length} шт.
          </span>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 sm:p-16 text-center max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            В избранном пока пусто
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Нажимайте на сердечко в карточках смартфонов, чтобы сохранить
            понравившиеся модели и вернуться к ним позже.
          </p>
          <div className="pt-2">
            <Link
              to="/iphone"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              <span>Перейти в каталог</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// СТРАНИЦА КОРЗИНЫ ('/cart')
// ============================================================================
const CartPage = () => {
  const { products, cart, updateCartQuantity, removeFromCart, clearCart } =
    useStore();
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const navigate = useNavigate();

  const cartDetails = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean);

  const subtotal = cartDetails.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderModalOpen(true);
    clearCart();
  };

  const handleCloseModal = () => {
    setOrderModalOpen(false);
    navigate('/');
  };

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900 transition-colors">
          Главная
        </Link>
        <ChevronRight className="w-4 h-4 text-slate-400" />
        <span className="font-semibold text-slate-900">Корзина</span>
      </div>

      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
        Корзина покупок
      </h1>

      {cartDetails.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 sm:p-16 text-center max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Ваша корзина пуста
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Выберите флагманский смартфон из нашего каталога iPhone, Samsung или
            Xiaomi и добавьте его в корзину.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              <span>Вернуться к покупкам</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Список товаров */}
          <div className="lg:col-span-8 space-y-4">
            {cartDetails.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="bg-slate-50 rounded-2xl p-2 shrink-0">
                    <PhoneRender
                      visual={product.visual}
                      brand={product.brandName}
                      size="sm"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-blue-600">
                      {product.brandName}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {product.specs}
                    </p>
                    <div className="text-sm font-bold text-slate-900 mt-2 sm:hidden">
                      {formatPrice(product.price * quantity)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full">
                    <button
                      onClick={() => updateCartQuantity(product.id, -1)}
                      className="w-8 h-8 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors"
                      aria-label="Уменьшить количество"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(product.id, 1)}
                      className="w-8 h-8 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-colors"
                      aria-label="Увеличить количество"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="hidden sm:block text-right min-w-[115px]">
                    <div className="text-base font-extrabold text-slate-900">
                      {formatPrice(product.price * quantity)}
                    </div>
                    {quantity > 1 && (
                      <div className="text-[11px] text-slate-400">
                        {formatPrice(product.price)} / шт.
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                    title="Удалить из корзины"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Итоговый блок оформления */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-6 sticky top-24">
            <h2 className="text-xl font-extrabold text-slate-900">
              Итого по заказу
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>
                  Товары ({cartDetails.reduce((s, i) => s + i.quantity, 0)} шт.)
                </span>
                <span className="font-semibold text-slate-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Экспресс-доставка</span>
                <span className="font-semibold text-emerald-600">Бесплатно</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between">
              <span className="text-base font-bold text-slate-900">
                К оплате
              </span>
              <span className="text-2xl font-extrabold text-slate-900">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/25 transition-all duration-300 active:scale-[0.98]"
            >
              Оформить заказ
            </button>

            <p className="text-xs text-slate-400 text-center leading-relaxed">
              Нажимая кнопку, вы соглашаетесь с условиями доставки и
              гарантийного обслуживания AuraMobile.
            </p>
          </div>
        </div>
      )}

      {/* Модальное окно успешного заказа */}
      {orderModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center space-y-5 shadow-2xl animate-slideUp">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Заказ успешно оформлен!
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Спасибо за покупку в{' '}
              <span className="font-semibold text-slate-800">AuraMobile</span>!
              Наш менеджер свяжется с вами в течение 5 минут для подтверждения
              времени доставки.
            </p>
            <button
              onClick={handleCloseModal}
              className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-sm transition-colors"
            >
              На главную страницу
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// АДМИН-ПАНЕЛЬ С ПОЛНЫМ CRUD ('/admin')
// ============================================================================
const AdminPage = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts
  } = useStore();

  const emptyForm = {
    brand: 'iphone',
    name: '',
    specs: '',
    price: '',
    tag: '',
    description: ''
  };

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filterBrand, setFilterBrand] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) return;

    if (editingId) {
      updateProduct(editingId, formData);
      setEditingId(null);
    } else {
      addProduct(formData);
    }
    setFormData(emptyForm);
  };

  const handleStartEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      brand: product.brand,
      name: product.name,
      specs: product.specs,
      price: String(product.price),
      tag: product.tag || '',
      description: product.description
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  const visibleProducts = products.filter((p) => {
    const matchesBrand = filterBrand === 'all' || p.brand === filterBrand;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.specs.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-20 animate-fadeIn">
      {/* Хлебные крошки */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900 transition-colors">
          Главная
        </Link>
        <ChevronRight className="w-4 h-4 text-slate-400" />
        <span className="font-semibold text-slate-900">Админ-панель</span>
      </div>

      {/* Шапка админ-панели */}
      <div className="rounded-[2rem] bg-slate-950 text-white p-8 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-300">
            <Shield className="w-3.5 h-3.5" />
            <span>Панель управления каталогом (CRUD)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Админ-панель AuraMobile
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl">
            Добавляйте новые смартфоны, редактируйте цены и характеристики или
            удаляйте модели. Все изменения мгновенно применяются на сайте.
          </p>
        </div>

        <button
          onClick={resetProducts}
          className="relative z-10 self-start sm:self-center px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-semibold text-white flex items-center gap-2 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Сбросить каталог</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ФОРМА СОЗДАНИЯ / РЕДАКТИРОВАНИЯ (Create & Update) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm lg:sticky lg:top-24">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                  editingId
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-blue-50 text-blue-600'
                }`}
              >
                {editingId ? (
                  <Edit3 className="w-5 h-5" />
                ) : (
                  <PackagePlus className="w-5 h-5" />
                )}
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingId ? 'Редактировать товар' : 'Добавить смартфон'}
                </h2>
                <p className="text-xs text-slate-400">
                  {editingId
                    ? 'Измените поля и нажмите «Сохранить»'
                    : 'Заполните карточку новой модели'}
                </p>
              </div>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
                title="Отменить редактирование"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Категория (Бренд)
              </label>
              <select
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              >
                <option value="iphone">iPhone (Apple)</option>
                <option value="samsung">Samsung</option>
                <option value="xiaomi">Xiaomi</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Название модели *
              </label>
              <input
                type="text"
                required
                placeholder="Например: iPhone 16 Pro Max"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Цена (₽) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="129990"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Бейдж (необязательно)
                </label>
                <input
                  type="text"
                  placeholder="Новинка / Хит"
                  value={formData.tag}
                  onChange={(e) =>
                    setFormData({ ...formData, tag: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Память и цвет
              </label>
              <input
                type="text"
                placeholder="256 ГБ • Титановый серый"
                value={formData.specs}
                onChange={(e) =>
                  setFormData({ ...formData, specs: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Описание
              </label>
              <textarea
                rows="3"
                placeholder="Краткое описание особенностей смартфона..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 resize-none"
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                className={`flex-grow py-3.5 px-5 rounded-2xl font-bold text-sm text-white shadow-lg transition-all duration-300 active:scale-[0.98] ${
                  editingId
                    ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/25'
                }`}
              >
                {editingId ? 'Сохранить изменения' : 'Добавить в каталог'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors"
                >
                  Отмена
                </button>
              )}
            </div>
          </form>
        </div>

        {/* СПИСОК ТОВАРОВ В КАТАЛОГЕ (Read & Delete) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Фильтры и поиск */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl overflow-x-auto">
              {[
                { id: 'all', label: `Все (${products.length})` },
                { id: 'iphone', label: 'iPhone' },
                { id: 'samsung', label: 'Samsung' },
                { id: 'xiaomi', label: 'Xiaomi' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterBrand(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    filterBrand === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex-grow sm:max-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Поиск модели..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </div>

          {/* Карточки управления товарами */}
          <div className="space-y-3">
            {visibleProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center text-slate-500 text-sm">
                В этой категории пока нет товаров. Добавьте первый через форму
                слева!
              </div>
            ) : (
              visibleProducts.map((product) => {
                const isBeingEdited = editingId === product.id;
                const isConfirmingDelete = confirmDeleteId === product.id;

                return (
                  <div
                    key={product.id}
                    className={`bg-white rounded-3xl border p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                      isBeingEdited
                        ? 'border-amber-400 ring-2 ring-amber-400/20 shadow-md'
                        : 'border-slate-200/80 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 rounded-2xl p-1.5 shrink-0">
                        <PhoneRender
                          visual={product.visual}
                          brand={product.brandName}
                          size="sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                            {product.brandName}
                          </span>
                          {product.tag && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600">
                              {product.tag}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {product.specs}
                        </p>
                        <div className="text-sm font-extrabold text-slate-900 pt-0.5">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    </div>

                    {/* Кнопки Update и Delete */}
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      {isConfirmingDelete ? (
                        <div className="flex items-center gap-1.5 bg-rose-50 px-2.5 py-1.5 rounded-2xl border border-rose-200">
                          <span className="text-xs font-semibold text-rose-700 mr-1">
                            Удалить?
                          </span>
                          <button
                            onClick={() => {
                              deleteProduct(product.id);
                              setConfirmDeleteId(null);
                              if (editingId === product.id) handleCancelEdit();
                            }}
                            className="px-2.5 py-1 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
                          >
                            Да
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1 rounded-xl bg-white text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors"
                          >
                            Нет
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => handleStartEdit(product)}
                            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                            title="Редактировать"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Изменить</span>
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(product.id)}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors"
                            title="Удалить"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ (Toast)
// ============================================================================
const ToastNotification = () => {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slideUp pointer-events-none">
      <div className="bg-slate-900/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center gap-3 text-sm font-medium">
        {toast.type === 'heart' ? (
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
        ) : toast.type === 'cart' ? (
          <ShoppingBag className="w-4 h-4 text-blue-400 shrink-0" />
        ) : (
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};

// ============================================================================
// ФУТЕР САЙТА (включая ссылку на Админ-панель)
// ============================================================================
const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <Smartphone className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-900">
            Aura<span className="text-blue-600">Mobile</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-sm text-slate-500">
          <Link to="/" className="hover:text-slate-900 transition-colors">
            Главная
          </Link>
          <Link to="/iphone" className="hover:text-slate-900 transition-colors">
            iPhone
          </Link>
          <Link to="/samsung" className="hover:text-slate-900 transition-colors">
            Samsung
          </Link>
          <Link to="/xiaomi" className="hover:text-slate-900 transition-colors">
            Xiaomi
          </Link>
          <Link to="/favorites" className="hover:text-slate-900 transition-colors">
            Избранное
          </Link>
          <Link to="/cart" className="hover:text-slate-900 transition-colors">
            Корзина
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white font-semibold text-xs transition-all"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Админ-панель</span>
          </Link>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 AuraMobile. Все права защищены.
        </p>
      </div>
    </footer>
  );
};

// ============================================================================
// ПРОКРУТКА ВВЕРХ ПРИ СМЕНЕ МАРШРУТА
// ============================================================================
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// ============================================================================
// ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ (BrowserRouter + Routes + Route)
// ============================================================================
export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50/90 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes slideUp {
              from {
                opacity: 0;
                transform: translateY(16px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            @keyframes bounceSlow {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-6px); }
            }
            .animate-fadeIn {
              animation: fadeIn 0.35s ease-out forwards;
            }
            .animate-slideUp {
              opacity: 0;
              animation: slideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .animate-bounce-slow {
              animation: bounceSlow 3.5s ease-in-out infinite;
            }
          `}</style>

          {/* Шапка сайта */}
          <Header />

          {/* Основной контент со сменой страниц через Routes и Route */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/iphone" element={<CategoryPage brandSlug="iphone" />} />
              <Route path="/samsung" element={<CategoryPage brandSlug="samsung" />} />
              <Route path="/xiaomi" element={<CategoryPage brandSlug="xiaomi" />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          {/* Подвал */}
          <Footer />

          {/* Уведомления */}
          <ToastNotification />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}