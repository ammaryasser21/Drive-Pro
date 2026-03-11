// Cars Data
const cars = [
    {
        id: 1,
        name: 'مرسيدس S-Class',
        category: 'سيدان فاخر',
        price: 250,
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
        seats: 5,
        bags: 3,
        transmission: 'أوتوماتيك',
        features: ['مقاعد جلدية', 'نظام ملاحة', 'كاميرا خلفية']
    },
    {
        id: 2,
        name: 'BMW 7 Series',
        category: 'سيدان فاخر',
        price: 230,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
        seats: 5,
        bags: 3,
        transmission: 'أوتوماتيك',
        features: ['مقاعد جلدية', 'نظام ملاحة', 'كاميرا خلفية']
    },
    {
        id: 3,
        name: 'تويوتا لاند كروزر',
        category: 'دفع رباعي',
        price: 200,
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800',
        seats: 7,
        bags: 5,
        transmission: 'أوتوماتيك',
        features: ['دفع رباعي', 'مقاعد واسعة', 'نظام ترفيهي']
    },
    {
        id: 4,
        name: 'لكزس ES',
        category: 'سيدان فاخر',
        price: 180,
        image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800',
        seats: 5,
        bags: 3,
        transmission: 'أوتوماتيك',
        features: ['مقاعد جلدية', 'نظام صوتي متطور', 'فتحة سقف']
    },
    {
        id: 5,
        name: 'جي إم سي يوكن',
        category: 'دفع رباعي',
        price: 220,
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800',
        seats: 8,
        bags: 6,
        transmission: 'أوتوماتيك',
        features: ['دفع رباعي', 'مقاعد جلدية', '3 صفوف']
    },
    {
        id: 6,
        name: 'رينج روفر',
        category: 'دفع رباعي',
        price: 280,
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        seats: 5,
        bags: 4,
        transmission: 'أوتوماتيك',
        features: ['دفع رباعي', 'فاخر جداً', 'تصميم عصري']
    }
];

// Render Cars
function renderCars() {
    const carsGrid = document.getElementById('carsGrid');
    
    if (!carsGrid) return;
    
    carsGrid.innerHTML = cars.map(car => `
        <div class="car-card" onclick="goToCarDetails(${car.id})">
            <img src="${car.image}" alt="${car.name}" class="car-image">
            <div class="car-content">
                <h3 class="car-name">${car.name}</h3>
                <p class="car-category">${car.category}</p>
                
                <div class="car-features">
                    <div class="car-feature">
                        <i class="fa-solid fa-users" style="font-size: 16px;"></i>
                        <span>${car.seats} مقاعد</span>
                    </div>
                    <div class="car-feature">
                        <i class="fa-solid fa-gears" style="font-size: 16px;"></i>
                        <span>${car.transmission}</span>
                    </div>
                    <div class="car-feature">
                        <i class="fa-solid fa-suitcase" style="font-size: 16px;"></i>
                        <span>${car.bags} حقائب</span>
                    </div>
                </div>
                
                <div class="car-price">
                    <div>
                        <div class="price-amount">${car.price} ريال</div>
                        <div class="price-period">لكل ساعة</div>
                    </div>
                    <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;">
                        احجز الآن
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function goToCarDetails(carId) {
    window.location.href = `car-details.html?id=${carId}`;
}

// Load cars on page load
document.addEventListener('DOMContentLoaded', renderCars);

// Export cars data for use in other pages
window.carsData = cars;
