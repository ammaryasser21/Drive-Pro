/* ═══════════════════════════════════════════════
   DRIVE PRO — Main Entry Point
   Cars data & shared initializations.
   ═══════════════════════════════════════════════ */

'use strict';

/* ── Cars Data — FROZEN DEMO DATA ─────────────── */
const carsData = [
  {
    id: 'mercedes-s-class',
    name: 'مرسيدس إس كلاس 2024',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1706977384830-df8b515e6b70?w=800&q=80',
    description: 'سيارة فاخرة بمواصفات عالمية تجمع بين الأناقة والراحة القصوى لتجربة سفر لا مثيل لها',
    price: 800,
    capacity: 4,
    features: ['مقاعد جلدية فاخرة', 'نظام ملاحة متطور', 'تكييف أوتوماتيكي', 'صوت Burmester']
  },
  {
    id: 'bmw-7-series',
    name: 'بي إم دبليو الفئة السابعة 2024',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1734299388217-2ebc605ef43f?w=800&q=80',
    description: 'تقنية ألمانية متقدمة مع أداء استثنائي وراحة لا مثيل لها في رحلات الأعمال والسياحة',
    price: 750,
    capacity: 4,
    features: ['شاشة ترفيهية خلفية', 'مقاعد مدفأة ومبردة', 'نظام صوت Bowers & Wilkins']
  },
  {
    id: 'lexus-ls-500',
    name: 'لكزس إل إس 500 2024',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1657715978164-8a586531686e?w=800&q=80',
    description: 'راحة يابانية فائقة مع تصميم عصري أنيق وأداء هجين موثوق وهادئ',
    price: 700,
    capacity: 4,
    features: ['تحكم صوتي متطور', 'مقاعد مساج', 'إضاءة محيطية 64 لوناً']
  },
  {
    id: 'toyota-camry',
    name: 'تويوتا كامري 2024',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1663530079695-f7bea03451bd?w=800&q=80',
    description: 'سيارة عملية وموثوقة بسعر مناسب ومواصفات ممتازة للتنقل اليومي المريح',
    price: 500,
    capacity: 4,
    features: ['نظام أمان متقدم', 'استهلاك وقود اقتصادي', 'مساحة داخلية واسعة']
  },
  {
    id: 'audi-a8',
    name: 'أودي A8 L 2024',
    type: 'luxury',
    image: 'https://images.unsplash.com/photo-1764605206511-7a649d9df63b?w=800&q=80',
    description: 'سيارة ألمانية أنيقة بتصميم هندسي متطور وأداء قوي يناسب رجال الأعمال',
    price: 780,
    capacity: 4,
    features: ['تصميم هندسي عصري', 'نظام دفع رباعي Quattro', 'أداء قوي ومريح']
  },
  {
    id: 'land-cruiser-2024',
    name: 'تويوتا لاند كروزر 2024',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1735620731955-b047a7122892?w=800&q=80',
    description: 'دفع رباعي أسطوري للعائلات والرحلات الطويلة مع قدرات طرق وعرة استثنائية',
    price: 650,
    capacity: 7,
    features: ['7 مقاعد فاخرة', 'قدرات طرق وعرة', 'نظام ترفيهي خلفي']
  },
  {
    id: 'range-rover-vogue',
    name: 'رنج روفر فوج 2024',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1625231337975-a6b35e1e852f?w=800&q=80',
    description: 'الفخامة البريطانية بأبهى صورها — دفع رباعي فارهة للمناسبات الراقية والأعمال',
    price: 900,
    capacity: 5,
    features: ['تعليق هوائي متطور', 'أنظمة مساعدة قيادة', 'فتحة سقف بانورامية']
  },
  {
    id: 'mercedes-gls',
    name: 'مرسيدس GLS 600 2024',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1671993289543-8b3d2a77024a?w=800&q=80',
    description: 'كبرى سيارات الدفع الرباعي الفاخرة — مساحة ملكية وراحة استثنائية لسبعة ركاب',
    price: 950,
    capacity: 7,
    features: ['7 مقاعد فاخرة', 'نظام Maybach للراحة', 'أعلى تقنيات المرسيدس']
  },
  {
    id: 'cadillac-escalade',
    name: 'كاديلاك إسكاليد 2024',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=80',
    description: 'قمة الفخامة الأمريكية — حضور طاغٍ وداخلية فاخرة بمساحات واسعة لسبعة ركاب',
    price: 780,
    capacity: 7,
    features: ['شاشة عرض منحنية 38 بوصة', 'صوت AKG الاحترافي', 'مساحة أمتعة ضخمة']
  },
  {
    id: 'chevrolet-tahoe',
    name: 'شيفروليه تاهو 2024',
    type: 'suv',
    image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?w=800&q=80',
    description: 'الدفع الرباعي الأمريكية الكلاسيكية — مريحة وواسعة ومثالية للعائلات الكبيرة',
    price: 620,
    capacity: 7,
    features: ['7 مقاعد واسعة', 'نظام ترفيه متطور', 'أداء قوي على الطرق']
  },
  {
    id: 'audi-a6',
    name: 'أودي A6 2024',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80',
    description: 'سيدان ألمانية فاخرة تجمع بين الرياضية والأناقة في تصميم عصري أنيق',
    price: 550,
    capacity: 4,
    features: ['تصميم رياضي أنيق', 'نظام matrix LED', 'مقاعد أمامية مدفأة']
  },
  {
    id: 'hyundai-sonata',
    name: 'هيونداي سوناتا 2024',
    type: 'sedan',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80',
    description: 'سيدان اقتصادية أنيقة بمواصفات ممتازة وسعر مناسب للتنقلات اليومية',
    price: 420,
    capacity: 4,
    features: ['اقتصاد عالي في الوقود', 'ضمان شامل 5 سنوات', 'مساحة داخلية مريحة']
  }
];

/**
 * Returns a car object by its ID.
 * @param {string} id
 * @returns {object|null}
 */
function getCarById(id) {
  return carsData.find(c => c.id === id) || null;
}

/**
 * Returns Arabic label for car type.
 * @param {string} type
 * @returns {string}
 */
function getCarTypeLabel(type) {
  const labels = { sedan: 'سيدان', suv: 'دفع رباعي', luxury: 'فاخرة' };
  return labels[type] || type;
}

/* ── Update footer year ───────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
