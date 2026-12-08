import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  Flame, 
  Leaf, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ArrowLeft, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles,
  Package,
  ShieldCheck,
  Send
} from 'lucide-react';

// ============================================================================
// MOCK DATA: ARTISANAL BISCUITS & CRISPY TOASTS (RUSK)
// ============================================================================
const HERO_SLIDES = [
  {
    id: 1,
    badge: "SINCE 1988 • TRADITIONAL RECIPES",
    title: "Baked Fresh Every Golden Morning",
    subtitle: "Experience the authentic crunch of handcrafted butter biscuits and twice-baked aromatic rusks—crafted for your cherished tea-time moments.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Explore Our Range"
  },
  {
    id: 2,
    badge: "THE PERFECT CHAI COMPANION",
    title: "Crispy, Golden & Melt-in-Mouth",
    subtitle: "Infused with pure farm butter, roasted cumin, and fragrant green cardamom. Zero preservatives, 100% honest bakery craft.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80",
    ctaText: "View Crispy Toasts"
  },
  {
    id: 3,
    badge: "WHOLESALE & RETAIL PARTNERSHIPS",
    title: "Bringing Bakery Freshness to Every Home",
    subtitle: "Loved by thousands of families across the region. Now inviting retail distributors and tea-lounge partners.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Partner With Us"
  }
];

