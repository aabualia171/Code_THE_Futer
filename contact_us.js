// بدء تشغيل الكود بمجرد تحميل هيكل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', () => {
    // التقاط عنصر زر القائمة
    const menuBtn = document.getElementById('menuBtn');
    // التقاط عنصر القائمة الجانبية
    const mobileNav = document.getElementById('mobileNav');

    // التأكد من وجود الزر والقائمة في صفحة "اتصل بنا"
    if (menuBtn && mobileNav) {
        // حدث عند الضغط على زر القائمة لتفعيل التبديل
        menuBtn.addEventListener('click', () => {
            // تفعيل حركات الأنيميشن لزر القائمة
            menuBtn.classList.toggle('open');
            // تفعيل ظهور القائمة من جهة اليمين
            mobileNav.classList.toggle('active');
        });

        // الحصول على كافة الروابط الجانبية
        const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-login-btn');
        // إضافة مستمع للأحداث لكل رابط لضمان إغلاق القائمة عند التنقل
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                // إعادة الزر لشكلة الأصلي (ثلاثة خطوط)
                menuBtn.classList.remove('open');
                // سحب القائمة للجهة اليمنى وإخفائها
                mobileNav.classList.remove('active');
            });
        });
    }
});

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