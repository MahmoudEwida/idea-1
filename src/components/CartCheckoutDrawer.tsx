import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  AppRoute,
  BRAND_INFO,
  CartItem,
  formatSAR,
  LUXURY_EASE,
} from '../data/athbahData';

interface CartCheckoutDrawerProps {
  open: boolean;
  initialStep?: 'cart' | 'checkout';
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onNavigate: (route: AppRoute) => void;
}

const SAUDI_CITIES = [
  'الرياض',
  'جدة',
  'الدمام',
  'الخبر',
  'مكة المكرمة',
  'المدينة المنورة',
  'الأحساء',
  'القصيم',
  'الطائف',
  'أبها',
  'تبوك',
  'حائل',
  'جازان',
  'نجران',
];

const PAYMENT_METHODS = [
  { id: 'mada', label: 'مدى (Mada)', hint: 'دفع فوري وآمن' },
  { id: 'applepay', label: 'Apple Pay', hint: 'دفع سريع بلمسة' },
  { id: 'tabby', label: 'تابي — ٤ دفعات بدون فوائد', hint: 'ادفعي ربع المبلغ اليوم' },
  { id: 'tamara', label: 'تمارا — ٤ دفعات بدون فوائد', hint: 'قسّطي على ٤ أشهر' },
  { id: 'card', label: 'بطاقة ائتمانية (Visa / Mastercard)', hint: 'معالجة مشفّرة' },
] as const;

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentLabel: string;
  total: number;
  itemCount: number;
  createdAt: string;
}

const ORDERS_STORAGE_KEY = 'athbah-abaya-orders';

