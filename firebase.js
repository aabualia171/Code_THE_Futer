// ============================================================
// ملف إعدادات Firebase - هذا الملف يربط مشروعك بقاعدة البيانات
// ============================================================

// استيراد الأدوات اللازمة من Firebase عبر CDN (تعمل مع HTML مباشرة)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ✅ إعدادات مشروعك الحقيقية على Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDTPiDINq4Oiq2FztkhTVLdxHOTybQL3pE",
  authDomain: "graduation-project-cd248.firebaseapp.com",
  projectId: "graduation-project-cd248",
  storageBucket: "graduation-project-cd248.firebasestorage.app",
  messagingSenderId: "127146669080",
  appId: "1:127146669080:web:f492501379d7a82e1c7f6d",
  measurementId: "G-0QJ5JBLCB2"
};

// تهيئة Firebase (تشغيله)
const app = initializeApp(firebaseConfig);

// تهيئة قاعدة البيانات Firestore (لحفظ بيانات المستخدمين)
const db = getFirestore(app);

// تهيئة نظام المصادقة Auth (لتسجيل الدخول)
const auth = getAuth(app);

// تصدير db و auth لاستخدامهما في باقي الملفات
export { db, auth };
