// Check if already logged in
if (DrivePro.isLoggedIn()) {
    window.location.href = 'profile.html';
}

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Clear previous errors
    DrivePro.clearError(document.getElementById('email'));
    DrivePro.clearError(document.getElementById('password'));
    
    // Validate
    let isValid = true;
    
    if (!DrivePro.validateEmail(email)) {
        DrivePro.showError(document.getElementById('email'), 'البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    if (password.length < 6) {
        DrivePro.showError(document.getElementById('password'), 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Simulate login (in real app, this would be an API call)
    const userData = {
        name: 'محمد أحمد',
        email: email,
        phone: '+966 50 123 4567',
        loginDate: new Date().toISOString(),
        remember: remember
    };
    
    DrivePro.login(userData);
    DrivePro.showToast('تم تسجيل الدخول بنجاح');
    
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 1000);
});