const PRODUCTS = [
  {
    id: "butter-jeera-biscuits",
    name: "Royal Butter Jeera Biscuits",
    category: "Biscuits",
    tagline: "Savory roasted cumin meets rich cultured butter",
    isBestSeller: true,
    isVeg: true,
    shortDesc: "Light, flaky, and delicately salted biscuits generously studded with aromatic roasted cumin seeds (jeera). Perfectly balanced sweet-and-savory crunch made for hot masala chai.",
    ingredients: ["Refined Wheat Flour (Maida)", "Pure Table Butter (22%)", "Roasted Cumin Seeds (Jeera)", "Milk Solids", "Iodized Salt", "Sugar", "Baking Powder"],
    shelfLife: "4 Months from date of packaging",
    storage: "Store in a cool, dry, and airtight container away from direct sunlight.",
    packSizes: [
      { weight: "100g", mrp: 45 },
      { weight: "250g", mrp: 105 },
      { weight: "500g Family Pack", mrp: 195 }
    ],
    images: [
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "classic-elaichi-rusk",
    name: "Classic Elaichi Crispy Rusk Toast",
    category: "Crispy Toast",
    tagline: "Twice-baked golden crunch infused with green cardamom",
    isBestSeller: true,
    isVeg: true,
    shortDesc: "Our signature twice-baked milk toast infused with freshly ground green cardamom pods. Engineered to hold its satisfying crunch even after a warm dip in your morning tea or coffee.",
    ingredients: ["Wheat Flour", "Sugar", "Refined Vegetable Oil", "Semolina (Suji)", "Skimmed Milk Powder", "Green Cardamom Powder (Elaichi)", "Yeast", "Salt"],
    shelfLife: "5 Months from date of packaging",
    storage: "Keep sealed in an airtight jar after opening to retain crispness.",
    packSizes: [
      { weight: "200g", mrp: 55 },
      { weight: "400g", mrp: 100 },
      { weight: "800g Value Pack", mrp: 185 }
    ],
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "kaju-pista-cookies",
    name: "Shahi Kaju Pista Shortbread",
    category: "Biscuits",
    tagline: "Loaded with roasted cashews, pistachios & saffron notes",
    isBestSeller: true,
    isVeg: true,
    shortDesc: "Rich, crumbly artisanal cookies packed with premium roasted cashew nuts and green pistachio slivers. Slow-baked to golden perfection for festive gifting and indulgent evenings.",
    ingredients: ["Refined Wheat Flour", "Pure Desi Ghee & Butter", "Cashew Nuts (14%)", "Pistachios (8%)", "Powdered Sugar", "Custard Powder", "Cardamom"],
    shelfLife: "3 Months from date of packaging",
    storage: "Store in a cool, dry place in an airtight container.",
    packSizes: [
      { weight: "150g", mrp: 95 },
      { weight: "300g Gift Tin", mrp: 180 },
      { weight: "500g", mrp: 290 }
    ],
    images: [
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "whole-wheat-crispy-toast",
    name: "100% Whole Wheat Atta Toast",
    category: "Crispy Toast",
    tagline: "Wholesome fiber-rich crunch with zero maida",
    isBestSeller: false,
    isVeg: true,
    shortDesc: "Crafted exclusively with stone-ground whole wheat flour (Atta) and natural brown sugar. A guilt-free, hearty, and super-crunchy breakfast toast for health-conscious tea lovers.",
    ingredients: ["Whole Wheat Flour (Atta - 78%)", "Unrefined Cane Sugar", "Rice Bran Oil", "Wheat Bran", "Yeast", "Iodized Salt", "Natural Malt Extract"],
    shelfLife: "4 Months from date of packaging",
    storage: "Store in an airtight container in a cool, dry place.",
    packSizes: [
      { weight: "250g", mrp: 65 },
      { weight: "500g", mrp: 120 }
    ],
    images: [
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "ajwain-salted-biscuits",
    name: "Crispy Ajwain Puff Biscuits",
    category: "Biscuits",
    tagline: "Flaky layered biscuits with digestive carom seeds",
    isBestSeller: false,
    isVeg: true,
    shortDesc: "Delicate, multi-layered puff biscuits infused with fragrant carom seeds (ajwain) and a hint of sea salt. Light on the stomach and irresistibly crisp with evening tea.",
    ingredients: ["Refined Wheat Flour", "Bakery Shortening & Butter", "Carom Seeds (Ajwain - 3%)", "Sea Salt", "Sugar", "Milk Solids"],
    shelfLife: "4 Months from date of packaging",
    storage: "Keep in an airtight container away from moisture.",
    packSizes: [
      { weight: "100g", mrp: 40 },
      { weight: "250g", mrp: 95 },
      { weight: "500g", mrp: 175 }
    ],
    images: [
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "milk-honey-rusk",
    name: "Golden Milk & Honey Rusk",
    category: "Crispy Toast",
    tagline: "Velvety milk richness glazed with wildflower honey",
    isBestSeller: true,
    isVeg: true,
    shortDesc: "Enriched with creamy full-fat milk and pure golden honey, slow-toasted for an airy, porous texture that absorbs tea effortlessly without crumbling.",
    ingredients: ["Wheat Flour", "Full Cream Milk (18%)", "Pure Honey (6%)", "Sugar", "Vegetable Oil", "Semolina", "Yeast", "Salt"],
    shelfLife: "5 Months from date of packaging",
    storage: "Store in an airtight container to maintain freshness.",
    packSizes: [
      { weight: "200g", mrp: 60 },
      { weight: "400g", mrp: 115 },
      { weight: "800g", mrp: 215 }
    ],
    images: [
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

const QUALITY_HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "100% Pure Ingredients",
    desc: "Crafted with farm-fresh butter, whole grains, and handpicked spices."
  },
  {
    icon: Flame,
    title: "Freshly Baked Daily",
    desc: "Small-batch oven baking every morning for peak aroma and crunch."
  },
  {
    icon: ShieldCheck,
    title: "Zero Preservatives",
    desc: "No artificial colors, trans-fats, or synthetic shelf-life chemicals."
  },
  {
    icon: Award,
    title: "Traditional Recipes",
    desc: "Time-honored artisanal recipes perfected over three decades."
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & View State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Product Details Page State
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);

  // Bulk / Dealership Enquiry Modal State
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryProductPrefill, setEnquiryProductPrefill] = useState("");
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    businessName: "",
    phone: "",
    city: "",
    enquiryType: "Retail Dealership",
    message: ""
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  // Load Google Fonts dynamically (Playfair Display & Plus Jakarta Sans)
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Auto-advance Hero Carousel every 5 seconds
  useEffect(() => {
    if (selectedProduct) return; // Pause slider when viewing product details
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [selectedProduct]);

  // Handlers for Carousel
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Open Product Details View (Flipkart-style clean layout)
  const handleOpenProduct = (product) => {
    setSelectedProduct(product);
    setActiveImageIdx(0);
    setSelectedPackIdx(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Return to Home / Catalogue View
  const handleBackToHome = (sectionId = null) => {
    setSelectedProduct(null);
    setMobileMenuOpen(false);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Open Bulk / WhatsApp Enquiry Modal
  const handleOpenEnquiry = (productName = "") => {
    setEnquiryProductPrefill(productName);
    setEnquiryForm((prev) => ({
      ...prev,
      message: productName
        ? `Hello Golden Harvest Bakery, I would like to enquire about bulk/retail supply for ${productName}.`
        : ""
    }));
    setEnquirySubmitted(false);
    setEnquiryModalOpen(true);
  };

  // Handle Enquiry Form Submit
  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setEnquirySubmitted(true);
  };

  // Filter Products by Category
  const filteredProducts = activeCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#3E2723] selection:bg-[#D97706] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* ====================================================================
          1. STICKY GLASSMORPHISM HEADER
         ==================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFDF9]/85 backdrop-blur-md border-b border-[#EFE5D8] transition-all">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <button
              onClick={() => handleBackToHome()}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D97706] to-[#92400E] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span
                  className="block text-xl sm:text-2xl font-bold tracking-tight text-[#3E2723]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Golden Harvest
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B45309]">
                  Artisanal Biscuits & Toast
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => handleBackToHome("hero")}
                className="text-sm font-semibold text-[#3E2723] hover:text-[#D97706] transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => handleBackToHome("products")}
                className="text-sm font-semibold text-[#3E2723] hover:text-[#D97706] transition-colors"
              >
                Products
              </button>
              <button
                onClick={() => handleBackToHome("our-story")}
                className="text-sm font-semibold text-[#3E2723] hover:text-[#D97706] transition-colors"
              >
                Our Story
              </button>
              <button
                onClick={() => handleBackToHome("contact")}
                className="text-sm font-semibold text-[#3E2723] hover:text-[#D97706] transition-colors"
              >
                Contact Us
              </button>
            </nav>

            {/* Desktop CTA Button (Bulk / Dealership Enquiry - NO Cart) */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => handleOpenEnquiry()}
                className="px-5 py-2.5 rounded-full bg-[#3E2723] hover:bg-[#D97706] text-[#FFFDF9] text-sm font-semibold shadow-sm hover:shadow transition-all duration-300 flex items-center gap-2"
              >
                <Package className="w-4 h-4" />
                <span>Bulk Enquiry</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="p-2.5 rounded-xl bg-[#F7EFE5] text-[#3E2723] hover:bg-[#EFE2D1] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFFDF9] border-b border-[#EFE5D8] px-4 pt-3 pb-6 space-y-2 shadow-lg">
            <button
              onClick={() => handleBackToHome("hero")}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-semibold text-[#3E2723] hover:bg-[#F7EFE5]"
            >
              Home
            </button>
            <button
              onClick={() => handleBackToHome("products")}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-semibold text-[#3E2723] hover:bg-[#F7EFE5]"
            >
              Products
            </button>
            <button
              onClick={() => handleBackToHome("our-story")}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-semibold text-[#3E2723] hover:bg-[#F7EFE5]"
            >
              Our Story
            </button>
            <button
              onClick={() => handleBackToHome("contact")}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-semibold text-[#3E2723] hover:bg-[#F7EFE5]"
            >
              Contact Us
            </button>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenEnquiry();
                }}
                className="w-full py-3.5 rounded-xl bg-[#D97706] text-white font-semibold text-center shadow-md flex items-center justify-center gap-2"
              >
                <Package className="w-5 h-5" />
                <span>Dealership & Bulk Enquiry</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          CONDITIONAL VIEW: PRODUCT DETAILS PAGE (FLIPKART-INSPIRED CLEAN LAYOUT)
         ==================================================================== */}
      {selectedProduct ? (
        <main className="flex-grow w-full max-w-none w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb & Back Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#EFE5D8]">
            <button
              onClick={() => handleBackToHome("products")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7EFE5] hover:bg-[#EFE2D1] text-[#3E2723] text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Products</span>
            </button>
            <div className="text-xs sm:text-sm text-[#795548] flex items-center gap-2">
              <span
                onClick={() => handleBackToHome()}
                className="cursor-pointer hover:text-[#D97706]"
              >
                Home
              </span>
              <span>/</span>
              <span
                onClick={() => handleBackToHome("products")}
                className="cursor-pointer hover:text-[#D97706]"
              >
                {selectedProduct.category}
              </span>
              <span>/</span>
              <span className="font-semibold text-[#3E2723]">{selectedProduct.name}</span>
            </div>
          </div>

          {/* Flipkart-Style Two-Column Product Showcase Card */}
          <div className="bg-white rounded-3xl border border-[#EFE5D8] shadow-sm p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* LEFT COLUMN: Multi-Angle Thumbnail Strip + Large Main Image */}
              <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-4">
                {/* Clickable Thumbnails */}
                <div className="flex sm:flex-col gap-3 justify-center sm:justify-start">
                  {selectedProduct.images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIdx === idx
                          ? "border-[#D97706] ring-2 ring-[#D97706]/25 scale-105"
                          : "border-[#EFE5D8] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${selectedProduct.name} angle ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Large Main Product View */}
                <div className="relative flex-grow aspect-square rounded-3xl overflow-hidden bg-[#FDF8F2] border border-[#EFE5D8] group">
                  <img
                    src={selectedProduct.images[activeImageIdx]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {selectedProduct.isBestSeller && (
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#D97706] text-white text-xs font-bold uppercase tracking-wider shadow">
                      Bestseller
                    </span>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: Clean Product Specifications & Enquiry CTA */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Category Badge & FSSAI Pure Veg Green Dot Indicator */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold uppercase tracking-wider">
                      {selectedProduct.category}
                    </span>
                    {selectedProduct.isVeg && (
                      <span
                        title="100% Vegetarian Bakery Product"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-green-600/40 bg-green-50 text-green-800 text-xs font-semibold"
                      >
                        <span className="w-3.5 h-3.5 border border-green-700 flex items-center justify-center rounded-[2px]">
                          <span className="w-2 h-2 rounded-full bg-green-700"></span>
                        </span>
                        100% Pure Veg
                      </span>
                    )}
                  </div>

                  {/* Product Title & Tagline */}
                  <h1
                    className="text-2xl sm:text-4xl font-bold text-[#3E2723] leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {selectedProduct.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[#8D6E63] mt-1.5 font-medium">
                    {selectedProduct.tagline}
                  </p>

                  {/* Indicative MRP Display */}
                  <div className="mt-6 p-4 rounded-2xl bg-[#FDF8F2] border border-[#EFE5D8] inline-block min-w-[240px]">
                    <span className="block text-xs uppercase tracking-wider text-[#8D6E63] font-semibold">
                      Indicative Retail MRP (Incl. of all taxes)
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-extrabold text-[#3E2723]">
                        ₹{selectedProduct.packSizes[selectedPackIdx].mrp}
                      </span>
                      <span className="text-sm font-semibold text-[#B45309]">
                        / {selectedProduct.packSizes[selectedPackIdx].weight} Pack
                      </span>
                    </div>
                  </div>

                  {/* Pack Size Selector */}
                  <div className="mt-6">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5D4037] mb-2.5">
                      Available Pack Sizes:
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.packSizes.map((pack, idx) => (
                        <button
                          key={pack.weight}
                          onClick={() => setSelectedPackIdx(idx)}
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                            selectedPackIdx === idx
                              ? "border-[#D97706] bg-[#FEF3C7]/60 text-[#3E2723] shadow-sm"
                              : "border-[#EFE5D8] bg-white text-[#6D4C41] hover:border-[#D97706]/50"
                          }`}
                        >
                          {pack.weight} — ₹{pack.mrp}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Short Description */}
                  <div className="mt-6 pt-6 border-t border-[#EFE5D8]">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#3E2723] mb-2">
                      About This Product
                    </h3>
                    <p className="text-[#5D4037] text-sm sm:text-base leading-relaxed">
                      {selectedProduct.shortDesc}
                    </p>
                  </div>

                  {/* Key Ingredients List */}
                  <div className="mt-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#3E2723] mb-2.5">
                      Key Ingredients
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-[#F7EFE5] text-[#4E342E] text-xs font-medium"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Shelf Life & Storage Grid */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#EFE5D8]">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs font-bold uppercase text-[#3E2723]">
                          Shelf Life
                        </span>
                        <span className="text-xs sm:text-sm text-[#6D4C41]">
                          {selectedProduct.shelfLife}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-xs font-bold uppercase text-[#3E2723]">
                          Storage Instructions
                        </span>
                        <span className="text-xs sm:text-sm text-[#6D4C41]">
                          {selectedProduct.storage}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Bulk / WhatsApp Enquiry ONLY (No Cart/Buy) */}
                <div className="mt-8 pt-6 border-t border-[#EFE5D8] flex flex-col sm:flex-row gap-3.5">
                  <button
                    onClick={() => handleOpenEnquiry(selectedProduct.name)}
                    className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Bulk / WhatsApp Enquiry</span>
                  </button>
                  <button
                    onClick={() => handleBackToHome("products")}
                    className="py-4 px-6 rounded-2xl border-2 border-[#EFE5D8] hover:border-[#3E2723] text-[#3E2723] font-bold text-sm sm:text-base transition-colors text-center"
                  >
                    Explore More Items
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* ====================================================================
            HOME / BRAND SHOWCASE VIEW
           ==================================================================== */
        <main className="flex-grow">
          {/* ------------------------------------------------------------------
              2. HERO CAROUSEL BANNER SLIDER
             ------------------------------------------------------------------ */}
          <section id="hero" className="relative w-full h-[520px] sm:h-[600px] overflow-hidden bg-[#2C1A12]">
            {HERO_SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {/* Background Photography with Warm Gradient Overlay */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center scale-105 transition-transform duration-[6000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#23120B]/90 via-[#23120B]/65 to-transparent" />

                {/* Hero Content Container */}
                <div className="relative z-20 w-full max-w-none mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
                  <div className="max-w-2xl text-[#FFFDF9]">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#D97706]/25 border border-[#F59E0B]/40 text-[#FCD34D] text-xs font-bold tracking-[0.18em] uppercase mb-5 backdrop-blur-sm">
                      {slide.badge}
                    </span>
                    <h1
                      className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight mb-5"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {slide.title}
                    </h1>
                    <p className="text-base sm:text-lg text-[#F5EBE0]/90 leading-relaxed mb-8 max-w-xl">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => handleBackToHome("products")}
                        className="px-7 py-3.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
                      >
                        {slide.ctaText}
                      </button>
                      <button
                        onClick={() => handleOpenEnquiry()}
                        className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all"
                      >
                        Become a Distributor
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Carousel Prev / Next Arrows */}
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/35 hover:bg-[#D97706] text-white items-center justify-center backdrop-blur-sm transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/35 hover:bg-[#D97706] text-white items-center justify-center backdrop-blur-sm transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentSlide
                      ? "w-8 bg-[#F59E0B]"
                      : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </section>

          {/* ------------------------------------------------------------------
              3. BRAND QUALITY HIGHLIGHTS STRIP
             ------------------------------------------------------------------ */}
          <section className="relative z-20 w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
            <div className="bg-white rounded-3xl shadow-lg border border-[#EFE5D8] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {QUALITY_HIGHLIGHTS.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#3E2723] text-base">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-[#6D4C41] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ------------------------------------------------------------------
              4. PRODUCT SHOWCASE GRID (BISCUITS & CRISPY TOASTS ONLY)
             ------------------------------------------------------------------ */}
          <section id="products" className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
                OUR SIGNATURE COLLECTION
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3E2723] mt-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Artisanal Biscuits & Crispy Toasts
              </h2>
              <p className="text-[#6D4C41] text-sm sm:text-base mt-3">
                Click on any product below to view pack sizes, authentic ingredients, shelf life, and wholesale enquiry details.
              </p>

              {/* Category Filter Tabs */}
              <div className="inline-flex items-center p-1.5 rounded-full bg-[#F5EBE0] border border-[#E6D5C3] mt-8">
                {["All", "Biscuits", "Crispy Toast"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-5 sm:px-7 py-2.5 rounded-full text-sm font-bold transition-all ${
                      activeCategory === category
                        ? "bg-[#3E2723] text-[#FFFDF9] shadow-sm"
                        : "text-[#5D4037] hover:text-[#3E2723]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleOpenProduct(product)}
                  className="group cursor-pointer bg-white rounded-3xl border border-[#EFE5D8] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Product Image with Smooth Hover Zoom */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FDF8F2]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#FFFDF9]/95 backdrop-blur-sm text-[#3E2723] text-xs font-bold shadow-sm">
                        {product.category}
                      </span>
                      {product.isBestSeller && (
                        <span className="px-3 py-1 rounded-full bg-[#D97706] text-white text-xs font-bold shadow-sm">
                          Bestseller
                        </span>
                      )}
                    </div>
                    {/* Pure Veg Symbol */}
                    <div
                      title="100% Vegetarian"
                      className="absolute top-3.5 right-3.5 w-6 h-6 rounded bg-white/95 border border-green-700 flex items-center justify-center shadow-sm"
                    >
                      <span className="w-3 h-3 rounded-full bg-green-700"></span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-xl font-bold text-[#3E2723] group-hover:text-[#D97706] transition-colors"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-[#6D4C41] mt-1.5 line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F5EBE0] flex items-center justify-between">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#8D6E63] font-semibold">
                          Packs From
                        </span>
                        <span className="text-base font-extrabold text-[#3E2723]">
                          ₹{product.packSizes[0].mrp}{" "}
                          <span className="text-xs font-normal text-[#795548]">
                            ({product.packSizes[0].weight})
                          </span>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-[#D97706] group-hover:translate-x-1 transition-transform">
                        View Details
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------------------------------------------------
              5. OUR STORY / HERITAGE & TEA-TIME PAIRING SECTION
             ------------------------------------------------------------------ */}
          <section id="our-story" className="bg-[#F7EFE5] border-y border-[#E6D5C3] py-16 sm:py-24">
            <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80"
                      alt="Freshly baked rusks and biscuits"
                      className="w-full h-[380px] sm:h-[450px] object-cover"
                    />
                    <div className="absolute bottom-5 left-5 right-5 bg-[#FFFDF9]/95 backdrop-blur-md p-5 rounded-2xl border border-[#EFE5D8]">
                      <p
                        className="text-lg font-bold text-[#3E2723] italic"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        “A great cup of chai deserves an unforgettable biscuit.”
                      </p>
                      <span className="block text-xs font-semibold text-[#B45309] mt-1">
                        — Master Bakers at Golden Harvest
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
                    OUR BAKERY HERITAGE
                  </span>
                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#3E2723] mt-2 leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Slow-Baked Perfection Since 1988
                  </h2>
                  <p className="text-[#5D4037] text-base leading-relaxed mt-4">
                    What started as a humble neighborhood oven dedicated to crafting twice-baked Elaichi Rusks and Butter Jeera Biscuits has grown into a beloved household name. At <strong>Golden Harvest Bakery</strong>, we believe true crunch cannot be rushed.
                  </p>
                  <p className="text-[#5D4037] text-base leading-relaxed mt-4">
                    Every batch of our biscuits and crispy toasts is kneaded with pure dairy butter, aromatic whole spices, and zero artificial preservatives—sealed fresh to bring warmth to your family’s breakfast table.
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#E6D5C3]">
                    <div>
                      <span
                        className="block text-2xl sm:text-3xl font-extrabold text-[#D97706]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        35+
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#5D4037]">
                        Years of Craft
                      </span>
                    </div>
                    <div>
                      <span
                        className="block text-2xl sm:text-3xl font-extrabold text-[#D97706]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        100%
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#5D4037]">
                        Vegetarian & Pure
                      </span>
                    </div>
                    <div>
                      <span
                        className="block text-2xl sm:text-3xl font-extrabold text-[#D97706]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        500+
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#5D4037]">
                        Retail Stores
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------------------
              6. DEALERSHIP & WHOLESALE CALLOUT BANNER
             ------------------------------------------------------------------ */}
          <section className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="rounded-3xl bg-gradient-to-br from-[#3E2723] via-[#4E342E] to-[#2C1A12] p-8 sm:p-12 lg:p-14 text-[#FFFDF9] flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
              <div className="max-w-2xl text-center lg:text-left">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#D97706]/30 text-[#FCD34D] text-xs font-bold uppercase tracking-wider mb-3">
                  FOR DISTRIBUTORS, CAFES & GROCERS
                </span>
                <h2
                  className="text-2xl sm:text-4xl font-bold leading-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Stock Golden Harvest Biscuits & Toasts at Your Store
                </h2>
                <p className="text-[#E6D5C3] text-sm sm:text-base mt-3">
                  Looking for reliable wholesale supply, attractive retailer margins, or corporate tea-time hampers? Connect directly with our sales desk.
                </p>
              </div>
              <div className="flex-shrink-0">
                <button
                  onClick={() => handleOpenEnquiry()}
                  className="px-8 py-4 rounded-full bg-[#D97706] hover:bg-[#F59E0B] text-white font-bold text-base shadow-lg transition-all flex items-center gap-2.5"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Dealership Enquiry</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ====================================================================
          7. FOOTER WITH BAKERY ADDRESS, HOURS & CONTACT DETAILS
         ==================================================================== */}
      <footer id="contact" className="bg-[#23140D] text-[#E6D5C3] pt-16 pb-10 border-t border-[#3E2723]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3E2723]">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#D97706] flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span
                  className="text-2xl font-bold text-[#FFFDF9]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Golden Harvest
                </span>
              </div>
              <p className="text-sm text-[#BCAAA4] leading-relaxed">
                Crafting authentic, preservative-free artisanal biscuits and twice-baked crispy toasts for tea lovers everywhere.
              </p>
              <p className="text-xs text-[#8D6E63] mt-4 font-semibold">
                FSSAI Lic. No.: 12824009001452
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#FFFDF9] mb-4">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button onClick={() => handleBackToHome("hero")} className="hover:text-[#F59E0B] transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => handleBackToHome("products")} className="hover:text-[#F59E0B] transition-colors">
                    Biscuits & Toasts Catalogue
                  </button>
                </li>
                <li>
                  <button onClick={() => handleBackToHome("our-story")} className="hover:text-[#F59E0B] transition-colors">
                    Our Bakery Story
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenEnquiry()} className="hover:text-[#F59E0B] transition-colors">
                    Wholesale & Dealership
                  </button>
                </li>
              </ul>
            </div>

            {/* Bakery Address & Hours */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#FFFDF9] mb-4">
                Visit Our Bakery
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <span>
                    Plot 14, Heritage Bakery Lane, Station Road, Berhampore, West Bengal 742101
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <span>
                    Mon – Sun: 8:00 AM – 9:30 PM
                  </span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#FFFDF9] mb-4">
                Get In Touch
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D97706] flex-shrink-0" />
                  <span>+91 98320 45678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D97706] flex-shrink-0" />
                  <span>hello@goldenharvestbakery.in</span>
                </li>
              </ul>
              <button
                onClick={() => handleOpenEnquiry()}
                className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#3E2723] hover:bg-[#D97706] text-[#FFFDF9] text-sm font-semibold transition-colors"
              >
                Request Product Catalogue
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8D6E63] gap-4">
            <p>© {new Date().getFullYear()} Golden Harvest Bakery. All rights reserved.</p>
            <p>Brand Showcase Portal • Baked with Pride</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          8. BULK / DEALERSHIP ENQUIRY MODAL (REPLACES ANY CART/CHECKOUT FLOW)
         ==================================================================== */}
      {enquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#FFFDF9] rounded-3xl max-w-lg w-full border border-[#EFE5D8] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-[#3E2723] px-6 py-5 flex items-center justify-between text-[#FFFDF9]">
              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Bulk & Dealership Enquiry
                </h3>
                <p className="text-xs text-[#E6D5C3] mt-0.5">
                  Connect with our team for wholesale rates & samples
                </p>
              </div>
              <button
                onClick={() => setEnquiryModalOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7">
              {enquirySubmitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4
                    className="text-2xl font-bold text-[#3E2723]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Enquiry Received!
                  </h4>
                  <p className="text-sm text-[#6D4C41] mt-2 max-w-sm mx-auto">
                    Thank you, <strong>{enquiryForm.name}</strong>. Our wholesale & distribution manager will call you on <strong>{enquiryForm.phone}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => setEnquiryModalOpen(false)}
                    className="mt-6 px-8 py-3 rounded-full bg-[#3E2723] text-white font-semibold text-sm hover:bg-[#D97706] transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  {enquiryProductPrefill && (
                    <div className="px-3.5 py-2.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B]/40 text-xs font-semibold text-[#92400E]">
                      Enquiring about: <span className="font-bold">{enquiryProductPrefill}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#5D4037] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Rahul Sen"
                        value={enquiryForm.name}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D5C3] bg-white text-sm focus:outline-none focus:border-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#5D4037] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g., +91 98320 XXXXX"
                        value={enquiryForm.phone}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D5C3] bg-white text-sm focus:outline-none focus:border-[#D97706]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#5D4037] mb-1">
                        Shop / Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Sen General Stores"
                        value={enquiryForm.businessName}
                        onChange={(e) =>
                          setEnquiryForm({ ...enquiryForm, businessName: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D5C3] bg-white text-sm focus:outline-none focus:border-[#D97706]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#5D4037] mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={enquiryForm.enquiryType}
                        onChange={(e) =>
                          setEnquiryForm({ ...enquiryForm, enquiryType: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D5C3] bg-white text-sm focus:outline-none focus:border-[#D97706]"
                      >
                        <option>Retail Dealership</option>
                        <option>Bulk / Event Order</option>
                        <option>Cafe / Tea-Lounge Supply</option>
                        <option>General Product Query</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#5D4037] mb-1">
                      Message / Requirement
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us your city and approximate monthly requirement..."
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D5C3] bg-white text-sm focus:outline-none focus:border-[#D97706]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-sm shadow-md transition-colors"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}