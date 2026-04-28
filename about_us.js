// التأكد من تحميل الصفحة بالكامل قبل تشغيل أي كود برمجي
document.addEventListener('DOMContentLoaded', () => {
    // الحصول على زر القائمة للموبايل من خلال المعرف الخاص به
    const menuBtn = document.getElementById('menuBtn');
    // الحصول على حاوية القائمة الجانبية للموبايل
    const mobileNav = document.getElementById('mobileNav');

    // التحقق من أن العناصر موجودة في هذه الصفحة تحديداً لتجنب الأخطاء
    if (menuBtn && mobileNav) {
        // تشغيل وظيفة عند النقر على زر القائمة (فتح/إغلاق)
        menuBtn.addEventListener('click', () => {
            // إضافة أو حذف كلاس 'open' لتغيير شكل الأيقونة (تحويلها لعلامة X)
            menuBtn.classList.toggle('open');
            // إضافة أو حذف كلاس 'active' لإظهار أو إخفاء القائمة الجانبية
            mobileNav.classList.toggle('active');
        });

        // تحديد جميع الروابط الموجودة داخل القائمة الجانبية لإغلاقها عند الاختيار
        const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-login-btn');
        
        // المرور على كل رابط وإضافة حدث عند النقر عليه
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                // إزالة كلاس الفتح من الزر عند اختيار رابط
                menuBtn.classList.remove('open');
                // إخفاء القائمة الجانبية عند اختيار رابط لسهولة التنقل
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