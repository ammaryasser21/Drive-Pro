// Load confirmed booking from session storage
const confirmedBooking = JSON.parse(sessionStorage.getItem('confirmedBooking') || '{}');

if (!confirmedBooking.confirmationNumber) {
    window.location.href = 'cars.html';
}

// Display confirmation number
const confirmationNumberEl = document.getElementById('confirmationNumber');
if (confirmationNumberEl) {
    confirmationNumberEl.textContent = confirmedBooking.confirmationNumber || '-';
}

// Display booking details
const bookingDetailsEl = document.getElementById('bookingDetails');
if (bookingDetailsEl) {
    const paymentMethodNames = {
        credit: 'بطاقة ائتمان',
        bank: 'تحويل بنكي',
        cash: 'نقداً عند الاستلام'
    };

    bookingDetailsEl.innerHTML = `
        <div class="detail-row">
            <span class="detail-label">السيارة</span>
            <span class="detail-value">${confirmedBooking.carName || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">تاريخ الانطلاق</span>
            <span class="detail-value">${confirmedBooking.pickupDate || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">وقت الانطلاق</span>
            <span class="detail-value">${confirmedBooking.pickupTime || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">تاريخ العودة</span>
            <span class="detail-value">${confirmedBooking.returnDate || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">وقت العودة</span>
            <span class="detail-value">${confirmedBooking.returnTime || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">موقع الانطلاق</span>
            <span class="detail-value">${confirmedBooking.pickupLocation || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">الوجهة</span>
            <span class="detail-value">${confirmedBooking.destination || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">طريقة الدفع</span>
            <span class="detail-value">${paymentMethodNames[confirmedBooking.paymentMethod] || '-'}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">المبلغ الإجمالي</span>
            <span class="detail-value" style="font-size: 1.25rem; color: var(--primary);">${confirmedBooking.total || '0'} ريال</span>
        </div>
    `;
}

// Clear booking data from session storage after displaying
// (Optional - uncomment if you want to clear after confirmation)
// sessionStorage.removeItem('bookingSummary');
// sessionStorage.removeItem('confirmedBooking');

// Confetti animation (optional celebration effect)
function createConfetti() {
    const colors = ['var(--primary)', 'var(--accent)', '#2C5F6F', '#D4AF37'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}vw;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(${Math.random() * 720}deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Trigger confetti on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createConfetti, 300);
});
