import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const dataDir = isServerless ? '/tmp' : path.resolve(process.cwd(), 'data');
const dbFile = path.join(dataDir, 'glowandgrow.json');

const DEFAULT_STORE = {
  settings: {
    homePage: {
      announcementText: 'Free Shipping on Orders Over PKR 4,000 • Use Code GLOW10 for 10% OFF',
      freeShippingThreshold: 4000,
      shippingFee: 250,
      heroEyebrow: 'GLOWANDGROW SKINCARE PAKISTAN',
      heroTitle: 'Skincare, Reimagined as Indulgence',
      heroSubtitle:
        'Gourmet-inspired skincare crafted to transform your daily routine into a luxurious sensory ritual where high-performance formulas meet irresistible textures.',
      heroPrimaryCta: 'VIEW PRODUCTS',
      heroSecondaryCta: 'SHOP BESTSELLERS',
      heroImage: '/images/hero-skincare.jpg',
      bannerTitle: 'Beauty That Speaks Your Skin',
      bannerSubtitle:
        'Crafted for the modern Pakistani skincare ritual — luxurious formulas that celebrate every shade, every texture, every mood. Discover cosmetics that are as bold as you are.',
      bannerCta: 'SHOP COLLECTION',
      bannerImage: '/images/secondary-beauty.jpg',
      spotlightEyebrow: 'Radiance Boosting Face Serum',
      spotlightTitle: 'Brightening Face Serum',
      spotlightSubtitle: 'Glow-Enhancing Formula for Brighter, Even-Toned Skin',
      spotlightCta: 'REVEAL YOUR RADIANCE',
      spotlightImage: '/images/brightening-serum.jpg',
      spotlightBenefits: [
        {
          title: 'Brightens & Evens Tone',
          description: 'Reduces dullness and visibly improves skin clarity and luminosity.',
        },
        {
          title: 'Hydrating & Plumping',
          description: 'Infuses multi-layer moisture for soft, supple, bouncy skin all day.',
        },
        {
          title: 'Lightweight & Fast Absorbing',
          description: 'Non-greasy botanical texture perfect for daily AM & PM layering.',
        },
      ],
      faqs: [
        {
          id: 'faq-1',
          question: 'Are your products suitable for all skin types?',
          answer:
            'Yes, our GlowandGrow formulations are dermatologist-tested and designed to be gentle and effective for all skin types, including sensitive and acne-prone skin.',
        },
        {
          id: 'faq-2',
          question: 'Are your products made with safe ingredients?',
          answer:
            'We carefully select high-grade botanical actives, Niacinamide, Vitamin C, and Hyaluronic Acid while avoiding harsh parabens, sulfates, and mercury.',
        },
        {
          id: 'faq-3',
          question: 'How long does it take to see visible results?',
          answer:
            'Most customers notice brighter, calmer, and more hydrated skin within 2–3 weeks of consistent daily use.',
        },
        {
          id: 'faq-4',
          question: 'Can I use multiple GlowandGrow products together?',
          answer:
            'Absolutely. Our serums, cleansers, creams, and masks are formulated to layer effortlessly together as a complete morning and night routine.',
        },
        {
          id: 'faq-5',
          question: 'Do you offer nationwide delivery across Pakistan?',
          answer:
            'Yes! We offer fast Cash on Delivery across Pakistan — Lahore, Karachi, Islamabad, Faisalabad, Multan, Peshawar, and beyond — with free shipping over Rs. 4,000.',
        },
        {
          id: 'faq-6',
          question: 'What is your return & support policy?',
          answer:
            'We offer a 7-day easy return policy on unopened products. Reach out anytime at g8537167@gmail.com or 03396199199 for personalized skincare guidance.',
        },
      ],
    },
    contact: {
      brandName: 'GlowandGrow',
      tagline: 'Skincare, Reimagined as Indulgence',
      email: 'g8537167@gmail.com',
      phone: '03396199199',
      whatsapp: '03396199199',
      address: 'Lahore, Punjab, Pakistan',
      instagram: '@glowandgrow.pk',
      shippingPolicy: 'Free Shipping across Pakistan on orders over PKR 4,000. Standard delivery 2–4 working days.',
      returnPolicy: '7-Day Easy Returns & Exchanges',
    },
    firebaseConfig: {
      apiKey: 'AIzaSyAkihoICrF7KyF-D0cH8JmhGgoe1rs0yuY',
      authDomain: 'tatal-8a14e.firebaseapp.com',
      projectId: 'tatal-8a14e',
      storageBucket: 'tatal-8a14e.firebasestorage.app',
      messagingSenderId: '703077657524',
      appId: '1:703077657524:web:07ba36aade3a4b2292e0e1',
      measurementId: 'G-Z4YWK2JGDJ',
    },
  },
  products: [
    {
      id: 1,
      slug: 'day-night-combo-bundle',
      name: 'Day & Night Combo Bundle',
      category: 'Bundles',
      concern: 'Brightening',
      price: 2999,
      compare_at_price: 3598,
      size: '2 x 30 ML',
      badge: '50% OFF',
      is_bestseller: 1,
      is_bundle: 1,
      rating: 4.9,
      reviews_count: 184,
      image: '/images/combo-bundle.jpg',
      description:
        'Our signature AM/PM power duo combining the Brightening Vitamin C Serum for daytime radiance and Multi-Action Night Repair Serum for overnight cellular renewal.',
      ingredients: 'Vitamin C (15%), Alpha Arbutin, Niacinamide, Hyaluronic Acid, Peptides, Licorice Root Extract.',
      how_to_use:
        'Apply 3–4 drops of Brightening Serum every morning before sunscreen, and 3–4 drops of Night Repair Serum on clean skin before bed.',
      in_stock: 1,
    },
    {
      id: 2,
      slug: 'brightening-face-serum',
      name: 'Brightening Face Serum',
      category: 'Face Care',
      concern: 'Brightening',
      price: 1799,
      compare_at_price: 3550,
      size: '30 ML',
      badge: 'BEST SELLER',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 312,
      image: '/images/brightening-serum.jpg',
      description:
        'A radiance-boosting Vitamin C & Niacinamide concentrate formulated to fade dark spots, neutralize dullness, and leave skin visibly luminous.',
      ingredients: 'L-Ascorbic Acid, Niacinamide 5%, Ferulic Acid, Hyaluronic Acid, Rosehip Extract.',
      how_to_use: 'Pat 3–4 drops onto damp face and neck every morning after cleansing. Follow with moisturizer and SPF.',
      in_stock: 1,
    },
    {
      id: 3,
      slug: 'multi-action-night-repair-serum',
      name: 'Multi-Action Night Repair Face Serum',
      category: 'Face Care',
      concern: 'Anti-Aging',
      price: 1799,
      compare_at_price: 3550,
      size: '30 ML',
      badge: 'BEST SELLER',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 245,
      image: '/images/night-repair-serum.jpg',
      description:
        'Deeply restorative overnight elixir with bio-peptides and gentle pro-retinol botanicals to smooth fine lines and wake up to plump, glass-like skin.',
      ingredients: 'Collagen Peptides, Bakuchiol, Panthenol (B5), Squalane, Chamomile Distillate.',
      how_to_use: 'Smooth 3–4 drops onto cleansed skin every evening before your night cream.',
      in_stock: 1,
    },
    {
      id: 4,
      slug: 'daily-skin-care-bundle',
      name: 'Daily Skin Care Bundle',
      category: 'Bundles',
      concern: 'Glow',
      price: 4000,
      compare_at_price: 8500,
      size: '4-Piece Set',
      badge: 'VALUE PACK',
      is_bestseller: 1,
      is_bundle: 1,
      rating: 5.0,
      reviews_count: 129,
      image: '/images/combo-bundle.jpg',
      description:
        'Everything your skin needs in one complete GlowandGrow ritual: Soothing Cleanser, pH 5.5 Toner, Brightening Serum, and Clear Skin Complexion Cream.',
      ingredients: 'Niacinamide, Rice Ferment, Vitamin C, Centella Asiatica, Ceramides.',
      how_to_use: 'Cleanse, tone, treat with serum, and seal with complexion cream morning and night.',
      in_stock: 1,
    },
    {
      id: 5,
      slug: 'rice-water-glow-serum',
      name: 'Rice Water Glow Serum',
      category: 'Face Care',
      concern: 'Glow',
      price: 1899,
      compare_at_price: 4000,
      size: '30 ML',
      badge: 'NEW',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.8,
      reviews_count: 96,
      image: '/images/brightening-serum.jpg',
      description:
        'Silky fermented rice extract and niacinamide elixir inspired by timeless Asian beauty rituals for a translucent, glass-skin finish.',
      ingredients: 'Oryza Sativa (Rice) Ferment Filtrate, Niacinamide 10%, Glycerin, Sodium Hyaluronate.',
      how_to_use: 'Apply morning and evening after toning for instant hydration and lasting luminosity.',
      in_stock: 1,
    },
    {
      id: 6,
      slug: 'peach-sunrise-body-butter',
      name: 'Peach Sunrise Whipped Body Butter',
      category: 'Body Care',
      concern: 'Hydration',
      price: 1475,
      compare_at_price: 2950,
      size: '135 GM',
      badge: '50% OFF',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 167,
      image: '/images/body-butter.jpg',
      description:
        'Gourmet whipped shea & peach kernel body butter that melts effortlessly on contact, locking in 24-hour velvety hydration with a warm fruity-floral scent.',
      ingredients: 'Unrefined Shea Butter, Peach Kernel Oil, Vitamin E, Sweet Almond Oil, Jojoba Esters.',
      how_to_use: 'Massage generously onto damp skin after showering, focusing on elbows, knees, and dry patches.',
      in_stock: 1,
    },
    {
      id: 7,
      slug: 'age-miracle-creme',
      name: 'Age Miracle Renewal Crème',
      category: 'Face Care',
      concern: 'Anti-Aging',
      price: 1375,
      compare_at_price: 2750,
      size: '30 ML',
      badge: '50% OFF',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.8,
      reviews_count: 88,
      image: '/images/night-repair-serum.jpg',
      description:
        'Velvety barrier-repairing moisturizer enriched with collagen peptides and ceramides to firm, plump, and protect mature or stressed skin.',
      ingredients: 'Hydrolyzed Collagen, Ceramide NP, Shea Butter, Vitamin B5, Peptide Complex.',
      how_to_use: 'Warm a pea-sized amount between fingertips and press gently over face and neck.',
      in_stock: 1,
    },
    {
      id: 8,
      slug: 'pores-refining-serum',
      name: 'Pores Refining Niacinamide Serum',
      category: 'Face Care',
      concern: 'Acne Care',
      price: 1799,
      compare_at_price: 3550,
      size: '30 ML',
      badge: 'TOP RATED',
      is_bestseller: 1,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 204,
      image: '/images/cleanser-toner.jpg',
      description:
        'Targeted 10% Niacinamide + Zinc PCA formula that visibly minimizes enlarged pores, balances excess sebum, and refines uneven texture.',
      ingredients: 'Niacinamide 10%, Zinc PCA 1%, Willow Bark Extract, Allantoin.',
      how_to_use: 'Apply 2–3 drops across T-zone and cheeks morning and night prior to moisturizer.',
      in_stock: 1,
    },
    {
      id: 9,
      slug: 'acne-fighting-serum',
      name: 'Acne Fighting Clarifying Serum',
      category: 'Face Care',
      concern: 'Acne Care',
      price: 1699,
      compare_at_price: 3399,
      size: '30 ML',
      badge: 'DERM TESTED',
      is_bestseller: 0,
      is_bundle: 0,
      rating: 4.8,
      reviews_count: 142,
      image: '/images/cleanser-toner.jpg',
      description:
        'Calm breakouts without stripping your barrier. Powered by botanical salicylic acid and tea tree hydrosol for clearer, calmer skin.',
      ingredients: 'Salicylic Acid 2%, Tea Tree Leaf Oil, Centella Asiatica, Green Tea Extract.',
      how_to_use: 'Apply a thin layer on clean skin in the evening or use as a targeted spot treatment.',
      in_stock: 1,
    },
    {
      id: 10,
      slug: 'brightening-clay-mask',
      name: 'Brightening Clay Mask Vitamin-C',
      category: 'Face Care',
      concern: 'Brightening',
      price: 1499,
      compare_at_price: 2999,
      size: '100 GM',
      badge: 'SPA RITUAL',
      is_bestseller: 0,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 118,
      image: '/images/clay-mask.jpg',
      description:
        'Whipped kaolin & turmeric-infused Vitamin C clay mask that detoxifies congested pores in 10 minutes while leaving skin noticeably brighter and softer.',
      ingredients: 'French Pink & Kaolin Clay, Vitamin C, Licorice Extract, Aloe Vera Juice.',
      how_to_use: 'Apply an even layer to clean skin 2x weekly. Rinse with lukewarm water after 10–12 minutes.',
      in_stock: 1,
    },
    {
      id: 11,
      slug: 'botanical-hair-strengthening-oil',
      name: 'Flora Botanical Hair Strengthening Oil',
      category: 'Hair Care',
      concern: 'Hydration',
      price: 1599,
      compare_at_price: 3200,
      size: '100 ML',
      badge: 'HERBAL',
      is_bestseller: 0,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 155,
      image: '/images/hair-care.jpg',
      description:
        'Cold-pressed rosemary, argan, and black seed botanical oil blend that nourishes the scalp, reduces hair fall, and restores mirror-like shine.',
      ingredients: 'Rosemary Essential Oil, Moroccan Argan Oil, Black Seed Oil, Sweet Almond Oil, Vitamin E.',
      how_to_use: 'Massage into scalp and lengths 1–2 hours before washing, or leave overnight for deep conditioning.',
      in_stock: 1,
    },
    {
      id: 12,
      slug: 'rose-berry-lip-cheek-tint',
      name: 'Velvet Rose Lip & Cheek Tint',
      category: 'Makeup',
      concern: 'Glow',
      price: 1199,
      compare_at_price: 2399,
      size: '15 ML',
      badge: 'BEST SELLER',
      is_bestseller: 0,
      is_bundle: 0,
      rating: 4.9,
      reviews_count: 221,
      image: '/images/lip-tint.jpg',
      description:
        'Buildable, long-wearing botanical blush and lip stain with hyaluronic acid for a natural flushed glow that never feels dry or patchy.',
      ingredients: 'Hyaluronic Acid, Rosewater, Jojoba Oil, Mineral Pigments, Vitamin E.',
      how_to_use: 'Dot onto apples of cheeks and lips, then blend immediately with fingertips or brush.',
      in_stock: 1,
    },
    {
      id: 13,
      slug: 'everyday-cleanser-toner-duo',
      name: 'Soothing Cleanser & pH 5.5 Toner Duo',
      category: 'Face Care',
      concern: 'Hydration',
      price: 2150,
      compare_at_price: 4300,
      size: '2 x 120 ML',
      badge: '50% OFF',
      is_bestseller: 0,
      is_bundle: 1,
      rating: 4.8,
      reviews_count: 74,
      image: '/images/cleanser-toner.jpg',
      description:
        'Sulfate-free amino acid daily cleanser paired with our balancing pH 5.5 rose & green tea mist toner to prep skin for maximum serum absorption.',
      ingredients: 'Green Tea Extract, Lemon Hydrosol, Rose Water, Glycerin, Panthenol.',
      how_to_use: 'Wash face gently with cleanser, pat dry, and mist toner over face before applying serums.',
      in_stock: 1,
    },
    {
      id: 14,
      slug: 'skin-protection-hydration-pack',
      name: 'Skin Protection & Hydration Pack',
      category: 'Bundles',
      concern: 'Hydration',
      price: 2700,
      compare_at_price: 6050,
      size: '3-Piece Set',
      badge: 'SAVE 55%',
      is_bestseller: 0,
      is_bundle: 1,
      rating: 4.9,
      reviews_count: 93,
      image: '/images/combo-bundle.jpg',
      description:
        'Complete barrier-care bundle combining our Vitamin C Glow Serum, Everyday Soothing Cleanser, and SPF Defense Cream for effortless daily protection.',
      ingredients: 'Vitamin C, Ceramides, Hyaluronic Acid, Zinc Oxide, Green Tea.',
      how_to_use: 'Use morning and evening as your core cleanse-treat-protect routine.',
      in_stock: 1,
    },
  ],
  coupons: [
    {
      id: 1,
      code: 'GLOW10',
      type: 'percent',
      value: 10,
      min_order: 1500,
      max_uses: 500,
      used_count: 0,
      expires_at: '2027-12-31',
      active: 1,
      description: '10% off orders above Rs. 1,500',
    },
    {
      id: 2,
      code: 'WELCOME500',
      type: 'fixed',
      value: 500,
      min_order: 3000,
      max_uses: 200,
      used_count: 0,
      expires_at: '2027-12-31',
      active: 1,
      description: 'Flat Rs. 500 off orders above Rs. 3,000',
    },
    {
      id: 3,
      code: 'GLOW20',
      type: 'percent',
      value: 20,
      min_order: 5000,
      max_uses: 100,
      used_count: 0,
      expires_at: '2027-12-31',
      active: 1,
      description: '20% VIP discount on orders above Rs. 5,000',
    },
  ],
  subscribers: [
    {
      id: 1,
      email: 'g8537167@gmail.com',
      name: 'GlowandGrow Owner',
      source: 'admin',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      email: 'ayesha.khan@example.com',
      name: 'Ayesha Khan',
      source: 'footer',
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      email: 'hira.malik@example.com',
      name: 'Hira Malik',
      source: 'checkout',
      created_at: new Date().toISOString(),
    },
  ],
  admin_emails: [
    {
      id: 1,
      email: 'g8537167@gmail.com',
      role: 'Owner',
      added_by: 'system',
      created_at: new Date().toISOString(),
    },
  ],
  orders: [],
  reviews: [
    {
      id: 1,
      product_id: 2,
      author_name: 'Aqeedat Butt',
      rating: 5,
      title: 'Brightening serum vitamin c',
      comment: 'I really like your Vitamin C serum and this is my second bottle. My skin looks brighter and more even-toned every morning.',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      product_id: 9,
      author_name: 'Hira Malik',
      rating: 5,
      title: 'Best for acne-prone skin',
      comment: 'I have sensitive acne-prone skin and this really helped calm my breakouts with zero irritation.',
      created_at: new Date().toISOString(),
    },
  ],
  nextId: {
    products: 15,
    coupons: 4,
    subscribers: 4,
    admin_emails: 2,
    orders: 1,
    reviews: 3,
  },
};

