// Load booking summary from session storage
const bookingSummary = JSON.parse(sessionStorage.getItem('bookingSummary') || '{}');

if (!bookingSummary.carName) {
    window.location.href = 'cars.html';
}

// Display summary
function displaySummary() {
    const summaryContent = document.getElementById('summaryContent');
    
    summaryContent.innerHTML = `
        <div class="summary-item">
            <span class="summary-label">السيارة</span>
            <span class="summary-value">${bookingSummary.carName || '-'}</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">المبلغ الأساسي</span>
            <span class="summary-value">${bookingSummary.subtotal || '0'} ريال</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">ضريبة القيمة المضافة</span>
            <span class="summary-value">${bookingSummary.tax || '0'} ريال</span>
        </div>
        <div class="summary-item">
            <span class="summary-label">مبلغ الضمان</span>
            <span class="summary-value">500 ريال</span>
        </div>
        <div class="summary-total">
            <span class="summary-label">المجموع</span>
            <span class="summary-value">${bookingSummary.total || '0'} ريال</span>
        </div>
        <div class="summary-features">
            <div class="summary-feature">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                    <path d="m9 12 2 2 4-4"/>
                </svg>
                <span>دفع آمن ومشفر</span>
            </div>
            <div class="summary-feature">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>تأكيد فوري عبر الواتساب</span>
            </div>
            <div class="summary-feature">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>إلغاء مجاني حتى 48 ساعة</span>
            </div>
        </div>
    `;
}

// Payment method switching
const paymentMethods = document.querySelectorAll('.payment-method');
const creditCardSection = document.getElementById('creditCardSection');
const bankTransferSection = document.getElementById('bankTransferSection');
const cashSection = document.getElementById('cashSection');

paymentMethods.forEach(method => {
    method.addEventListener('click', () => {
        // Remove active class from all
        paymentMethods.forEach(m => m.classList.remove('active'));
        // Add active class to clicked
        method.classList.add('active');
        
        // Show/hide sections
        const selectedMethod = method.dataset.method;
        creditCardSection.style.display = selectedMethod === 'credit' ? 'block' : 'none';
        bankTransferSection.style.display = selectedMethod === 'bank' ? 'block' : 'none';
        cashSection.style.display = selectedMethod === 'cash' ? 'block' : 'none';
    });
});

// Credit card formatting
const cardNumberInput = document.getElementById('cardNumber');
const cardNameInput = document.getElementById('cardName');
const expiryDateInput = document.getElementById('expiryDate');
const cvvInput = document.getElementById('cvv');

if (cardNumberInput) {
    cardNumberInput.addEventListener('input', (e) => {
        e.target.value = DrivePro.formatCardNumber(e.target.value);
    });
}

if (cardNameInput) {
    cardNameInput.addEventListener('input', (e) => {
        // Only allow letters and spaces
        e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    });
}

if (expiryDateInput) {
    expiryDateInput.addEventListener('input', (e) => {
        e.target.value = DrivePro.formatExpiryDate(e.target.value);
    });
}

if (cvvInput) {
    cvvInput.addEventListener('input', (e) => {
        // Only allow digits, max 3
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
    });
}

// Form submission
const paymentForm = document.getElementById('paymentForm');

paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const selectedMethod = document.querySelector('.payment-method.active').dataset.method;
    
    // Validate credit card if selected
    if (selectedMethod === 'credit') {
        let isValid = true;
        
        // Card number
        const cardNumber = cardNumberInput.value.replace(/\s/g, '');
        if (cardNumber.length !== 16) {
            DrivePro.showError(cardNumberInput, 'رقم البطاقة يجب أن يكون 16 رقم');
            isValid = false;
        } else {
            DrivePro.clearError(cardNumberInput);
        }
        
        // Card name
        const cardName = cardNameInput.value.trim();
        if (!cardName || !/^[a-zA-Z\s]+$/.test(cardName)) {
            DrivePro.showError(cardNameInput, 'اسم حامل البطاقة يجب أن يحتوي على حروف إنجليزية فقط');
            isValid = false;
        } else {
            DrivePro.clearError(cardNameInput);
        }
        
        // Expiry date
        const expiryDate = expiryDateInput.value;
        if (!DrivePro.validateCardExpiry(expiryDate)) {
            DrivePro.showError(expiryDateInput, 'تاريخ الانتهاء غير صحيح أو البطاقة منتهية الصلاحية');
            isValid = false;
        } else {
            DrivePro.clearError(expiryDateInput);
        }
        
        // CVV
        const cvv = cvvInput.value;
        if (cvv.length !== 3) {
            DrivePro.showError(cvvInput, 'CVV يجب أن يكون 3 أرقام');
            isValid = false;
        } else {
            DrivePro.clearError(cvvInput);
        }
        
        if (!isValid) return;
    }
    
    // Store confirmation data
    const confirmationData = {
        ...bookingSummary,
        paymentMethod: selectedMethod,
        confirmationNumber: `CAR${Date.now()}`,
        paymentDate: new Date().toISOString()
    };
    
    sessionStorage.setItem('confirmedBooking', JSON.stringify(confirmationData));
    
    DrivePro.showToast('تم إتمام الدفع بنجاح');
    
    setTimeout(() => {
        window.location.href = 'confirmation.html';
    }, 1000);
});

// Load summary on page load
document.addEventListener('DOMContentLoaded', displaySummary);
