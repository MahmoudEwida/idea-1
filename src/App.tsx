import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  AppRoute,
  ATHBAH_STATIC_PAGES,
  AthbahProduct,
  BRAND_INFO,
  CartItem,
  getBlogPostBySlug,
  getCategoryBySlug,
  getProductById,
  StaticPageSlug,
} from './data/athbahData';
import { GlobalAmbientCanvas } from './components/HeroAmbientCanvas';
import { FloatingNavbar } from './components/FloatingNavbar';
import { HeroLookbook } from './components/HeroLookbook';
import { LiquidCollageEditorial } from './components/LiquidCollageEditorial';
import { GradientArcCarouselDemo } from './components/tds/gradient-arc-carousel/Demo';
import { FabricExplorer } from './components/FabricExplorer';
import { LiquidGlitchShowcase } from './components/LiquidGlitchShowcase';
import { CraftsmanshipShowcase } from './components/CraftsmanshipShowcase';
import { ShowroomParallaxSection } from './components/ShowroomParallaxSection';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { ShowroomFooter } from './components/ShowroomFooter';
const CategoryPage = lazy(() =>
  import('./components/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ProductDetailPage = lazy(() =>
  import('./components/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  }))
);
const StaticPageView = lazy(() =>
  import('./components/StaticPageView').then((m) => ({
    default: m.StaticPageView,
  }))
);
const BlogIndexPage = lazy(() =>
  import('./components/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage }))
);
const BlogArticlePage = lazy(() =>
  import('./components/BlogArticlePage').then((m) => ({
    default: m.BlogArticlePage,
  }))
);
const CartCheckoutDrawer = lazy(() =>
  import('./components/CartCheckoutDrawer').then((m) => ({
    default: m.CartCheckoutDrawer,
  }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const SizeGuideModal = lazy(() =>
  import('./components/SizeGuideModal').then((m) => ({
    default: m.SizeGuideModal,
  }))
);

gsap.registerPlugin(ScrollTrigger);

const CART_STORAGE_KEY = 'athbah-abaya-cart-v1';
const WISHLIST_STORAGE_KEY = 'athbah-abaya-wishlist-v1';

const VALID_STATIC_SLUGS: StaticPageSlug[] = [
  'order-policy',
  'return-policy',
  'about',
  'care-instructions',
  'faq',
];

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { type: 'home' };

  const parts = cleaned.split('/').map((s) => decodeURIComponent(s));
  if (parts[0] === 'category' && parts[1]) {
    return { type: 'category', slug: parts[1] };
  }
  if (parts[0] === 'product' && parts[1]) {
    return { type: 'product', id: parts[1] };
  }
  if (
    parts[0] === 'page' &&
    parts[1] &&
    VALID_STATIC_SLUGS.includes(parts[1] as StaticPageSlug)
  ) {
    return { type: 'static', slug: parts[1] as StaticPageSlug };
  }
  if (parts[0] === 'blog' && parts[1]) {
    return { type: 'article', slug: parts[1] };
  }
  if (parts[0] === 'blog') {
    return { type: 'blog' };
  }
  return { type: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.type) {
    case 'home':
      return '#/';
    case 'category':
      return `#/category/${encodeURIComponent(route.slug)}`;
    case 'product':
      return `#/product/${encodeURIComponent(route.id)}`;
    case 'static':
      return `#/page/${encodeURIComponent(route.slug)}`;
    case 'blog':
      return '#/blog';
    case 'article':
      return `#/blog/${encodeURIComponent(route.slug)}`;
  }
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [heroExited, setHeroExited] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>(
    'cart'
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Sync browser hash back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO <title> and meta description dynamically on every route
  useEffect(() => {
    let title = BRAND_INFO.title;
    let description = BRAND_INFO.description;

    if (currentRoute.type === 'category') {
      const cat = getCategoryBySlug(currentRoute.slug);
      if (cat) {
        title = `${cat.name} | ${BRAND_INFO.nameAr}`;
        description = cat.description;
      }
    } else if (currentRoute.type === 'product') {
      const prod = getProductById(currentRoute.id);
      if (prod) {
        title = `${prod.name} | ${BRAND_INFO.nameAr}`;
        description = prod.description;
      }
    } else if (currentRoute.type === 'static') {
      const page = ATHBAH_STATIC_PAGES[currentRoute.slug];
      if (page) {
        title = page.metaTitle;
        description = page.subtitle;
      }
    } else if (currentRoute.type === 'blog') {
      title = `مدونة ${BRAND_INFO.nameAr} — أدلة الأقمشة والمقاسات والعناية بالعبايات`;
      description =
        '١٩ مقالاً ودليلاً متكاملاً من عذبة لاختيار القماش والمقاس والقصّة المناسبة للعباية.';
    } else if (currentRoute.type === 'article') {
      const post = getBlogPostBySlug(currentRoute.slug);
      if (post) {
        title = `${post.cleanTitle} | مدونة ${BRAND_INFO.nameAr}`;
        description = post.description;
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [currentRoute]);

  // Lenis smooth scroll synced with GSAP ScrollTrigger (desktop fine-pointer only; keep native touch momentum on mobile)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll position & refresh ScrollTrigger cleanly on route change
  useEffect(() => {
    if (currentRoute.type !== 'home') {
      setHeroExited(true);
    } else {
      setHeroExited(false);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 220);

    return () => window.clearTimeout(timer);
  }, [currentRoute]);

  // Pause Lenis while modals or cart drawer are open
  useEffect(() => {
    if (cartOpen || searchOpen || sizeGuideOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [cartOpen, searchOpen, sizeGuideOpen]);

  // Persist cart & wishlist
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  const handleNavigate = useCallback((route: AppRoute) => {
    const nextHash = routeToHash(route);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setCurrentRoute(route);
  }, []);

  const handleScrollToY = useCallback((y: number, immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, {
        immediate,
        force: true,
        duration: immediate ? 0 : 1.1,
      });
      ScrollTrigger.update();
    } else {
      window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const addItemToCart = useCallback(
    (options: {
      product: AthbahProduct;
      size: string;
      closure: 'مفتوحة' | 'طقطق مخفي';
      addInnerMard: boolean;
      tailoringNote: string;
      quantity: number;
    }) => {
      const { product, size, closure, addInnerMard, tailoringNote, quantity } =
        options;
      const unitPrice =
        product.price + (addInnerMard ? BRAND_INFO.innerMardFee : 0);
      const cartKey = `${product.id}|${size}|${closure}|${addInnerMard ? 'mard' : 'plain'}|${tailoringNote}`;

      setCartItems((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            shortName: product.shortName,
            price: unitPrice,
            image: product.images[0],
            size,
            closure,
            addInnerMard,
            tailoringNote,
            quantity,
          },
        ];
      });
    },
    []
  );

  const handleQuickAddProduct = useCallback(
    (product: AthbahProduct) => {
      addItemToCart({
        product,
        size: '54',
        closure: product.cutKey === 'blazer' ? 'مفتوحة' : 'طقطق مخفي',
        addInnerMard: false,
        tailoringNote: '',
        quantity: 1,
      });
    },
    [addItemToCart]
  );

  const handleQuickAddWithOptions = useCallback(
    (product: AthbahProduct, size: string, quantity: number) => {
      addItemToCart({
        product,
        size,
        closure: product.cutKey === 'blazer' ? 'مفتوحة' : 'طقطق مخفي',
        addInnerMard: false,
        tailoringNote: '',
        quantity,
      });
    },
    [addItemToCart]
  );

  const handleAddLookProducts = useCallback(
    (products: AthbahProduct[]) => {
      products.forEach((p) => handleQuickAddProduct(p));
    },
    [handleQuickAddProduct]
  );

  const handleBuyNow = useCallback(
    (options: {
      product: AthbahProduct;
      size: string;
      closure: 'مفتوحة' | 'طقطق مخفي';
      addInnerMard: boolean;
      tailoringNote: string;
      quantity: number;
    }) => {
      addItemToCart(options);
      setCartInitialStep('checkout');
      setCartOpen(true);
    },
    [addItemToCart]
  );

  const handleUpdateCartQuantity = useCallback(
    (cartKey: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveCartItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const openCartDrawer = useCallback(() => {
    setCartInitialStep('cart');
    setCartOpen(true);
  }, []);

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const isHome = currentRoute.type === 'home';

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-[#F5F3EF] text-[#111622]"
    >
      {/* Global Silk-Wave & Studio Spotlight Ambient Canvas */}
      <GlobalAmbientCanvas />

      {/* Persistent Floating Glassmorphic Navbar (always visible on inner pages, appears after Hero unpins on Home) */}
      <FloatingNavbar
        visible={!isHome || heroExited}
        currentRoute={currentRoute}
        cartCount={totalCartCount}
        onNavigate={handleNavigate}
        onOpenCart={openCartDrawer}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        {currentRoute.type === 'home' && (
          <div key="home-view" className="w-full">
            {/* Section 1: 3D Telephoto Runway + Athbah Product Conveyor + Behind-Models Silk-Wave */}
            <HeroLookbook
              cartCount={totalCartCount}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickAddProduct={handleQuickAddProduct}
              onAddLookProducts={handleAddLookProducts}
              onOpenCart={openCartDrawer}
              onOpenSearch={() => setSearchOpen(true)}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
              onNavigate={handleNavigate}
              onScrollToY={handleScrollToY}
              onHeroExitChange={setHeroExited}
            />

            {/* Section 2: 3-Frame Differential Parallax Liquid-Wave Collection Chapters */}
            <LiquidCollageEditorial onNavigate={handleNavigate} />

            {/* Section 3: WebGL2 Gradient Arc Carousel & Seamless Optical Glass Edges */}
            <GradientArcCarouselDemo
              onOpenProduct={(productId) =>
                handleNavigate({ type: 'product', id: productId })
              }
              onAbout={() => handleNavigate({ type: 'static', slug: 'about' })}
              onShopAll={() =>
                handleNavigate({ type: 'category', slug: 'abayas' })
              }
            />

            {/* Section 4: Best Sellers Liquid-Glitch Spotlight & Direct Quick-Order */}
            <LiquidGlitchShowcase
              cartCount={totalCartCount}
              onQuickAddWithOptions={handleQuickAddWithOptions}
              onOpenCart={openCartDrawer}
              onNavigate={handleNavigate}
            />

            {/* Section 5: Athbah Fabric Explorer */}
            <FabricExplorer onNavigate={handleNavigate} />

            {/* Section 6: Midnight Navy 3D Lookbook Fan & 7-Slat Shutter Spread */}
            <CraftsmanshipShowcase onNavigate={handleNavigate} />

            {/* Section 7: Brand Story — عذبة تُصنع لكِ وحدكِ */}
            <ShowroomParallaxSection onNavigate={handleNavigate} />

            {/* Section 8: Pinned 4-Step Tailoring & Free KSA Shipping Cadence */}
            <ProcessTimeline onScrollToY={handleScrollToY} />

            {/* Section 9: Real Verified Athbah Client Reviews */}
            <TestimonialsCarousel />
          </div>
        )}

        <Suspense fallback={<div className="min-h-screen bg-[#F5F3EF]" />}>
          {currentRoute.type === 'category' && (
            <CategoryPage
              slug={currentRoute.slug}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onQuickAddProduct={handleQuickAddProduct}
              onNavigate={handleNavigate}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />
          )}

          {currentRoute.type === 'product' && (
            <ProductDetailPage
              productId={currentRoute.id}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={addItemToCart}
              onBuyNow={handleBuyNow}
              onNavigate={handleNavigate}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />
          )}

          {currentRoute.type === 'static' && (
            <StaticPageView
              slug={currentRoute.slug}
              onNavigate={handleNavigate}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />
          )}

          {currentRoute.type === 'blog' && (
            <BlogIndexPage onNavigate={handleNavigate} />
          )}

          {currentRoute.type === 'article' && (
            <BlogArticlePage
              slug={currentRoute.slug}
              onNavigate={handleNavigate}
              onOpenSizeGuide={() => setSizeGuideOpen(true)}
            />
          )}
        </Suspense>

        {/* Persistent Athbah Footer (with Blog Preview, FAQ & Concierge on Homepage) */}
        <ShowroomFooter
          showHomepageSections={isHome}
          cartItems={cartItems}
          onNavigate={handleNavigate}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />
      </main>

      <Suspense fallback={null}>
        {/* Functional Cart & Saudi Checkout Slide-Over Drawer */}
        {cartOpen && (
          <CartCheckoutDrawer
            open={cartOpen}
            initialStep={cartInitialStep}
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        )}

        {/* Global Search Modal (Products, Categories, 19 Blog Articles) */}
        {searchOpen && (
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigate={handleNavigate}
          />
        )}

        {/* Official Athbah 50–60 Inch Size Guide Modal */}
        {sizeGuideOpen && (
          <SizeGuideModal
            open={sizeGuideOpen}
            onClose={() => setSizeGuideOpen(false)}
            onNavigate={handleNavigate}
          />
        )}
      </Suspense>
    </div>
  );
}