let memoryStore = null;
let warnedSupabaseError = false;
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseServerKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseServerKey
  ? createClient(supabaseUrl, supabaseServerKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

if (!supabase && isServerless) {
  console.warn('Supabase is not configured. The JSON fallback on Vercel is ephemeral; set SUPABASE_URL and SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY).');
}

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STORE));
}

function readLocalStore() {
  try {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    if (fs.existsSync(dbFile)) return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
  } catch {
    // Fall back to defaults when local storage is unavailable or invalid.
  }
  return cloneDefaults();
}

function writeLocalStore(store) {
  try {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(dbFile, JSON.stringify(store, null, 2));
  } catch {
    // Ignore read-only filesystem errors in serverless environments.
  }
}

function warnSupabase(error) {
  if (warnedSupabaseError) return;
  warnedSupabaseError = true;
  console.error(`Supabase persistence failed; using local fallback: ${error.message || error}`);
}

export async function getStore() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('app_state')
        .select('data')
        .eq('id', 'main')
        .maybeSingle();
      if (error) throw error;
      if (data?.data && typeof data.data === 'object') {
        memoryStore = data.data;
        return memoryStore;
      }

      // Seed a new Supabase project from local JSON (when available), or defaults.
      memoryStore = memoryStore || readLocalStore();
      const { error: seedError } = await supabase
        .from('app_state')
        .upsert({ id: 'main', data: memoryStore, updated_at: new Date().toISOString() });
      if (seedError) throw seedError;
      return memoryStore;
    } catch (error) {
      warnSupabase(error);
    }
  }

  if (!memoryStore) {
    memoryStore = readLocalStore();
    writeLocalStore(memoryStore);
  }
  return memoryStore;
}

export async function saveStore() {
  if (!memoryStore) return;
  writeLocalStore(memoryStore);
  if (!supabase) return;

  try {
    const { error } = await supabase
      .from('app_state')
      .upsert({ id: 'main', data: memoryStore, updated_at: new Date().toISOString() });
    if (error) throw error;
  } catch (error) {
    warnSupabase(error);
    throw error;
  }
}

export async function getBootstrapData() {
  const store = await getStore();
  if (!store.reviews) store.reviews = [...DEFAULT_STORE.reviews];
  if (!store.nextId.reviews) store.nextId.reviews = 3;
  return {
    homePage: store.settings.homePage,
    contact: store.settings.contact,
    firebaseConfig: store.settings.firebaseConfig,
    products: [...store.products].sort((a, b) => b.is_bestseller - a.is_bestseller || a.id - b.id),
    reviews: store.reviews,
    activeCoupons: store.coupons
      .filter((c) => c.active === 1)
      .map(({ code, type, value, min_order, description }) => ({
        code,
        type,
        value,
        min_order,
        description,
      })),
  };
}