export function CartCheckoutDrawer({
  open,
  initialStep = 'cart',
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'receipt'>(initialStep);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SAUDI_CITIES[0]);
  const [address, setAddress] = useState('');
  const [paymentId, setPaymentId] =
    useState<(typeof PAYMENT_METHODS)[number]['id']>('mada');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (open) {
      if (initialStep === 'checkout' && items.length > 0) {
        setStep('checkout');
      } else if (step !== 'receipt') {
        setStep('cart');
      }
    }
  }, [open, initialStep, items.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const installment = Math.ceil(subtotal / 4);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanedPhone = phone.replace(/\s+/g, '');
    if (fullName.trim().length < 2) {
      setFormError('يرجى إدخال الاسم الكامل.');
      return;
    }
    if (!/^(05\d{8}|\+9665\d{8})$/.test(cleanedPhone)) {
      setFormError('يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 (١٠ أرقام).');
      return;
    }
    if (address.trim().length < 5) {
      setFormError('يرجى إدخال الحي والشارع لتوصيل الطلب بدقة.');
      return;
    }

    const paymentObj =
      PAYMENT_METHODS.find((m) => m.id === paymentId) ?? PAYMENT_METHODS[0];
    const orderNumber = `ATH-${Math.floor(10000 + Math.random() * 90000)}`;

    const newReceipt: OrderReceipt = {
      orderNumber,
      customerName: fullName.trim(),
      phone: cleanedPhone,
      city,
      address: address.trim(),
      paymentLabel: paymentObj.label,
      total: subtotal,
      itemCount: totalCount,
      createdAt: new Date().toLocaleDateString('ar-SA'),
    };

    try {
      const prevRaw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const prev = prevRaw ? (JSON.parse(prevRaw) as OrderReceipt[]) : [];
      localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([newReceipt, ...prev].slice(0, 20))
      );
    } catch {
      // ignore storage quota errors
    }

    setReceipt(newReceipt);
    setStep('receipt');
    onClearCart();
  };

  const handleCloseDrawer = () => {
    if (step === 'receipt') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 z-[80] bg-[#0B1B3B]/45 backdrop-blur-[4px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="سلة التسوق وإتمام الطلب"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="fixed inset-y-0 left-0 z-[90] w-full max-w-lg bg-[#F5F3EF] text-[#0B1B3B] shadow-2xl border-r border-[#0B1B3B]/12 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#0B1B3B]/12 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    aria-label="العودة للسلة"
                    onClick={() => setStep('cart')}
                    className="p-1.5 text-[#0B1B3B] hover:opacity-70 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0B1B3B]">
                    {step === 'cart' && `سلة عذبة (${totalCount})`}
                    {step === 'checkout' && 'إتمام الطلب'}
                    {step === 'receipt' && 'تم تأكيد طلبكِ'}
                  </h2>
                  <p className="text-[11px] text-[#6A6762]">
                    {BRAND_INFO.shippingNote} · {BRAND_INFO.tarhaNote}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="إغلاق السلة"
                onClick={handleCloseDrawer}
                className="w-9 h-9 border border-[#0B1B3B]/15 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="py-16 text-center flex flex-col items-center">
                      <ShoppingBag className="w-10 h-10 text-[#0B1B3B]/35 mb-4" />
                      <h3 className="font-serif text-2xl font-bold text-[#0B1B3B]">
                        سلّتكِ فارغة حالياً
                      </h3>
                      <p className="mt-2 text-sm text-[#5E5A54] max-w-xs leading-relaxed">
                        استكشفي تشكيلة عذبة من عبايات الكريب الملكي، الندى الكوري،
                        والمخمل الشتوي المفصّلة على طولكِ.
                      </p>
                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            handleCloseDrawer();
                            onNavigate({
                              type: 'category',
                              slug: 'best-sellers',
                            });
                          }}
                          className="px-5 py-3 bg-[#0B1B3B] text-[#F5F3EF] text-xs font-medium hover:bg-[#1E335C] transition-colors cursor-pointer"
                        >
                          الأكثر مبيعاً
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleCloseDrawer();
                            onNavigate({ type: 'category', slug: 'abayas' });
                          }}
                          className="px-5 py-3 border border-[#0B1B3B]/25 text-[#0B1B3B] text-xs hover:border-[#0B1B3B] transition-colors cursor-pointer"
                        >
                          جميع العبايات
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex gap-4 pb-5 border-b border-[#0B1B3B]/10"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              handleCloseDrawer();
                              onNavigate({
                                type: 'product',
                                id: item.productId,
                              });
                            }}
                            className="w-20 aspect-[3/4] shrink-0 overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10 cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.shortName}
                              className="w-full h-full object-cover object-top"
                            />
                          </button>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    handleCloseDrawer();
                                    onNavigate({
                                      type: 'product',
                                      id: item.productId,
                                    });
                                  }}
                                  className="font-serif text-lg font-bold text-[#0B1B3B] hover:text-[#1E335C] text-right cursor-pointer"
                                >
                                  {item.shortName}
                                </button>
                                <button
                                  type="button"
                                  aria-label="حذف من السلة"
                                  onClick={() => onRemoveItem(item.cartKey)}
                                  className="text-[#6A6762] hover:text-[#0B1B3B] p-1 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <p className="text-xs text-[#5E5A54] mt-1">
                                المقاس: {item.size} إنش · {item.closure}
                                {item.addInnerMard
                                  ? ` · مرد داخلي (+${BRAND_INFO.innerMardFee} ر.س)`
                                  : ''}
                              </p>
                              {item.tailoringNote && (
                                <p className="text-[11px] text-[#6A6762] mt-1">
                                  ملاحظة: {item.tailoringNote}
                                </p>
                              )}
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-3">
                              <div className="inline-flex items-center border border-[#0B1B3B]/20">
                                <button
                                  type="button"
                                  aria-label="تقليل الكمية"
                                  onClick={() =>
                                    onUpdateQuantity(item.cartKey, -1)
                                  }
                                  className="px-2.5 py-1.5 text-[#0B1B3B] hover:bg-[#0B1B3B]/5 cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-3 text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label="زيادة الكمية"
                                  onClick={() =>
                                    onUpdateQuantity(item.cartKey, 1)
                                  }
                                  className="px-2.5 py-1.5 text-[#0B1B3B] hover:bg-[#0B1B3B]/5 cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="text-sm font-bold text-[#0B1B3B] tabular-nums">
                                {formatSAR(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form
                  id="athbah-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-5"
                >
                  <div className="p-4 bg-[#ECE9E3]/70 border border-[#0B1B3B]/10 text-xs text-[#4A4742] space-y-1">
                    <div className="flex items-center justify-between font-semibold text-[#0B1B3B]">
                      <span>ملخص الطلب ({totalCount} قطعة)</span>
                      <span className="tabular-nums">{formatSAR(subtotal)}</span>
                    </div>
                    <p className="text-[11px] text-[#6A6762]">
                      الشحن: مجاني لجميع مدن المملكة · مدة التجهيز والتوصيل:{' '}
                      {BRAND_INFO.deliveryWindow}
                    </p>
                  </div>

                  {formError && (
                    <div className="p-3 bg-[#0B1B3B] text-[#F5F3EF] text-xs">
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-[#0B1B3B] mb-1.5"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="الاسم الثلاثي"
                      className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#0B1B3B]/20 focus:outline-none focus:border-[#0B1B3B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="block text-xs font-semibold text-[#0B1B3B] mb-1.5"
                      >
                        رقم الجوال (السعودية)
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#0B1B3B]/20 text-left focus:outline-none focus:border-[#0B1B3B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-semibold text-[#0B1B3B] mb-1.5"
                      >
                        المدينة
                      </label>
                      <select
                        id="checkout-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#0B1B3B]/20 focus:outline-none focus:border-[#0B1B3B]"
                      >
                        {SAUDI_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-[#0B1B3B] mb-1.5"
                    >
                      العنوان الوطني / الحي والشارع
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="اسم الحي، الشارع، رقم المبنى أو وصف مختصر..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#0B1B3B]/20 focus:outline-none focus:border-[#0B1B3B]"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#0B1B3B] mb-2">
                      طريقة الدفع
                    </span>
                    <div className="space-y-2">
                      {PAYMENT_METHODS.map((method) => {
                        const selected = paymentId === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setPaymentId(method.id)}
                            className={`w-full px-4 py-3 border text-right flex items-center justify-between transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#0B1B3B] bg-[#0B1B3B]/6'
                                : 'border-[#0B1B3B]/15 hover:border-[#0B1B3B]/40'
                            }`}
                          >
                            <div>
                              <span className="text-xs font-semibold text-[#0B1B3B] block">
                                {method.label}
                              </span>
                              <span className="text-[11px] text-[#6A6762]">
                                {method.hint}
                              </span>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                selected
                                  ? 'border-[#0B1B3B] bg-[#0B1B3B]'
                                  : 'border-[#0B1B3B]/35'
                              }`}
                            >
                              {selected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F5F3EF]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </form>
              )}

              {step === 'receipt' && receipt && (
                <div className="py-8 text-center space-y-6">
                  <div className="w-14 h-14 mx-auto bg-[#0B1B3B] text-[#F5F3EF] flex items-center justify-center">
                    <Check className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6A6762] mb-1">
                      شكراً لاختياركِ {BRAND_INFO.nameAr}
                    </p>
                    <h3 className="font-serif text-3xl font-bold text-[#0B1B3B]">
                      تم استلام طلبكِ بنجاح
                    </h3>
                    <p className="mt-2 text-sm text-[#5E5A54]">
                      رقم الطلب:{' '}
                      <strong className="text-[#0B1B3B] tabular-nums">
                        #{receipt.orderNumber}
                      </strong>
                    </p>
                  </div>

                  <div className="p-5 bg-[#ECE9E3]/70 border border-[#0B1B3B]/12 text-right text-xs space-y-2.5 text-[#3F3C37]">
                    <div className="flex justify-between">
                      <span className="text-[#6A6762]">العميلة</span>
                      <span className="font-medium text-[#0B1B3B]">
                        {receipt.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A6762]">الجوال</span>
                      <span className="tabular-nums" dir="ltr">
                        {receipt.phone}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A6762]">الشحن إلى</span>
                      <span>
                        {receipt.city} — {receipt.address}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6A6762]">طريقة الدفع</span>
                      <span>{receipt.paymentLabel}</span>
                    </div>
                    <div className="flex justify-between pt-2.5 border-t border-[#0B1B3B]/12 text-sm font-bold text-[#0B1B3B]">
                      <span>الإجمالي المدفوع</span>
                      <span className="tabular-nums">
                        {formatSAR(receipt.total)}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#5E5A54] leading-relaxed">
                    ستبدأ ورشة عذبة بتفصيل عبايتكِ وفق مقاساتكِ المختارة، وتصلكِ
                    خلال {BRAND_INFO.deliveryWindow} مع طرحة مرفقة مجاناً وشحن
                    مجاني.
                  </p>

                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="w-full py-3.5 bg-[#0B1B3B] text-[#F5F3EF] text-xs font-medium hover:bg-[#1E335C] transition-colors cursor-pointer"
                  >
                    العودة لتصفح المتجر
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Footer for Cart & Checkout */}
            {step === 'cart' && items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#0B1B3B]/12 bg-[#ECE9E3]/65 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#5E5A54]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#0B1B3B]" />
                    الشحن لجميع مدن المملكة
                  </span>
                  <span className="font-semibold text-[#0B1B3B]">مجاني</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-[#0B1B3B]">
                    الإجمالي
                  </span>
                  <div className="text-left">
                    <span className="text-xl font-bold text-[#0B1B3B] tabular-nums block">
                      {formatSAR(subtotal)}
                    </span>
                    <span className="text-[11px] text-[#6A6762]">
                      أو ٤ دفعات × {formatSAR(installment)} بدون فوائد
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 bg-[#0B1B3B] text-[#F5F3EF] text-sm font-medium hover:bg-[#1E335C] transition-colors cursor-pointer"
                >
                  المتابعة لإتمام الطلب
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="px-6 py-5 border-t border-[#0B1B3B]/12 bg-[#ECE9E3]/65 space-y-3">
                <button
                  type="submit"
                  form="athbah-checkout-form"
                  className="w-full py-3.5 bg-[#0B1B3B] text-[#F5F3EF] text-sm font-medium hover:bg-[#1E335C] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  تأكيد الطلب · {formatSAR(subtotal)}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
