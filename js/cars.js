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
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                        <span>${car.seats} مقاعد</span>
                    </div>
                    <div class="car-feature">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 7h-9"/>
                            <path d="M14 17H5"/>
                            <circle cx="17" cy="17" r="3"/>
                            <circle cx="7" cy="7" r="3"/>
                        </svg>
                        <span>${car.transmission}</span>
                    </div>
                    <div class="car-feature">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 6L9 17l-5-5"/>
                        </svg>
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
