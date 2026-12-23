/* ==========================================================================
   إعدادات الاتصال بقاعدة البيانات — نظام حسابات بكري هاوس
   --------------------------------------------------------------------------
   الآن التطبيق يعمل "نسخة تجريبية": البيانات تُحفظ على الجهاز فقط.
   لما تجهّز مشروع Firebase الجديد (مشروع منفصل عن مشروع الحضور)،
   الصق القيم الستة من Project settings ← Your apps ← SDK setup and configuration
   بدل كلمة PASTE_HERE، وارفع الملف. بعدها يتحول التطبيق تلقائيًا لقاعدة بيانات.
   ========================================================================== */
window.BAKERY_CONFIG = {
  firebase: {
    apiKey: "PASTE_HERE",
    authDomain: "PASTE_HERE.firebaseapp.com",
    projectId: "PASTE_HERE",
    storageBucket: "PASTE_HERE.appspot.com",
    messagingSenderId: "PASTE_HERE",
    appId: "PASTE_HERE"
  }
};
