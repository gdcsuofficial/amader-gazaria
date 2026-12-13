আমাদের গজারিয়া ওয়েবসাইট

ফাইলগুলো GitHub repository-তে আপলোড করুন:
index.html, style.css, app.js, firebase-config.js, admin.html

প্রকাশ: GitHub repository Settings > Pages > Deploy from a branch > main > /(root) > Save.

অ্যাডমিনের জন্য Firebase project তৈরি, Email/Password Authentication, Firestore ও Storage চালু এবং নিরাপদ Rules প্রয়োজন। firebase-config.js-এ Firebase Web App config বসাতে হবে। এই প্রাথমিক সংস্করণে অ্যাডমিন ফর্মে ছবির URL নেওয়া হয়; সরাসরি ছবি আপলোডের Firebase Storage সুবিধা পরের ধাপে যুক্ত করতে হবে। Security Rules না করে ডেটাবেস পাবলিক write করবেন না।