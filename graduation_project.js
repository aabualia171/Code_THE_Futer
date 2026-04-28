// انتطار تحميل المستند بالكامل لضمان وجود العناصر

// الحصول على زر القائمة ومعرف القائمة الجانبية
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

// التأكد من وجود العناصر في الصفحة لتجنب الأخطاء
if (menuBtn && mobileNav) {
    // إضافة حدث نقر لزر القائمة
    menuBtn.addEventListener('click', () => {
        // تبديل فئة الفتح للزر لتدوير الخطوط (علامة X)
        menuBtn.classList.toggle('open');
        // تبديل فئة التفعيل لإظهار القائمة الجانبية
        mobileNav.classList.toggle('active');
    });

    // الحصول على جميع الروابط داخل قائمة الجوال
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-login-btn');

    // إغلاق القائمة تلقائياً عند النقر على أي رابط
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // إغلاق شكل الزر
            menuBtn.classList.remove('open');
            // إخفاء القائمة
            mobileNav.classList.remove('active');
        });
    });
}

// ============================================================
// Function to update Login Button with User Name
// ============================================================
function updateLoginButton() {
    const savedName = localStorage.getItem("userName");
    const loginBtn = document.getElementById("colorBtn");
    const mobileLoginBtn = document.querySelector(".mobile-login-btn");

    if (savedName) {
        if (loginBtn) {
            loginBtn.textContent = savedName;
        }
        if (mobileLoginBtn) {
            mobileLoginBtn.textContent = savedName;
        }
    }
}

// Run the check on page load
document.addEventListener("DOMContentLoaded", updateLoginButton);
